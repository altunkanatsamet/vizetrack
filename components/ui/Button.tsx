import { forwardRef } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
export type ButtonSize = "md" | "lg";

interface ButtonProps extends Omit<PressableProps, "style"> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button = forwardRef<View, ButtonProps>(function Button(
  {
    label,
    variant = "primary",
    size = "lg",
    loading = false,
    disabled = false,
    icon,
    trailingIcon,
    fullWidth = true,
    style,
    onPress,
    ...rest
  },
  ref
) {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const backgrounds: Record<ButtonVariant, string> = {
    primary: theme.colors.primaryContainer,
    secondary: "transparent",
    ghost: "transparent",
    destructive: theme.colors.error,
  };
  const textColors: Record<ButtonVariant, string> = {
    primary: theme.colors.onPrimary,
    secondary: theme.colors.primaryContainer,
    ghost: theme.colors.primaryContainer,
    destructive: theme.colors.onError,
  };
  const borderColors: Record<ButtonVariant, string | undefined> = {
    primary: undefined,
    secondary: theme.colors.primaryContainer,
    ghost: undefined,
    destructive: undefined,
  };

  const handlePress: PressableProps["onPress"] = (e) => {
    if (isDisabled) return;
    Haptics.selectionAsync().catch(() => {});
    onPress?.(e);
  };

  return (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={handlePress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: backgrounds[variant],
          borderColor: borderColors[variant],
          borderWidth: borderColors[variant] ? 1 : 0,
          paddingVertical: size === "lg" ? spacing.sm + 2 : spacing.xxs + 6,
          borderRadius: radius.md,
          opacity: isDisabled ? 0.5 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.98 : 1 }],
          width: fullWidth ? "100%" : undefined,
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColors[variant]} />
      ) : (
        <View style={styles.content}>
          {icon}
          <Text
            style={[
              theme.typography.labelLg,
              { color: textColors[variant], fontFamily: theme.typography.labelLg.fontFamily },
            ]}
            numberOfLines={1}
          >
            {label}
          </Text>
          {trailingIcon}
        </View>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: spacing.lg,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
});
