import type { Language } from "@/types";

const MONTHS_TR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEKDAYS_TR = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatDate(iso: string, lang: Language = "tr"): string {
  const d = new Date(iso);
  const months = lang === "tr" ? MONTHS_TR : MONTHS_EN;
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`;
}

export function formatDateTime(iso: string, lang: Language = "tr"): string {
  const d = new Date(iso);
  return `${formatDate(iso, lang)}, ${String(d.getHours()).padStart(2, "0")}:${String(
    d.getMinutes()
  ).padStart(2, "0")}`;
}

export function weekdayLabel(dayIndex: number, lang: Language = "tr"): string {
  return (lang === "tr" ? WEEKDAYS_TR : WEEKDAYS_EN)[dayIndex];
}

export function monthLabel(monthIndex: number, lang: Language = "tr"): string {
  return (lang === "tr" ? MONTHS_TR : MONTHS_EN)[monthIndex];
}

export function daysUntil(iso: string): number {
  const target = new Date(iso);
  target.setHours(0, 0, 0, 0);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - now.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function monthsAgo(iso: string): number {
  const then = new Date(iso);
  const now = new Date();
  return (now.getFullYear() - then.getFullYear()) * 12 + (now.getMonth() - then.getMonth());
}

export function isOlderThanMonths(iso: string, months: number): boolean {
  return monthsAgo(iso) >= months;
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function firstWeekdayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}
