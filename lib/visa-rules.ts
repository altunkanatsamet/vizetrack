import { isSchengen } from "@/lib/countries";
import type {
  ApplicationProfile,
  DocumentCategory,
  DocumentItem,
  EmploymentStatus,
} from "@/types";

interface DocTemplate {
  key: string;
  category: DocumentCategory;
  title: string;
  description: string;
  requirements: string[];
}

const ALWAYS_PERSONAL: DocTemplate[] = [
  {
    key: "passport_copy",
    category: "personal",
    title: "Pasaport Fotokopisi",
    description:
      "Pasaportunuzun kimlik bilgileri sayfasının net, renkli bir taraması veya fotoğrafı.",
    requirements: [
      "Pasaport son kullanma tarihine en az 6 ay olmalıdır.",
      "En az 2 boş sayfa bulunmalıdır.",
      "Tüm bilgiler net okunabilir olmalıdır.",
    ],
  },
  {
    key: "biometric_photo",
    category: "personal",
    title: "Biyometrik Fotoğraf",
    description: "Son 6 ay içinde çekilmiş, beyaz fonlu biyometrik vesikalık fotoğraf.",
    requirements: [
      "35x45 mm ölçülerinde olmalıdır.",
      "Beyaz veya açık gri fon kullanılmalıdır.",
      "Gözlük ve baş örtüsü (dini nedenler hariç) bulunmamalıdır.",
    ],
  },
  {
    key: "application_form",
    category: "personal",
    title: "Başvuru Formu",
    description: "Eksiksiz doldurulmuş ve imzalanmış vize başvuru formu.",
    requirements: [
      "Tüm alanlar okunaklı biçimde doldurulmalıdır.",
      "İmza pasaporttaki imza ile birebir uyuşmalıdır.",
      "Islak imza tercih edilir.",
    ],
  },
];

const TRAVEL_ALWAYS: DocTemplate[] = [
  {
    key: "flight_reservation",
    category: "travel",
    title: "Uçak Rezervasyonu",
    description: "Gidiş-dönüş uçuşlarınızı gösteren onaylı rezervasyon dökümü.",
    requirements: [
      "Gidiş ve dönüş tarihleri net görünmelidir.",
      "Yolcu adı pasaport ile birebir eşleşmelidir.",
      "Bilet satın alınmadan önce rezervasyon yeterlidir.",
    ],
  },
  {
    key: "travel_insurance",
    category: "travel",
    title: "Seyahat Sağlık Sigortası",
    description: "Tüm Schengen bölgesinde geçerli, minimum teminatlı seyahat sağlık sigortası.",
    requirements: [
      "En az 30.000 EUR teminat tutarı olmalıdır.",
      "Seyahat süresinin tamamını kapsamalıdır.",
      "Tıbbi tahliyeyi de içermelidir.",
    ],
  },
];

const ACCOMMODATION: DocTemplate = {
  key: "accommodation",
  category: "travel",
  title: "Konaklama Rezervasyonu",
  description: "Otel rezervasyonu veya davet eden kişinin adres belgesi.",
  requirements: [
    "Tüm seyahat süresini kapsamalıdır.",
    "Konaklama adresi net olmalıdır.",
    "Rezervasyon iptal edilebilir türde olabilir.",
  ],
};

const ITINERARY: DocTemplate = {
  key: "itinerary",
  category: "travel",
  title: "Seyahat Planı",
  description: "Gidilecek şehirleri ve tarihleri özetleyen gün gün seyahat programı.",
  requirements: [
    "Giriş ve çıkış tarihleri belirtilmelidir.",
    "Ziyaret edilecek yerler kısaca açıklanmalıdır.",
    "Konsolosluğun beklentisine uygun sade bir formatta olmalıdır.",
  ],
};

const INVITATION_LETTER: DocTemplate = {
  key: "invitation_letter",
  category: "travel",
  title: "Davet Mektubu",
  description: "Ev sahibi tarafından yazılmış, ıslak imzalı davet mektubu.",
  requirements: [
    "Davet edenin kimlik bilgileri yer almalıdır.",
    "Kalış süresi ve amacı belirtilmelidir.",
    "Davet edenin ikamet belgesi ile birlikte sunulmalıdır.",
  ],
};

const HOST_ID_COPY: DocTemplate = {
  key: "host_id_copy",
  category: "travel",
  title: "Ev Sahibinin İkamet Belgesi",
  description: "Davet eden kişinin kimlik veya oturum izni fotokopisi.",
  requirements: [
    "Belge güncel ve geçerli olmalıdır.",
    "Davet mektubundaki bilgilerle uyuşmalıdır.",
  ],
};

const BUSINESS_INVITATION: DocTemplate = {
  key: "business_invitation",
  category: "travel",
  title: "İş Davet Mektubu",
  description: "Görüşülecek şirketten gelen resmi davet yazısı.",
  requirements: [
    "Şirket antetli kağıdına yazılmış olmalıdır.",
    "Ziyaretin amacı ve süresi belirtilmelidir.",
    "Yetkili imza ve kaşe bulunmalıdır.",
  ],
};

const UNIVERSITY_ACCEPTANCE: DocTemplate = {
  key: "university_acceptance",
  category: "travel",
  title: "Üniversite Kabul Mektubu",
  description: "Eğitim kurumundan alınan resmi kabul mektubu.",
  requirements: [
    "Program adı ve süresi belirtilmelidir.",
    "Kurumun resmi antetli kağıdında olmalıdır.",
  ],
};

const TUITION_PROOF: DocTemplate = {
  key: "tuition_proof",
  category: "financial",
  title: "Öğrenim Ücreti Ödeme Belgesi",
  description: "Okul ücretinin ödendiğine veya karşılandığına dair belge.",
  requirements: ["Ödeme tutarı ve tarihi net olmalıdır.", "Banka dekontu ile desteklenmelidir."],
};

function incomeTemplate(status: EmploymentStatus): DocTemplate {
  switch (status) {
    case "employed":
      return {
        key: "salary_slip",
        category: "financial",
        title: "Maaş Bordrosu (Son 3 Ay)",
        description: "İşvereninizden alınan son üç aya ait maaş bordroları.",
        requirements: [
          "Şirket kaşesi ve imzası bulunmalıdır.",
          "Net ve brüt maaş bilgisi görünmelidir.",
        ],
      };
    case "self-employed":
      return {
        key: "tax_registration",
        category: "financial",
        title: "Vergi Levhası ve Ticari Sicil Gazetesi",
        description: "İşletmenizin güncel vergi levhası ve ticari sicil kaydı.",
        requirements: [
          "Son yıla ait vergi levhası olmalıdır.",
          "Şirket ortaklık yapısı net görünmelidir.",
        ],
      };
    case "student":
      return {
        key: "sponsor_statement",
        category: "financial",
        title: "Sponsor Banka Hesap Dökümü",
        description: "Masraflarınızı karşılayan sponsorun son 3 aylık hesap dökümü.",
        requirements: [
          "Sponsorluk beyanı ile birlikte sunulmalıdır.",
          "Yeterli bakiye gösterilmelidir.",
        ],
      };
    case "retired":
      return {
        key: "pension_statement",
        category: "financial",
        title: "Emekli Maaş Dökümü",
        description: "Son 3 aya ait emekli maaşı yatırıldığını gösteren hesap dökümü.",
        requirements: ["SGK emekli belgesi ile uyumlu olmalıdır.", "Son 3 ayı kapsamalıdır."],
      };
    case "unemployed":
      return {
        key: "sponsor_commitment",
        category: "financial",
        title: "Sponsor Taahhütnamesi",
        description: "Seyahat masraflarını üstlenen kişinin taahhüt ve gelir belgesi.",
        requirements: [
          "Sponsorun gelir belgesi eklenmelidir.",
          "Noter onaylı taahhütname tercih edilir.",
        ],
      };
  }
}

function employmentTemplate(status: EmploymentStatus): DocTemplate | null {
  switch (status) {
    case "employed":
      return {
        key: "employment_letter",
        category: "employment",
        title: "Çalışma ve İzin Belgesi",
        description: "İşyerinizden alınan görev, maaş ve onaylı izin bilgisini içeren yazı.",
        requirements: [
          "İşe başlama tarihi belirtilmelidir.",
          "Seyahat için onaylanan izin tarihleri yer almalıdır.",
          "Şirket kaşesi ve yetkili imzası bulunmalıdır.",
        ],
      };
    case "self-employed":
      return {
        key: "company_activity_document",
        category: "employment",
        title: "Şirket Faaliyet Belgesi",
        description: "İşletmenizin faaliyette olduğunu gösteren güncel belge.",
        requirements: ["Son 6 ay içinde alınmış olmalıdır.", "Ticaret odası onaylı olmalıdır."],
      };
    case "student":
      return {
        key: "student_certificate",
        category: "employment",
        title: "Öğrenci Belgesi",
        description: "Kayıtlı olduğunuz okuldan alınan güncel öğrenci belgesi.",
        requirements: [
          "Güncel dönem için alınmış olmalıdır.",
          "Okul onaylı ve imzalı olmalıdır.",
        ],
      };
    case "retired":
      return {
        key: "retirement_document",
        category: "employment",
        title: "Emeklilik Belgesi (SGK)",
        description: "SGK'dan alınan emeklilik durumunu gösteren belge.",
        requirements: ["Güncel tarihli olmalıdır.", "SGK kaşesi bulunmalıdır."],
      };
    case "unemployed":
      return null;
  }
}

export function generateDocumentChecklist(profile: ApplicationProfile): DocumentItem[] {
  const templates: DocTemplate[] = [...ALWAYS_PERSONAL, ...TRAVEL_ALWAYS];

  templates.push(incomeTemplate(profile.employmentStatus));
  const employmentDoc = employmentTemplate(profile.employmentStatus);
  if (employmentDoc) templates.push(employmentDoc);

  templates.push({
    key: "bank_statement",
    category: "financial",
    title: "Banka Hesap Dökümü (Son 3 Ay)",
    description: "Güncel bakiyenizi ve son 3 aylık hareketlerinizi gösteren hesap dökümü.",
    requirements: [
      "Son 3 aya ait hareketleri içermelidir.",
      "Banka tarafından kaşeli ve ıslak imzalı olmalıdır.",
      "Banka imza sirküleri eklenmelidir.",
    ],
  });

  if (profile.purpose === "tourist") {
    templates.push(ACCOMMODATION, ITINERARY);
  } else if (profile.purpose === "business") {
    templates.push(ACCOMMODATION, BUSINESS_INVITATION);
  } else if (profile.purpose === "student") {
    templates.push(ACCOMMODATION, UNIVERSITY_ACCEPTANCE, TUITION_PROOF);
  } else if (profile.purpose === "family") {
    templates.push(INVITATION_LETTER, HOST_ID_COPY);
  }

  const destinationSchengen = isSchengen(profile.destinationCountryCode);

  if (profile.destinationCountryCode === "US") {
    templates.push({
      key: "ds160_confirmation",
      category: "travel",
      title: "DS-160 Onay Sayfası",
      description: "Online DS-160 formunu tamamladıktan sonra alınan onay sayfası çıktısı.",
      requirements: ["Barkod numarası net görünmelidir.", "Form bilgileri pasaportla uyumlu olmalıdır."],
    });
  }

  if (profile.destinationCountryCode === "GB") {
    templates.push({
      key: "ihs_payment",
      category: "financial",
      title: "IHS Sağlık Sigortası Ek Ücreti Belgesi",
      description: "İngiltere sağlık sistemine yapılan ek ücret ödemesinin makbuzu.",
      requirements: ["Ödeme referans numarası bulunmalıdır.", "Başvuru süresini tam kapsamalıdır."],
    });
  }

  if (!destinationSchengen && profile.destinationCountryCode !== "US" && profile.destinationCountryCode !== "GB") {
    templates.push({
      key: "return_ticket_proof",
      category: "travel",
      title: "Dönüş Bileti Kanıtı",
      description: "Ülkeye dönüşünüzü gösteren bilet veya rezervasyon kaydı.",
      requirements: ["Dönüş tarihi vize süresini aşmamalıdır."],
    });
  }

  const seen = new Set<string>();
  const unique = templates.filter((t) => {
    if (seen.has(t.key)) return false;
    seen.add(t.key);
    return true;
  });

  return unique.map((t) => ({
    id: t.key,
    category: t.category,
    title: t.title,
    description: t.description,
    requirements: t.requirements,
    status: "missing" as const,
  }));
}

export const CATEGORY_LABELS: Record<DocumentCategory, string> = {
  personal: "Kişisel",
  financial: "Finansal",
  travel: "Seyahat",
  employment: "İstihdam",
};

export const PURPOSE_LABELS: Record<ApplicationProfile["purpose"], string> = {
  tourist: "Turistik",
  business: "İş",
  student: "Öğrenci",
  family: "Aile Ziyareti",
};

export const EMPLOYMENT_LABELS: Record<EmploymentStatus, string> = {
  employed: "Ücretli Çalışan",
  "self-employed": "Serbest Meslek",
  student: "Öğrenci",
  retired: "Emekli",
  unemployed: "İşsiz",
};
