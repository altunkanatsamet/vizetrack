import type { Language } from "@/types";

const dict = {
  tab_home: { tr: "Ana Sayfa", en: "Home" },
  tab_documents: { tr: "Belgeler", en: "Documents" },
  tab_appointments: { tr: "Randevular", en: "Appointments" },
  tab_insights: { tr: "İpuçları", en: "Insights" },
  tab_profile: { tr: "Profil", en: "Profile" },

  common_save: { tr: "Kaydet", en: "Save" },
  common_cancel: { tr: "Vazgeç", en: "Cancel" },
  common_delete: { tr: "Sil", en: "Delete" },
  common_edit: { tr: "Düzenle", en: "Edit" },
  common_add: { tr: "Ekle", en: "Add" },
  common_continue: { tr: "Devam Et", en: "Continue" },
  common_back: { tr: "Geri", en: "Back" },
  common_next: { tr: "İleri", en: "Next" },
  common_done: { tr: "Tamam", en: "Done" },
  common_loading: { tr: "Yükleniyor…", en: "Loading…" },
  common_retry: { tr: "Tekrar Dene", en: "Retry" },
  common_logout: { tr: "Çıkış Yap", en: "Log Out" },
  common_upload: { tr: "Yükle", en: "Upload" },
  common_remove: { tr: "Kaldır", en: "Remove" },
  common_close: { tr: "Kapat", en: "Close" },
  common_all: { tr: "Tümü", en: "All" },
  common_search: { tr: "Ara", en: "Search" },

  status_complete: { tr: "Tamamlandı", en: "Complete" },
  status_missing: { tr: "Eksik", en: "Missing" },
  status_expiring: { tr: "Süresi Geçiyor", en: "Expiring" },

  greeting: { tr: "Merhaba", en: "Hello" },
  dashboard_active_application: { tr: "Aktif Başvuru", en: "Active Application" },
  dashboard_next_steps: { tr: "Sıradaki Adımlar", en: "Next Steps" },
  dashboard_quick_access: { tr: "Hızlı Erişim", en: "Quick Access" },

  documents_title: { tr: "Belge Listesi", en: "Document Checklist" },
  documents_missing_filter: { tr: "Eksik", en: "Missing" },
  documents_complete_filter: { tr: "Tamamlanan", en: "Complete" },

  appointments_title: { tr: "Randevu Takibi", en: "Appointment Tracking" },
  timeline_title: { tr: "Başvuru Süreci", en: "Application Process" },
  community_title: { tr: "Topluluk İstatistikleri", en: "Community Insights" },
  profile_title: { tr: "Profil", en: "Profile" },
  assistant_title: { tr: "Vize Asistanı", en: "Visa Assistant" },

  auth_login_title: { tr: "Hesabınıza giriş yapın", en: "Sign in to your account" },
  auth_email: { tr: "E-posta", en: "Email" },
  auth_password: { tr: "Şifre", en: "Password" },
  auth_login_button: { tr: "Giriş Yap", en: "Log In" },
  auth_forgot_password: { tr: "Şifremi Unuttum", en: "Forgot Password" },
  auth_no_account: { tr: "Hesabınız yok mu?", en: "Don't have an account?" },
  auth_create_account: { tr: "Hesap Oluştur", en: "Create Account" },

  empty_generic_title: { tr: "Henüz bir şey yok", en: "Nothing here yet" },
} as const;

export type TranslationKey = keyof typeof dict;

export function translate(key: TranslationKey, lang: Language): string {
  return dict[key][lang];
}
