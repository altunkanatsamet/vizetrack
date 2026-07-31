import { useRef, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { AiErrorBanner } from "@/components/feature/AiErrorBanner";
import { useTheme } from "@/hooks/useTheme";
import { isAiConfigured, sendAssistantMessage, AiError } from "@/lib/ai";
import { radius, spacing } from "@/lib/theme";
import { useChatStore } from "@/store/chatStore";
import { useDocumentStore } from "@/store/documentStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import type { AiErrorKind, ChatMessage } from "@/types";

export default function AssistantScreen() {
  const theme = useTheme();
  const profile = useOnboardingStore((s) => s.profile);
  const documents = useDocumentStore((s) => s.documents);
  const messages = useChatStore((s) => s.messages);
  const addMessage = useChatStore((s) => s.addMessage);
  const updateMessage = useChatStore((s) => s.updateMessage);
  const isSending = useChatStore((s) => s.isSending);
  const setSending = useChatStore((s) => s.setSending);

  const [input, setInput] = useState("");
  const [error, setError] = useState<{ kind: AiErrorKind; message: string } | null>(null);
  const [lastUserMessage, setLastUserMessage] = useState<string | null>(null);
  const listRef = useRef<FlatList<ChatMessage>>(null);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setError(null);
    setInput("");
    setLastUserMessage(trimmed);
    addMessage("user", trimmed);

    if (!isAiConfigured()) {
      setError({ kind: "missing_key", message: "Groq API anahtarı yapılandırılmamış." });
      return;
    }

    setSending(true);
    const assistantMessage = addMessage("assistant", "");
    let accumulated = "";

    try {
      await sendAssistantMessage({
        profile,
        documents,
        history: messages,
        userMessage: trimmed,
        onDelta: (chunk) => {
          accumulated += chunk;
          updateMessage(assistantMessage.id, accumulated);
        },
      });
      if (!accumulated) {
        updateMessage(assistantMessage.id, "Üzgünüm, bir yanıt oluşturamadım. Lütfen tekrar deneyin.");
      }
    } catch (err) {
      const aiErr = err instanceof AiError ? err : new AiError("unknown", "Beklenmeyen bir hata oluştu.");
      setError({ kind: aiErr.kind, message: aiErr.message });
      updateMessage(assistantMessage.id, accumulated || "");
      if (!accumulated) {
        useChatStore.setState({ messages: useChatStore.getState().messages.filter((m) => m.id !== assistantMessage.id) });
      }
    } finally {
      setSending(false);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    }
  };

  const handleRetry = () => {
    if (lastUserMessage) send(lastUserMessage);
  };

  return (
    <Screen>
      <TopBar variant="detail" title="Vize Asistanı" />
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.sm, flexGrow: 1 }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubble-ellipses-outline"
            title="Vize Asistanına hoş geldiniz"
            description="Vize süreciniz, belgeleriniz veya randevunuz hakkında merak ettiklerinizi sorabilirsiniz."
          />
        }
        renderItem={({ item }) => (
          <View
            style={{
              alignSelf: item.role === "user" ? "flex-end" : "flex-start",
              maxWidth: "85%",
              backgroundColor:
                item.role === "user" ? theme.colors.primaryContainer : theme.colors.surfaceContainerLow,
              borderRadius: radius.lg,
              borderBottomRightRadius: item.role === "user" ? 4 : radius.lg,
              borderBottomLeftRadius: item.role === "assistant" ? 4 : radius.lg,
              padding: spacing.sm + 2,
            }}
          >
            <Text
              style={[
                theme.typography.bodyMd,
                { color: item.role === "user" ? theme.colors.onPrimary : theme.colors.onSurface },
              ]}
            >
              {item.content || "…"}
            </Text>
          </View>
        )}
        ListFooterComponent={
          error ? (
            <AiErrorBanner kind={error.kind} message={error.message} onRetry={handleRetry} />
          ) : null
        }
      />

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.xs,
          padding: spacing.sm,
          borderTopWidth: 1,
          borderTopColor: theme.colors.outlineVariant,
          backgroundColor: theme.colors.surface,
        }}
      >
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Bir mesaj yazın…"
          placeholderTextColor={theme.colors.onSurfaceVariant}
          multiline
          style={[
            theme.typography.bodyMd,
            {
              flex: 1,
              maxHeight: 100,
              color: theme.colors.onSurface,
              backgroundColor: theme.colors.surfaceContainerLow,
              borderRadius: radius.lg,
              paddingHorizontal: spacing.sm + 2,
              paddingVertical: spacing.sm,
            },
          ]}
        />
        <Pressable
          accessibilityRole="button"
          disabled={isSending || !input.trim()}
          onPress={() => send(input)}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.primaryContainer,
            opacity: isSending || !input.trim() ? 0.5 : 1,
          }}
        >
          <Ionicons name="send" size={18} color={theme.colors.onPrimary} />
        </Pressable>
      </View>
    </Screen>
  );
}
