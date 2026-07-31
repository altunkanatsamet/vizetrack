import { useMemo, useState } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";

import { Badge } from "@/components/ui/Badge";
import { BottomSheet, type BottomSheetOption } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmModal } from "@/components/ui/Modal";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { AiErrorBanner } from "@/components/feature/AiErrorBanner";
import { useTheme } from "@/hooks/useTheme";
import { AiError, analyzeDocumentImage, isAiConfigured } from "@/lib/ai";
import { formatDate, isOlderThanMonths } from "@/lib/date";
import { persistPickedFile, deletePersistedFile, readFileAsBase64 } from "@/lib/fileStorage";
import { pickFromCamera, pickFromFiles, pickFromGallery } from "@/lib/documentPicker";
import { spacing, radius } from "@/lib/theme";
import { useDocumentStore } from "@/store/documentStore";
import { useToastStore } from "@/store/toastStore";
import type { AiErrorKind } from "@/types";

export default function DocumentDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const showToast = useToastStore((s) => s.show);

  const document = useDocumentStore((s) => s.documents.find((d) => d.id === id));
  const attachFile = useDocumentStore((s) => s.attachFile);
  const removeFile = useDocumentStore((s) => s.removeFile);
  const setNote = useDocumentStore((s) => s.setNote);
  const setAnalysis = useDocumentStore((s) => s.setAnalysis);

  const [sheetVisible, setSheetVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [noteDraft, setNoteDraft] = useState(document?.note ?? "");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<{ kind: AiErrorKind; message: string } | null>(null);

  const isExpiringOld = useMemo(
    () => (document?.documentDate ? isOlderThanMonths(document.documentDate, 3) : false),
    [document?.documentDate]
  );

  if (!document) {
    return (
      <Screen>
        <TopBar variant="detail" title="Belge Bulunamadı" />
        <View style={{ padding: spacing.lg }}>
          <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurfaceVariant }]}>
            Bu belge artık mevcut değil.
          </Text>
        </View>
      </Screen>
    );
  }

  const handlePick = async (source: "camera" | "gallery" | "files") => {
    try {
      setUploading(true);
      const picked =
        source === "camera"
          ? await pickFromCamera()
          : source === "gallery"
          ? await pickFromGallery()
          : await pickFromFiles();
      if (!picked) return;

      const file = await persistPickedFile(picked.uri, picked.name, picked.mimeType);
      if (document.file?.uri) await deletePersistedFile(document.file.uri);
      attachFile(document.id, file);
      showToast("Belge başarıyla yüklendi.", "success");
    } catch {
      showToast("Belge yüklenirken bir sorun oluştu.", "error");
    } finally {
      setUploading(false);
    }
  };

  const uploadOptions: BottomSheetOption[] = [
    { key: "camera", label: "Kamera ile Çek", icon: "camera-outline", onSelect: () => handlePick("camera") },
    { key: "gallery", label: "Galeriden Seç", icon: "image-outline", onSelect: () => handlePick("gallery") },
    { key: "files", label: "Dosyalardan Seç", icon: "folder-outline", onSelect: () => handlePick("files") },
  ];

  const handleDelete = async () => {
    if (document.file?.uri) await deletePersistedFile(document.file.uri);
    removeFile(document.id);
    setDeleteVisible(false);
    showToast("Belge kaldırıldı.", "success");
  };

  const handleSaveNote = () => {
    setNote(document.id, noteDraft);
    showToast("Not kaydedildi.", "success");
  };

  const isImage = document.file?.mimeType.startsWith("image/");

  const handleAnalyze = async () => {
    if (!document.file || !isImage) return;
    if (!isAiConfigured()) {
      setAnalysisError({ kind: "missing_key", message: "Groq API anahtarı yapılandırılmamış." });
      return;
    }
    setAnalyzing(true);
    setAnalysisError(null);
    try {
      const base64 = await readFileAsBase64(document.file.uri);
      const analysis = await analyzeDocumentImage({
        base64Image: base64,
        mimeType: document.file.mimeType,
        documentTitle: document.title,
      });
      setAnalysis(document.id, analysis);
    } catch (err) {
      const aiErr = err instanceof AiError ? err : new AiError("unknown", "Beklenmeyen bir hata oluştu.");
      setAnalysisError({ kind: aiErr.kind, message: aiErr.message });
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <Screen>
      <TopBar variant="detail" title={document.title} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl }}>
        {isExpiringOld ? (
          <View
            style={{
              backgroundColor: theme.colors.warningContainer,
              borderRadius: radius.lg,
              padding: spacing.sm + 2,
              flexDirection: "row",
              gap: spacing.xs,
            }}
          >
            <Ionicons name="warning" size={20} color={theme.colors.onWarningContainer} />
            <View style={{ flex: 1 }}>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onWarningContainer, fontWeight: "700" }]}>
                Uyarı
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onWarningContainer }]}>
                Bu belge 3 aydan eski. Güncel bir kopya yüklemeniz gerekebilir.
              </Text>
            </View>
          </View>
        ) : null}

        {document.file ? (
          <View
            style={{
              borderRadius: radius.xl,
              borderWidth: 1,
              borderColor: theme.colors.cardBorder,
              backgroundColor: theme.colors.surfaceContainerLow,
              overflow: "hidden",
            }}
          >
            {isImage ? (
              <Image
                source={{ uri: document.file.uri }}
                style={{ width: "100%", height: 220 }}
                contentFit="cover"
              />
            ) : (
              <View style={{ height: 180, alignItems: "center", justifyContent: "center" }}>
                <Ionicons name="document-text" size={48} color={theme.colors.onSurfaceVariant} />
              </View>
            )}
            <View style={{ padding: spacing.sm, gap: 2 }}>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600" }]} numberOfLines={1}>
                {document.file.name}
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                {document.documentDate ? formatDate(document.documentDate) : ""} · {(document.file.size / 1024).toFixed(0)} KB
              </Text>
            </View>
          </View>
        ) : (
          <View
            style={{
              borderRadius: radius.xl,
              borderWidth: 1,
              borderStyle: "dashed",
              borderColor: theme.colors.outline,
              backgroundColor: theme.colors.surfaceContainerLow,
              height: 200,
              alignItems: "center",
              justifyContent: "center",
              gap: spacing.xs,
            }}
          >
            <Ionicons name="document-outline" size={40} color={theme.colors.onSurfaceVariant} />
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant }]}>
              Henüz belge yüklenmedi
            </Text>
          </View>
        )}

        <View style={{ flexDirection: "row", gap: spacing.xs }}>
          <View style={{ flex: 1 }}>
            <Button
              label={document.file ? "Değiştir" : "Belge Yükle"}
              variant="secondary"
              onPress={() => setSheetVisible(true)}
              loading={uploading}
            />
          </View>
          {document.file ? (
            <View style={{ flex: 1 }}>
              <Button label="Sil" variant="destructive" onPress={() => setDeleteVisible(true)} />
            </View>
          ) : null}
        </View>

        {isImage && document.file ? (
          <View style={{ gap: spacing.xs }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xxs }}>
              <Ionicons name="sparkles-outline" size={18} color={theme.colors.onSurface} />
              <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>AI Belge Analizi</Text>
            </View>
            {!document.aiAnalysis ? (
              <Button label="AI ile Analiz Et" variant="secondary" onPress={handleAnalyze} loading={analyzing} />
            ) : (
              <Card>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Badge
                    label={document.aiAnalysis.looksValid ? "Geçerli Görünüyor" : "Kontrol Gerekli"}
                    tone={document.aiAnalysis.looksValid ? "success" : "warning"}
                  />
                  <Button label="Yeniden Analiz Et" variant="ghost" fullWidth={false} size="md" onPress={handleAnalyze} loading={analyzing} />
                </View>
                <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, marginTop: spacing.sm }]}>
                  {document.aiAnalysis.summary}
                </Text>
                {document.aiAnalysis.concerns.length > 0 ? (
                  <View style={{ gap: spacing.xxs, marginTop: spacing.sm }}>
                    {document.aiAnalysis.concerns.map((c, i) => (
                      <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                        <Ionicons name="alert-circle-outline" size={16} color={theme.colors.warning} />
                        <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant, flex: 1 }]}>
                          {c}
                        </Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </Card>
            )}
            {analysisError ? (
              <AiErrorBanner kind={analysisError.kind} message={analysisError.message} onRetry={handleAnalyze} />
            ) : null}
          </View>
        ) : null}

        <View style={{ gap: spacing.xs }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xxs }}>
            <Ionicons name="list-outline" size={18} color={theme.colors.onSurface} />
            <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
              Belge Gereksinimleri
            </Text>
          </View>
          <Card>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }]}>
              {document.description}
            </Text>
            <View style={{ gap: spacing.xs }}>
              {document.requirements.map((req, i) => (
                <View key={i} style={{ flexDirection: "row", gap: spacing.xs, alignItems: "flex-start" }}>
                  <Ionicons name="checkmark-circle-outline" size={18} color={theme.colors.primaryContainer} />
                  <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>{req}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        <View style={{ gap: spacing.xs }}>
          <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>Notlar</Text>
          <TextInput
            multiline
            placeholder="Bu belgeyle ilgili notunuzu yazın…"
            placeholderTextColor={theme.colors.onSurfaceVariant}
            value={noteDraft}
            onChangeText={setNoteDraft}
            style={[
              theme.typography.bodyMd,
              {
                minHeight: 90,
                textAlignVertical: "top",
                color: theme.colors.onSurface,
                backgroundColor: theme.colors.surfaceContainerLow,
                borderRadius: radius.md,
                borderWidth: 1,
                borderColor: theme.colors.cardBorder,
                padding: spacing.sm,
              },
            ]}
          />
          <Button
            label="Notu Kaydet"
            variant="secondary"
            onPress={handleSaveNote}
            disabled={noteDraft === (document.note ?? "")}
          />
        </View>
      </ScrollView>

      <BottomSheet
        visible={sheetVisible}
        title="Belge Yükle"
        options={uploadOptions}
        onClose={() => setSheetVisible(false)}
      />
      <ConfirmModal
        visible={deleteVisible}
        title="Belgeyi Sil"
        description="Bu belgeyi silmek istediğinize emin misiniz? Bu işlem geri alınamaz."
        confirmLabel="Sil"
        destructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteVisible(false)}
      />
    </Screen>
  );
}
