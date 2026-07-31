import { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";
import { COUNTRIES, findCountry, searchCountries } from "@/lib/countries";
import type { Country } from "@/types";

interface CountrySelectFieldProps {
  label: string;
  value?: string;
  onChange: (code: string) => void;
  placeholder?: string;
}

export function CountrySelectField({ label, value, onChange, placeholder = "Ülke ara…" }: CountrySelectFieldProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState("");

  const selected = value ? findCountry(value) : undefined;
  const results = useMemo(() => (query ? searchCountries(query) : COUNTRIES), [query]);

  const handleSelect = (country: Country) => {
    onChange(country.code);
    setVisible(false);
    setQuery("");
  };

  return (
    <View>
      <Text
        style={[
          theme.typography.bodyMd,
          { color: theme.colors.onSurface, fontWeight: "600", marginBottom: spacing.xxs },
        ]}
      >
        {label}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setVisible(true)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: theme.colors.surfaceContainerLow,
          borderWidth: 1,
          borderColor: theme.colors.cardBorder,
          borderRadius: radius.md,
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: spacing.sm,
          gap: spacing.xs,
        }}
      >
        <Ionicons name="search" size={18} color={theme.colors.onSurfaceVariant} />
        {selected ? (
          <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, flex: 1 }]}>
            {selected.flag}  {selected.name}
          </Text>
        ) : (
          <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurfaceVariant, flex: 1 }]}>
            {placeholder}
          </Text>
        )}
        <Ionicons name="chevron-down" size={18} color={theme.colors.onSurfaceVariant} />
      </Pressable>

      <Modal visible={visible} animationType="slide" onRequestClose={() => setVisible(false)}>
        <View style={{ flex: 1, backgroundColor: theme.colors.background, paddingTop: insets.top }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: spacing.lg,
              paddingBottom: spacing.sm,
              gap: spacing.sm,
            }}
          >
            <Pressable onPress={() => setVisible(false)} hitSlop={10}>
              <Ionicons name="close" size={24} color={theme.colors.onSurface} />
            </Pressable>
            <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>{label}</Text>
          </View>
          <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.sm }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: theme.colors.surfaceContainerLow,
                borderRadius: radius.md,
                paddingHorizontal: spacing.sm,
              }}
            >
              <Ionicons name="search" size={18} color={theme.colors.onSurfaceVariant} />
              <TextInput
                autoFocus
                placeholder="Ülke ara…"
                placeholderTextColor={theme.colors.onSurfaceVariant}
                value={query}
                onChangeText={setQuery}
                style={[
                  theme.typography.bodyLg,
                  {
                    flex: 1,
                    color: theme.colors.onSurface,
                    paddingVertical: spacing.sm,
                    paddingLeft: spacing.xs,
                  },
                ]}
              />
            </View>
          </View>
          <FlatList
            data={results}
            keyExtractor={(item) => item.code}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: insets.bottom + spacing.lg }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleSelect(item)}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing.sm,
                  paddingHorizontal: spacing.lg,
                  paddingVertical: spacing.sm + 2,
                  backgroundColor: pressed ? theme.colors.surfaceContainerLow : "transparent",
                })}
              >
                <Text style={{ fontSize: 24 }}>{item.flag}</Text>
                <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, flex: 1 }]}>
                  {item.name}
                </Text>
                {item.code === value ? (
                  <Ionicons name="checkmark" size={20} color={theme.colors.primaryContainer} />
                ) : null}
              </Pressable>
            )}
            ItemSeparatorComponent={() => (
              <View style={{ height: 1, backgroundColor: theme.colors.outlineVariant, marginLeft: spacing.lg }} />
            )}
          />
        </View>
      </Modal>
    </View>
  );
}
