import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/hooks/useTheme";
import { daysInMonth, firstWeekdayOfMonth, weekdayLabel } from "@/lib/date";
import { radius, spacing } from "@/lib/theme";

interface CalendarMonthProps {
  year: number;
  month: number;
  markedDateIso?: string;
  selectedDateIso?: string;
  onSelectDate: (dateIso: string) => void;
  onChangeMonth: (year: number, month: number) => void;
}

const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

function toIso(year: number, month: number, day: number): string {
  const d = new Date(year, month, day, 12, 0, 0);
  return d.toISOString();
}

function sameDay(isoA: string | undefined, year: number, month: number, day: number): boolean {
  if (!isoA) return false;
  const d = new Date(isoA);
  return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
}

export function CalendarMonth({
  year,
  month,
  markedDateIso,
  selectedDateIso,
  onSelectDate,
  onChangeMonth,
}: CalendarMonthProps) {
  const theme = useTheme();
  const today = new Date();

  const totalDays = daysInMonth(year, month);
  const firstWeekday = firstWeekdayOfMonth(year, month);
  const leadingBlanks = WEEKDAY_ORDER.indexOf(firstWeekday);

  const cells: (number | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const goPrev = () => {
    if (month === 0) onChangeMonth(year - 1, 11);
    else onChangeMonth(year, month - 1);
  };
  const goNext = () => {
    if (month === 11) onChangeMonth(year + 1, 0);
    else onChangeMonth(year, month + 1);
  };

  return (
    <View>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: spacing.sm }}>
        <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
          {new Date(year, month).toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}
        </Text>
        <View style={{ flexDirection: "row", gap: spacing.xs }}>
          <Pressable
            onPress={goPrev}
            hitSlop={8}
            style={{
              width: 32,
              height: 32,
              borderRadius: radius.md,
              borderWidth: 1,
              borderColor: theme.colors.cardBorder,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-back" size={16} color={theme.colors.onSurface} />
          </Pressable>
          <Pressable
            onPress={goNext}
            hitSlop={8}
            style={{
              width: 32,
              height: 32,
              borderRadius: radius.md,
              borderWidth: 1,
              borderColor: theme.colors.cardBorder,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-forward" size={16} color={theme.colors.onSurface} />
          </Pressable>
        </View>
      </View>

      <View style={{ flexDirection: "row" }}>
        {WEEKDAY_ORDER.map((w) => (
          <Text
            key={w}
            style={[
              theme.typography.labelSm,
              { color: theme.colors.onSurfaceVariant, flex: 1, textAlign: "center" },
            ]}
          >
            {weekdayLabel(w)}
          </Text>
        ))}
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: spacing.xs }}>
        {cells.map((day, idx) => {
          if (day === null) return <View key={`blank-${idx}`} style={{ width: `${100 / 7}%`, aspectRatio: 1 }} />;

          const isToday = sameDay(today.toISOString(), year, month, day);
          const isMarked = markedDateIso ? sameDay(markedDateIso, year, month, day) : false;
          const isSelected = selectedDateIso ? sameDay(selectedDateIso, year, month, day) : false;

          return (
            <View key={day} style={{ width: `${100 / 7}%`, aspectRatio: 1, padding: 2 }}>
              <Pressable
                onPress={() => onSelectDate(toIso(year, month, day))}
                style={{
                  flex: 1,
                  borderRadius: radius.md,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: isMarked ? theme.colors.primaryContainer : "transparent",
                  borderWidth: isSelected && !isMarked ? 2 : isToday ? 1 : 0,
                  borderColor: isSelected ? theme.colors.primaryContainer : theme.colors.outline,
                }}
              >
                <Text
                  style={[
                    theme.typography.bodyMd,
                    {
                      color: isMarked ? theme.colors.onPrimary : theme.colors.onSurface,
                      fontWeight: isToday || isMarked ? "700" : "400",
                    },
                  ]}
                >
                  {day}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}
