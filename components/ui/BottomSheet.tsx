import { Modal as RNModal, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

export interface BottomSheetOption {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  destructive?: boolean;
  onSelect: () => void;
}

interface BottomSheetProps {
  visible: boolean;
  title?: string;
  options: BottomSheetOption[];
  onClose: () => void;
}

export function BottomSheet({ visible, title, options, onClose }: BottomSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <RNModal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        style={{ flex: 1, backgroundColor: theme.colors.overlay, justifyContent: "flex-end" }}
        onPress={onClose}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            backgroundColor: theme.colors.surfaceContainerLowest,
            borderTopLeftRadius: radius.xl,
            borderTopRightRadius: radius.xl,
            paddingTop: spacing.sm,
            paddingBottom: insets.bottom + spacing.sm,
          }}
        >
          <View
            style={{
              alignSelf: "center",
              width: 40,
              height: 4,
              borderRadius: radius.full,
              backgroundColor: theme.colors.outlineVariant,
              marginBottom: spacing.sm,
            }}
          />
          {title ? (
            <Text
              style={[
                theme.typography.titleMd,
                {
                  color: theme.colors.onSurface,
                  paddingHorizontal: spacing.lg,
                  marginBottom: spacing.xs,
                },
              ]}
            >
              {title}
            </Text>
          ) : null}
          {options.map((option) => (
            <Pressable
              key={option.key}
              accessibilityRole="button"
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                onClose();
                option.onSelect();
              }}
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.sm,
                paddingHorizontal: spacing.lg,
                paddingVertical: spacing.sm + 2,
                backgroundColor: pressed ? theme.colors.surfaceContainerLow : "transparent",
              })}
            >
              <Ionicons
                name={option.icon}
                size={20}
                color={option.destructive ? theme.colors.error : theme.colors.primaryContainer}
              />
              <Text
                style={[
                  theme.typography.bodyLg,
                  { color: option.destructive ? theme.colors.error : theme.colors.onSurface },
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
