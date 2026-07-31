import { forwardRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  rightElement?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    label,
    error,
    helperText,
    leftIcon,
    isPassword = false,
    containerStyle,
    rightElement,
    style,
    onFocus,
    onBlur,
    ...rest
  },
  ref
) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const [secure, setSecure] = useState(isPassword);

  const borderColor = error
    ? theme.colors.error
    : focused
    ? theme.colors.primaryContainer
    : theme.colors.cardBorder;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text
          style={[
            theme.typography.bodyMd,
            { color: theme.colors.onSurface, marginBottom: spacing.xxs, fontWeight: "600" },
          ]}
        >
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.inputRow,
          {
            backgroundColor: theme.colors.surfaceContainerLow,
            borderColor,
            borderWidth: focused || error ? 2 : 1,
            borderRadius: radius.md,
          },
        ]}
      >
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={18}
            color={theme.colors.onSurfaceVariant}
            style={{ marginRight: spacing.xs }}
          />
        ) : null}
        <TextInput
          ref={ref}
          placeholderTextColor={theme.colors.onSurfaceVariant}
          secureTextEntry={secure}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            theme.typography.bodyLg,
            { color: theme.colors.onSurface, fontFamily: theme.typography.bodyLg.fontFamily },
            style,
          ]}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={secure ? "Şifreyi göster" : "Şifreyi gizle"}
            hitSlop={8}
            onPress={() => setSecure((s) => !s)}
          >
            <Ionicons
              name={secure ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={theme.colors.onSurfaceVariant}
            />
          </Pressable>
        ) : (
          rightElement
        )}
      </View>
      {error ? (
        <Text style={[theme.typography.bodySm, { color: theme.colors.error, marginTop: spacing.xxs }]}>
          {error}
        </Text>
      ) : helperText ? (
        <Text
          style={[
            theme.typography.bodySm,
            { color: theme.colors.onSurfaceVariant, marginTop: spacing.xxs },
          ]}
        >
          {helperText}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm + 2,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm,
  },
});
