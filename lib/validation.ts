const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPassword(value: string): boolean {
  return value.length >= 8;
}

export function emailError(value: string): string | undefined {
  if (!value.trim()) return "E-posta adresi gerekli.";
  if (!isValidEmail(value)) return "Geçerli bir e-posta adresi girin.";
  return undefined;
}

export function passwordError(value: string): string | undefined {
  if (!value) return "Şifre gerekli.";
  if (!isValidPassword(value)) return "Şifre en az 8 karakter olmalıdır.";
  return undefined;
}

export function nameError(value: string): string | undefined {
  if (!value.trim()) return "Ad Soyad gerekli.";
  if (value.trim().length < 2) return "Ad Soyad en az 2 karakter olmalıdır.";
  return undefined;
}
