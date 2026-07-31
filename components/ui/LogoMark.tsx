import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/hooks/useTheme";
import { radius } from "@/lib/theme";

interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 72 }: LogoMarkProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius.lg,
        backgroundColor: theme.colors.primaryContainer,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ionicons name="book" size={size * 0.44} color={theme.colors.onPrimary} />
      <Ionicons
        name="checkmark-circle"
        size={size * 0.4}
        color={theme.colors.secondaryContainer}
        style={{ position: "absolute", right: size * 0.08, top: size * 0.08 }}
      />
    </View>
  );
}
