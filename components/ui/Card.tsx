import { Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  variant?: "outlined" | "filled";
}

export function Card({ children, onPress, style, padded = true, variant = "outlined" }: CardProps) {
  const theme = useTheme();

  const baseStyle: ViewStyle = {
    backgroundColor: variant === "outlined" ? theme.colors.card : theme.colors.surfaceContainerLow,
    borderRadius: radius.xl,
    borderWidth: variant === "outlined" ? 1 : 0,
    borderColor: theme.colors.cardBorder,
    padding: padded ? spacing.md : 0,
  };

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          Haptics.selectionAsync().catch(() => {});
          onPress();
        }}
        style={({ pressed }) => [baseStyle, { opacity: pressed ? 0.85 : 1 }, style]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[baseStyle, style]}>{children}</View>;
}
