import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";

interface BrandTopBarProps {
  variant?: "brand";
  onBellPress?: () => void;
  hasNotification?: boolean;
}

interface DetailTopBarProps {
  variant: "detail";
  title: string;
  onBack?: () => void;
  rightElement?: React.ReactNode;
}

type TopBarProps = BrandTopBarProps | DetailTopBarProps;

export function TopBar(props: TopBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const containerStyle = {
    paddingTop: insets.top + spacing.xs,
    paddingBottom: spacing.xs,
    paddingHorizontal: spacing.lg,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.outlineVariant,
  };

  if (props.variant === "detail") {
    return (
      <View style={containerStyle}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Geri"
          hitSlop={10}
          onPress={props.onBack ?? (() => router.back())}
          style={{ width: 32 }}
        >
          <Ionicons name="arrow-back" size={22} color={theme.colors.onSurface} />
        </Pressable>
        <Text
          style={[theme.typography.titleMd, { color: theme.colors.onSurface, flex: 1, textAlign: "center" }]}
          numberOfLines={1}
        >
          {props.title}
        </Text>
        <View style={{ width: 32, alignItems: "flex-end" }}>{props.rightElement}</View>
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="business" size={22} color={theme.colors.primaryContainer} />
      </View>
      <Text style={[theme.typography.headlineMdMobile, { color: theme.colors.primaryContainer }]}>
        VisaTrack
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Bildirimler"
        hitSlop={10}
        onPress={props.onBellPress}
        style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center" }}
      >
        <Ionicons name="notifications-outline" size={22} color={theme.colors.onSurface} />
        {props.hasNotification ? (
          <View
            style={{
              position: "absolute",
              top: 6,
              right: 6,
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: theme.colors.error,
            }}
          />
        ) : null}
      </Pressable>
    </View>
  );
}
