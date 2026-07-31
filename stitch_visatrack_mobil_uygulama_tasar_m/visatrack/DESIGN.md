---
name: VisaTrack
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf1'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fa'
  on-surface: '#111c2c'
  on-surface-variant: '#43474e'
  inverse-surface: '#263142'
  inverse-on-surface: '#ebf1ff'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#485f82'
  primary: '#00152f'
  on-primary: '#ffffff'
  primary-container: '#0f2a4a'
  on-primary-container: '#7a92b7'
  inverse-primary: '#b0c8f0'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#131617'
  on-tertiary: '#ffffff'
  tertiary-container: '#272a2b'
  on-tertiary-container: '#8f9192'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#b0c8f0'
  on-primary-fixed: '#001c3a'
  on-primary-fixed-variant: '#304869'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e1e3e4'
  tertiary-fixed-dim: '#c5c7c8'
  on-tertiary-fixed: '#191c1d'
  on-tertiary-fixed-variant: '#454748'
  background: '#f9f9ff'
  on-background: '#111c2c'
  surface-variant: '#d8e3fa'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  headline-md-mobile:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
spacing:
  container-margin: 20px
  stack-gap: 16px
  element-gap: 8px
  section-padding: 32px
---

## Brand & Style
Bu tasarım sistemi, resmiyet, güven ve profesyonellik temelleri üzerine inşa edilmiştir. Hedef kitle, vize başvuru süreçlerini takip eden bireysel kullanıcılar ve kurumsal danışmanlardır. Kullanıcı arayüzü, devlet kurumlarının ciddiyetini ve bankacılık uygulamalarının güven veren yapısını yansıtmalıdır.

Tasarım stili **Kurumsal / Modern** ve **Minimalizm** yaklaşımlarının bir birleşimidir. Karmaşadan uzak, bilgi hiyerarşisinin ön planda olduğu, geniş beyaz alanların kullanıldığı ve net çizgilerin hakim olduğu bir yapı benimsenmiştir. Duygusal karşılığı; "Kontrol bende", "Güvendeyim" ve "Süreç şeffaf" hisleridir. Gereksiz dekoratif öğelerden kaçınılarak, işlevsellik ve okunabilirlik en üst düzeye çıkarılmıştır.

## Colors
Renk paleti, kurumsal otoriteyi ve prestiji temsil eder.

- **Primary (#0F2A4A):** "Deep Navy". Ana navigasyon öğeleri, başlıklar ve birincil eylemler için kullanılır. Kararlılık ve profesyonellik hissi verir.
- **Secondary (#C5A059):** "Muted Gold". Önemli uyarılar, premium özellikler veya vurgulanması gereken vize durumları için aksan rengi olarak kullanılır. Altın tonu, yüksek kalite standartlarını simgeler.
- **Backgrounds:** Ana arka plan için saf beyaz (#FFFFFF), katman ayrımı ve form alanları için ise açık gri (#F8F9FA) kullanılır.
- **Status Colors:** Başarı durumları için doygunluğu düşük yeşil, hatalar için ise kurumsal kimliğe uygun soğuk bir kırmızı tonu tercih edilmelidir.

## Typography
Tipografi sistemi için **Inter** tercih edilmiştir. Sistematik, nötr ve oldukça okunaklı yapısı ile kurumsal bir dil oluşturur.

- **Hiyerarşi:** Başlıklarda daha ağır font ağırlıkları (Bold/Semi-bold) tercih edilerek bilgi mimarisi netleştirilmiştir.
- **Okunabilirlik:** Metin bloklarında yeterli satır yüksekliği bırakılarak, karmaşık vize yönergelerinin rahat okunması sağlanmıştır.
- **Diller:** Türkçe karakter desteği tamdır ve tipografik ölçek mobil öncelikli olacak şekilde optimize edilmiştir.
- **Etiketler:** Form başlıkları ve küçük veri setleri için 12px "Upper-case" kullanımı, kurumsal bir dokunuş katar.

## Layout & Spacing
Mobil cihazlar için 4 veya 8 sütunlu fluid grid sistemi uygulanır. 

- **Kenar Boşlukları:** Ekranın sağ ve sol kısımlarında sabit 20px "Safe Margin" bırakılmalıdır. 
- **Ritim:** 8px tabanlı bir boşluk sistemi (8, 16, 24, 32, 48, 64) kullanılır. 
- **İçerik Akışı:** Kart içi öğeler arası 8px veya 12px; ana bölümler arası 32px boşluk bırakılarak dikey hiyerarşi korunur.
- **Gruplama:** Birbiriyle ilişkili form alanları yakın, farklı işlem adımları ise belirgin şekilde ayrık konumlandırılır.

## Elevation & Depth
Bu tasarım sisteminde derinlik, gölgelerden ziyade **Düşük Kontrastlı Çizgiler (Low-contrast outlines)** ve **Tonal Katmanlar** ile sağlanır.

- **Yüzeyler:** Ana arka plan beyazdır. Kartlar ve giriş alanları #F8F9FA rengindeki hafif gri dolgular veya 1px kalınlığındaki ince gri (#E2E8F0) borderlar ile ayrılır.
- **Shadows:** Gölge kullanımı minimumda tutulmalıdır. Sadece yüzen aksiyon butonları (FAB) veya çok kritik modal pencerelerinde, renkle hafifçe tonlanmış, çok yaygın (soft) bir gölge kullanılabilir.
- **Odak:** Aktif form alanları veya seçili kartlar için Primary (#0F2A4A) renginde 2px kalınlığında net bir border kullanılır.

## Shapes
Kurumsal ve devlet odaklı ciddi bir imaj için **keskin köşeler (0px)** benimsenmiştir.

- **Butonlar ve Kartlar:** Tüm etkileşimli öğeler tam kare köşelere sahiptir. 
- **Görseller:** Pasaport fotoğrafları veya belge önizlemeleri çerçevesiz ve keskin bitişli olmalıdır.
- **İkonlar:** Köşeli (Sharp) varyantlara sahip lineer ikon setleri kullanılmalıdır. Yuvarlak hatlı "playful" ikonlardan kaçınılmalıdır.

## Components
- **Buttons:** Birincil butonlar dolu (Solid) Deep Navy, metinler beyazdır. İkincil butonlar 1px Navy border ve Navy metin içerir. 
- **Input Fields:** Arka planı hafif gri (#F8F9FA), alt sınırı 1px gri border ile belirlenmiş, focus durumunda Navy rengine dönen keskin hatlı kutular. Etiketler üstte ve sola hizalıdır.
- **Status Indicators (Status Chips):** Kare köşeli, metin renginin çok açık bir tonuyla dolgulanmış (örneğin "Onaylandı" için açık yeşil zemin üzerine koyu yeşil metin) etiketler.
- **Cards:** Beyaz zemin üzerine 1px ince gri border ile çerçevelenmiş, içinde bol beyaz alan barındıran yapılar.
- **Lists:** Satır aralarında tam genişlikte ince separatörler kullanılır. Ok işareti gibi yönlendirici ikonlar minimalist ve incedir.
- **Checkboxes:** Kare formda, işaretlendiğinde Navy dolgu ve beyaz tik işareti ile gösterilir.