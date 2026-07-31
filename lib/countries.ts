import type { Country } from "@/types";

export const SCHENGEN_CODES = [
  "AT", "BE", "BG", "HR", "CZ", "DK", "EE", "FI", "FR", "DE",
  "GR", "HU", "IS", "IT", "LV", "LI", "LT", "LU", "MT", "NL",
  "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "CH",
];

export const COUNTRIES: Country[] = [
  { code: "TR", name: "Türkiye", nameEn: "Turkey", flag: "🇹🇷" },
  { code: "DE", name: "Almanya", nameEn: "Germany", flag: "🇩🇪", schengen: true },
  { code: "FR", name: "Fransa", nameEn: "France", flag: "🇫🇷", schengen: true },
  { code: "IT", name: "İtalya", nameEn: "Italy", flag: "🇮🇹", schengen: true },
  { code: "ES", name: "İspanya", nameEn: "Spain", flag: "🇪🇸", schengen: true },
  { code: "NL", name: "Hollanda", nameEn: "Netherlands", flag: "🇳🇱", schengen: true },
  { code: "BE", name: "Belçika", nameEn: "Belgium", flag: "🇧🇪", schengen: true },
  { code: "AT", name: "Avusturya", nameEn: "Austria", flag: "🇦🇹", schengen: true },
  { code: "CH", name: "İsviçre", nameEn: "Switzerland", flag: "🇨🇭", schengen: true },
  { code: "SE", name: "İsveç", nameEn: "Sweden", flag: "🇸🇪", schengen: true },
  { code: "NO", name: "Norveç", nameEn: "Norway", flag: "🇳🇴", schengen: true },
  { code: "DK", name: "Danimarka", nameEn: "Denmark", flag: "🇩🇰", schengen: true },
  { code: "FI", name: "Finlandiya", nameEn: "Finland", flag: "🇫🇮", schengen: true },
  { code: "PL", name: "Polonya", nameEn: "Poland", flag: "🇵🇱", schengen: true },
  { code: "CZ", name: "Çekya", nameEn: "Czechia", flag: "🇨🇿", schengen: true },
  { code: "GR", name: "Yunanistan", nameEn: "Greece", flag: "🇬🇷", schengen: true },
  { code: "PT", name: "Portekiz", nameEn: "Portugal", flag: "🇵🇹", schengen: true },
  { code: "HU", name: "Macaristan", nameEn: "Hungary", flag: "🇭🇺", schengen: true },
  { code: "HR", name: "Hırvatistan", nameEn: "Croatia", flag: "🇭🇷", schengen: true },
  { code: "RO", name: "Romanya", nameEn: "Romania", flag: "🇷🇴", schengen: true },
  { code: "BG", name: "Bulgaristan", nameEn: "Bulgaria", flag: "🇧🇬", schengen: true },
  { code: "SK", name: "Slovakya", nameEn: "Slovakia", flag: "🇸🇰", schengen: true },
  { code: "SI", name: "Slovenya", nameEn: "Slovenia", flag: "🇸🇮", schengen: true },
  { code: "LT", name: "Litvanya", nameEn: "Lithuania", flag: "🇱🇹", schengen: true },
  { code: "LV", name: "Letonya", nameEn: "Latvia", flag: "🇱🇻", schengen: true },
  { code: "EE", name: "Estonya", nameEn: "Estonia", flag: "🇪🇪", schengen: true },
  { code: "LU", name: "Lüksemburg", nameEn: "Luxembourg", flag: "🇱🇺", schengen: true },
  { code: "MT", name: "Malta", nameEn: "Malta", flag: "🇲🇹", schengen: true },
  { code: "IS", name: "İzlanda", nameEn: "Iceland", flag: "🇮🇸", schengen: true },
  { code: "LI", name: "Lihtenştayn", nameEn: "Liechtenstein", flag: "🇱🇮", schengen: true },
  { code: "GB", name: "Birleşik Krallık", nameEn: "United Kingdom", flag: "🇬🇧" },
  { code: "US", name: "Amerika Birleşik Devletleri", nameEn: "United States", flag: "🇺🇸" },
  { code: "CA", name: "Kanada", nameEn: "Canada", flag: "🇨🇦" },
  { code: "AU", name: "Avustralya", nameEn: "Australia", flag: "🇦🇺" },
  { code: "NZ", name: "Yeni Zelanda", nameEn: "New Zealand", flag: "🇳🇿" },
  { code: "JP", name: "Japonya", nameEn: "Japan", flag: "🇯🇵" },
  { code: "KR", name: "Güney Kore", nameEn: "South Korea", flag: "🇰🇷" },
  { code: "CN", name: "Çin", nameEn: "China", flag: "🇨🇳" },
  { code: "IN", name: "Hindistan", nameEn: "India", flag: "🇮🇳" },
  { code: "AE", name: "Birleşik Arap Emirlikleri", nameEn: "United Arab Emirates", flag: "🇦🇪" },
  { code: "SA", name: "Suudi Arabistan", nameEn: "Saudi Arabia", flag: "🇸🇦" },
  { code: "QA", name: "Katar", nameEn: "Qatar", flag: "🇶🇦" },
  { code: "EG", name: "Mısır", nameEn: "Egypt", flag: "🇪🇬" },
  { code: "RU", name: "Rusya", nameEn: "Russia", flag: "🇷🇺" },
  { code: "UA", name: "Ukrayna", nameEn: "Ukraine", flag: "🇺🇦" },
  { code: "GE", name: "Gürcistan", nameEn: "Georgia", flag: "🇬🇪" },
  { code: "AZ", name: "Azerbaycan", nameEn: "Azerbaijan", flag: "🇦🇿" },
  { code: "BR", name: "Brezilya", nameEn: "Brazil", flag: "🇧🇷" },
  { code: "MX", name: "Meksika", nameEn: "Mexico", flag: "🇲🇽" },
  { code: "ZA", name: "Güney Afrika", nameEn: "South Africa", flag: "🇿🇦" },
  { code: "TH", name: "Tayland", nameEn: "Thailand", flag: "🇹🇭" },
  { code: "SG", name: "Singapur", nameEn: "Singapore", flag: "🇸🇬" },
  { code: "MY", name: "Malezya", nameEn: "Malaysia", flag: "🇲🇾" },
  { code: "ID", name: "Endonezya", nameEn: "Indonesia", flag: "🇮🇩" },
  { code: "IE", name: "İrlanda", nameEn: "Ireland", flag: "🇮🇪" },
  { code: "CY", name: "Kıbrıs", nameEn: "Cyprus", flag: "🇨🇾" },
  { code: "AL", name: "Arnavutluk", nameEn: "Albania", flag: "🇦🇱" },
  { code: "RS", name: "Sırbistan", nameEn: "Serbia", flag: "🇷🇸" },
];

export function findCountry(code: string): Country | undefined {
  return COUNTRIES.find((c) => c.code === code);
}

export function searchCountries(query: string): Country[] {
  const q = query.trim().toLocaleLowerCase("tr");
  if (!q) return COUNTRIES;
  return COUNTRIES.filter(
    (c) =>
      c.name.toLocaleLowerCase("tr").includes(q) ||
      c.nameEn.toLocaleLowerCase("tr").includes(q) ||
      c.code.toLowerCase().includes(q.toLowerCase())
  );
}

export function isSchengen(code: string): boolean {
  return SCHENGEN_CODES.includes(code);
}
