import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
}

export function Screen({ children }: ScreenProps) {
  const theme = useTheme();

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
    >
      <View style={[styles.flex, { backgroundColor: theme.colors.background }]}>{children}</View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
