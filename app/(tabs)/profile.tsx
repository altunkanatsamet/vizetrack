import { useState } from "react";
import { ScrollView, Switch, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { ConfirmModal } from "@/components/ui/Modal";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { EditAccountModal } from "@/components/feature/EditAccountModal";
import { SettingsRow } from "@/components/feature/SettingsRow";
import { useTheme, useThemeMode } from "@/hooks/useTheme";
import { factoryReset } from "@/lib/appInit";
import { spacing } from "@/lib/theme";
import { useAuthStore } from "@/store/authStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useToastStore } from "@/store/toastStore";

export default function ProfileScreen() {
  const theme = useTheme();
  const mode = useThemeMode();
  const user = useAuthStore((s) => s.currentUser);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const logout = useAuthStore((s) => s.logout);
  const showToast = useToastStore((s) => s.show);

  const colorScheme = useSettingsStore((s) => s.colorScheme);
  const setColorScheme = useSettingsStore((s) => s.setColorScheme);
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const notificationPreferences = useSettingsStore((s) => s.notificationPreferences);
  const setNotificationPreference = useSettingsStore((s) => s.setNotificationPreference);

  const [editVisible, setEditVisible] = useState(false);
  const [notificationsExpanded, setNotificationsExpanded] = useState(false);
  const [resetVisible, setResetVisible] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleFactoryReset = async () => {
    setResetting(true);
    await new Promise((r) => setTimeout(r, 500));
    factoryReset();
    setResetting(false);
    setResetVisible(false);
    showToast("Tüm veriler sıfırlandı.", "success");
  };

  return (
    <Screen>
      <TopBar />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl }}>
        <Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: theme.colors.surfaceContainerLow,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="person" size={28} color={theme.colors.primaryContainer} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
                {user?.name ?? ""}
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                {user?.email ?? ""}
              </Text>
              <View style={{ marginTop: 4 }}>
                <Badge label="Bireysel Hesap" tone="neutral" />
              </View>
            </View>
          </View>
        </Card>

        <Card variant="filled">
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xxs }}>
            <Ionicons name="star" size={18} color={theme.colors.primaryContainer} />
            <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>VisaTrack Pro</Text>
          </View>
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: spacing.xxs, marginBottom: spacing.sm }]}>
            Sınırsız belge takibi, öncelikli randevu bildirimleri ve premium danışmanlık hizmetlerine erişim sağlayın.
          </Text>
          <Button
            label="Yükselt"
            fullWidth={false}
            onPress={() => showToast("VisaTrack Pro yakında kullanıma sunulacak.", "info")}
            trailingIcon={<Ionicons name="arrow-forward" size={16} color={theme.colors.onPrimary} />}
          />
        </Card>

        <View>
          <Text style={[theme.typography.labelMd, { color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }]}>
            HESAP AYARLARI
          </Text>
          <Card padded={false}>
            <SettingsRow icon="person-outline" label="Hesap Bilgileri" onPress={() => setEditVisible(true)} />
            <View style={{ height: 1, backgroundColor: theme.colors.outlineVariant, marginLeft: spacing.xxl }} />
            <SettingsRow
              icon="folder-outline"
              label="Kayıtlı Belgelerim"
              onPress={() => router.push("/(tabs)/documents")}
            />
            <View style={{ height: 1, backgroundColor: theme.colors.outlineVariant, marginLeft: spacing.xxl }} />
            <SettingsRow
              icon="options-outline"
              label="Bildirim Tercihleri"
              onPress={() => setNotificationsExpanded((v) => !v)}
              trailing={
                <Ionicons
                  name={notificationsExpanded ? "chevron-up" : "chevron-down"}
                  size={18}
                  color={theme.colors.onSurfaceVariant}
                />
              }
            />
            {notificationsExpanded ? (
              <View style={{ paddingHorizontal: spacing.sm + 2, paddingBottom: spacing.sm, gap: spacing.sm }}>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>
                    Randevu Hatırlatmaları
                  </Text>
                  <Switch
                    value={notificationPreferences.appointmentReminders}
                    onValueChange={(v) => setNotificationPreference("appointmentReminders", v)}
                    trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
                    thumbColor={theme.colors.surfaceContainerLowest}
                  />
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>
                    Belge Geçerlilik Uyarıları
                  </Text>
                  <Switch
                    value={notificationPreferences.documentExpiry}
                    onValueChange={(v) => setNotificationPreference("documentExpiry", v)}
                    trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
                    thumbColor={theme.colors.surfaceContainerLowest}
                  />
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>
                    Yeni Kontenjan Bildirimleri
                  </Text>
                  <Switch
                    value={notificationPreferences.newSlotAlerts}
                    onValueChange={(v) => setNotificationPreference("newSlotAlerts", v)}
                    trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
                    thumbColor={theme.colors.surfaceContainerLowest}
                  />
                </View>
              </View>
            ) : null}
          </Card>
        </View>

        <View>
          <Text style={[theme.typography.labelMd, { color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }]}>
            GÖRÜNÜM VE DİL
          </Text>
          <Card padded={false}>
            <SettingsRow
              icon="moon-outline"
              label="Karanlık Mod"
              subtitle={mode === "dark" ? "Açık" : "Kapalı"}
              showChevron={false}
              trailing={
                <Switch
                  value={colorScheme === "dark" || (colorScheme === "system" && mode === "dark")}
                  onValueChange={(v) => setColorScheme(v ? "dark" : "light")}
                  trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
                  thumbColor={theme.colors.surfaceContainerLowest}
                />
              }
            />
            <View style={{ height: 1, backgroundColor: theme.colors.outlineVariant, marginLeft: spacing.xxl }} />
            <View style={{ paddingHorizontal: spacing.sm + 2, paddingVertical: spacing.sm }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                <Ionicons name="language-outline" size={20} color={theme.colors.onSurfaceVariant} />
                <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, flex: 1 }]}>Dil</Text>
                <View style={{ flexDirection: "row", gap: spacing.xxs }}>
                  <Chip label="TR" selected={language === "tr"} onPress={() => setLanguage("tr")} />
                  <Chip label="EN" selected={language === "en"} onPress={() => setLanguage("en")} />
                </View>
              </View>
            </View>
          </Card>
        </View>

        <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
          <Button
            label="Tüm Veriyi Sıfırla"
            variant="secondary"
            onPress={() => setResetVisible(true)}
          />
          <Button
            label="Çıkış Yap"
            variant="destructive"
            icon={<Ionicons name="log-out-outline" size={18} color={theme.colors.onError} />}
            onPress={() => logout()}
          />
        </View>
      </ScrollView>

      <EditAccountModal
        visible={editVisible}
        initialName={user?.name ?? ""}
        initialEmail={user?.email ?? ""}
        onClose={() => setEditVisible(false)}
        onSave={(name, email) => {
          updateProfile({ name, email });
          setEditVisible(false);
          showToast("Hesap bilgileri güncellendi.", "success");
        }}
      />

      <ConfirmModal
        visible={resetVisible}
        title="Tüm Veriyi Sıfırla"
        description="Belgeleriniz, randevunuz ve tüm ayarlarınız silinecek. Bu işlem geri alınamaz."
        confirmLabel="Sıfırla"
        destructive
        loading={resetting}
        onConfirm={handleFactoryReset}
        onCancel={() => setResetVisible(false)}
      />
    </Screen>
  );
}
