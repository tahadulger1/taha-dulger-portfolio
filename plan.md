# Portfolyo Yenileme Planı: "Masa 7"

> Durum: plan aşaması, kod yazılmadı.

## 1. Fikir

Tek site, iki nostalji:

- **PC:** Yıl 2005, Giresun'da bir internet kafe. Ziyaretçi Masa 7'ye oturur ve XP dönemi bir masaüstünde klasörleri açarak portfolyoyu gezer.
- **Telefon:** 2000'lerin başından bir kişisel web sayfası. "Web Sayfama Hoş Geldiniz!!!"

İki tarafta da içerik aynı kaynaktan gelir, yalnızca sunum değişir.

**His:** açık renkli, canlı, esprili. Görüntü eski, kullanım modern: akıcı, hızlı, okunaklı.

## 2. Kararlar

| Konu | Karar |
|---|---|
| Tema | İnternet kafe hikâyeli masaüstü *(varsayım; vazgeçilirse Aşama 2'deki kafe katmanı çıkar, gerisi değişmez)* |
| Diller | Türkçe (varsayılan) + İngilizce |
| Dil tonu | Samimi, hafif esprili |
| Ses | Var, kapalı başlar |
| Okul | OMÜ Ön-Yüz Yazılım Geliştirme, mezun, 3,50 / 4,00 |
| ERP görseli | Uydurma veriyle yeniden üretilecek |
| BitKesit | Sitede yer almayacak |
| Dol-Sef | Canlı bağlantısıyla yer alacak |
| Deneyim | Staj ve OMÜ Bilgi İşlem dahil |
| Eksik içerik | Metin ve görseller üretilecek, gerçek belge taklidi üretilmeyecek |

## 3. PC deneyimi

### Açılış
1. Kafe ekranı: "Masa 7 açıldı, iyi eğlenceler."
2. Kısa yükleme çubuğu. Masaüstü kodu bu sırada iner.
3. Masaüstü gelir, "Beni Oku" penceresi kendiliğinden açılır: kim olduğum, ne yaptığım, nereye tıklanacağı.

Toplam en fazla 3 saniye sürer, tıklayınca geçilir, ikinci ziyarette atlanır.

### Masaüstü simgeleri

| Simge | İçerik |
|---|---|
| Beni Oku.txt | Hakkımda, çalışma biçimim |
| Projelerim | Her proje bir klasör |
| Görsellerim | Proje görselleri, slayt gösterisi |
| Belgelerim | Eğitim, deneyim, programlar, CV |
| Bilgisayarım | Yetenekler, "sistem özellikleri" ve disk sürücüleri olarak |
| Internet | Projeleri gösteren eski tarayıcı |
| Messenger | İletişim |
| Yumurta Tarlası | Mayın tarlası uyarlaması |
| Geri Dönüşüm Kutusu | Yarım kalan fikirler |
| **Hızlı CV** | Acelesi olan için tek tıkla sade CV |

### Pencereler
- Sürükleme, boyutlandırma, simge durumuna küçültme, ekranı kaplama, öne gelme.
- Açılış ve küçülme animasyonu görev çubuğundaki düğmeye doğru akar.
- Başlat menüsü, saat, masaüstü sağ tık menüsü, duvar kâğıdı değiştirme.
- Klasör simgesi çift tıkla, menü öğesi tek tıkla açılır; ilk açılışta küçük bir ipucu gösterilir.

### Proje klasörü
Her klasörde: `Proje Hakkında.txt`, görseller, kullanılan teknolojiler ve varsa "Siteyi Aç". Site, eski tarayıcı penceresinde gösterilir. Gömülmeye izin vermeyen sitelerde pencerede kaydırılabilir tam sayfa görüntüsü ve "Yeni sekmede aç" düğmesi çıkar.

| Site | Pencere içinde | Kontrol (29.12.2026) |
|---|---|---|
| Dol-Sef | Canlı açılır | Engel başlığı yok |
| Athletic Sport Center | Canlı açılır | Engel başlığı yok |
| Optimi.gg | Görüntü + bağlantı | `X-Frame-Options: SAMEORIGIN` |
| Giresun Yumurta | Görüntü + bağlantı | `X-Frame-Options: DENY` |

### Sürprizler
- **Tavuk yardımcı:** Arada bir laf atar, tek tıkla susturulur.
- **Süre sayacı:** Köşede çalışır. 5. dakikada bir kez "Süreniz doluyor, uzatalım mı?" der ve iletişime yönlendirir; siteyi kilitlemez.
- **Titreşim:** Messenger'da pencere sallanır.
- **Mavi ekran:** Kendi hazırladığım bir komut dosyasını açana çıkan şaka ekranı, bir tuşla kapanır.

## 4. Telefon deneyimi

Tek sayfa, yukarıdan aşağıya:

1. Hoş geldiniz başlığı ve kayan yazı
2. Menü: Ana Sayfa, Projeler, Deneyim, Okul, Belgeler, Yetenekler, İletişim
3. Hakkımda
4. Projeler: çerçeveli kartlar, "YENİ!" etiketleri
5. Deneyim
6. Okul ve belgeler
7. Yetenekler
8. "Yapım aşamasında" köşesi: devam eden işler
9. İletişim ve Hızlı CV
10. Altbilgi: "En iyi 800x600 çözünürlükte görüntülenir" ve "PC sürümünü gör"

**Sayaç:** Uydurma ziyaretçi sayısı yazmaz. "Bu sayfaya 3. gelişin" der ve sayıyı ziyaretçinin kendi cihazında tutar.

**Ziyaretçi defteri:** Gerçek kayıt için veritabanı ve kötüye kullanım koruması ister. İlk sürümde yok, bkz. Bölüm 10.

## 5. İçerik

### Projeler

| Proje | Tür | Özet | Teknoloji | Bağlantı |
|---|---|---|---|---|
| Giresun Yumurta ERP | İşletme yazılımı | Satış, tahsilat, stok ve cari takibini tek panelde toplayan, kullanımda olan sistem | Next.js, TypeScript, Supabase, PostgreSQL | Yok, kapalı sistem |
| Optimi.gg | Freelance | Vue tabanlı platformun Next.js mimarisine taşınması | Next.js, React | optimi.gg |
| Giresun Yumurta | Kurumsal site | Aile işletmesinin web vitrini | Mevcut içerikten alınacak | giresunyumurta.com |
| Athletic Sport Center | Arayüz | Spor merkezi için mobil öncelikli site | Mevcut içerikten alınacak | athleticgiresun.netlify.app |
| Dol-Sef | Ekip projesi | Giresun dolmuş hatları, durakları ve sefer saatleri rehberi; backend bende. Araç konumları şimdilik simülasyon | Backend: Node.js, Express, TypeScript, PostgreSQL. Frontend: React, Vite, Leaflet, Three.js | giresun-dolmus-web.vercel.app |
| Akıllı Günlük | Bitirme projesi | Serbest yazıyı görev, not ve etkinliğe çeviren yapay zekâ destekli planlayıcı | Next.js, Prisma, SQLite, Gemini API | Yok |
| vrkonut | Devam ediyor | Konutları 3D ve VR ile gezdirme | Teyit edilecek | Yok |

**Geri Dönüşüm Kutusu:** Yapay İtiraf, BrandFrameAI, Zuzu Stories. Her birinde kısa ve esprili bir "neden burada" notu olur.

### Eğitim ve belgeler
- Ondokuz Mayıs Üniversitesi, Ön-Yüz Yazılım Geliştirme (ön lisans), 2024–2026, mezun, **3,50 / 4,00**
- Ordu Özel Bahçeşehir Fen Lisesi
- YÖK ve BTK Akademi Veri Analizi Okulu
- FIRST LEGO League, takım kaptanlığı

Her biri bir **bilgi kartı** olarak tasarlanır. Kartlar diploma, mühür veya imza taklidi içermez. Gerçek belge gelirse aynı pencerede açılır.

### Deneyim

| Yer | Rol | Dönem |
|---|---|---|
| Giresun Yumurta | Yazılım Geliştirici | Haziran 2025 – devam ediyor |
| Optimi.gg | Freelance Front-end Developer | Ocak – Mart 2026 |
| OMÜ Bilgi İşlem Daire Başkanlığı | Öğrenci çalışan | Ocak 2026 |
| 2324.co Media | Stajyer: sosyal medya, fotoğraf-video, katalog ve pano tasarımı | Temmuz – Ağustos 2025 |

Hızlı CV'de, PC'de Belgelerim klasöründe ve telefonda "Deneyim" bölümünde yer alır.

### Üretilecekler
- Tüm Türkçe ve İngilizce metinler
- Simge seti, imleçler, tavuk karakteri (SVG)
- Duvar kâğıdı: fındık bahçeli yeşil tepe ve Karadeniz, birkaç renk seçeneği
- ERP ekran görüntüsü: bütün ad ve tutarlar uydurma, üzerinde "demo veri" etiketi
- Bağlantısı olmayan projeler için temsilî kapak çizimleri
- Kısa ses efektleri (kodla üretilen)
- PDF CV (TR ve EN)

Microsoft logosu, simgeleri, sesleri veya duvar kâğıdı **kullanılmaz**; hepsi dönemi andıran özgün çizimlerdir.

## 6. Görsel dil

| | PC | Telefon |
|---|---|---|
| Ana renkler | Gök mavisi, çimen yeşili, krem | Krem zemin, lacivert bağlantı, sarı ve kırmızı vurgu |
| Yazı tipi | Tahoma, Verdana, sans-serif | Verdana, Tahoma, sans-serif |
| Gövde yazısı | En az 13 px | En az 16 px |
| Hareket | 150–250 ms, yumuşak | Kayan yazı ve küçük vurgular |

Yanıp sönen öğeler saniyede bir defadan hızlı olmaz. "Hareketi azalt" ayarı açık olanlarda animasyonlar kapanır.

## 7. Teknik yapı

Mevcut altyapı kalır: Next.js 14 App Router, next-intl, Tailwind 3, Vercel. Sürüm yükseltme bu işin parçası değil.

### PC / telefon ayrımı
1. Sunucu her zaman eski web sayfası görünümünü üretir. Arama motorları ve JavaScript'siz tarayıcılar bütün içeriği görür.
2. Sayfa çizilmeden önce çalışan küçük bir betik ekrana bakar: en az 1024 px genişlik ve fare varsa PC modu.
3. PC modunda kafe ekranı görünür, masaüstü kodu arkada yüklenir. Telefon bu kodu hiç indirmez.
4. İki tarafta da diğer sürüme geçiş bağlantısı bulunur, seçim hatırlanır.

### Klasörler

```
app/[locale]/page.tsx       iki görünümün giriş noktası
app/[locale]/cv/page.tsx    Hızlı CV, yazdırılabilir
content/                    projeler, eğitim, yetenekler (tek kaynak)
components/retro/           telefon görünümü
components/desktop/         masaüstü, pencere yöneticisi, görev çubuğu
components/desktop/apps/    her pencerenin içeriği
messages/tr.json, en.json   arayüz metinleri
public/images/              yeniden adlandırılmış, sıkıştırılmış görseller
```

Pencere yöneticisi ek kütüphane olmadan yazılır. Eski koyu tema bileşenleri, yenileri tamamlanınca silinir.

## 8. Aşamalar

| # | İş | Bitti sayılması için |
|---|---|---|
| 1 | İçerik kaynağı, telefon görünümü, Hızlı CV | Bütün içerik telefonda iki dilde okunuyor |
| 2 | Masaüstü, pencere yöneticisi, kafe açılışı | Pencereler sürükleniyor, boyutlanıyor, küçülüyor |
| 3 | Klasörler, tarayıcı, belgeler, görseller, Messenger | Telefondaki her içeriğe PC'den de ulaşılıyor |
| 4 | Çizimler, ERP demo görseli, duvar kâğıdı, sesler | Geçici görsel kalmadı, eski ERP görseli kaldırıldı |
| 5 | Yumurta Tarlası, tavuk, süre sayacı, mavi ekran | Hepsi kapatılabiliyor, içeriğin önüne geçmiyor |
| 6 | Test, hız ve erişilebilirlik | Bölüm 9'daki liste tamam |

Her aşama sonunda ekran görüntüsüyle birlikte bakılır. `main` dalına ancak onaydan sonra geçilir.

## 9. Kalite kontrol listesi

- [ ] `npm run build` hatasız
- [ ] Chromium ile 360, 390, 768, 1280 ve 1920 px genişlikte kontrol
- [ ] TR ve EN metinlerde eksik anahtar yok
- [ ] Masaüstü yalnızca klavyeyle gezilebiliyor, `Esc` pencereyi kapatıyor
- [ ] Yazı kontrastı en az 4,5:1
- [ ] Telefon görünümü masaüstü kodunu indirmiyor
- [ ] Lighthouse mobil: performans ve erişilebilirlik en az 90
- [ ] Bütün dış bağlantılar, giriş yapılmamış bir tarayıcıda da açılıyor
- [ ] Dol-Sef ve Athletic pencere içinde gerçekten çalışıyor (Dol-Sef'te harita ve canlı veri dahil)

## 10. Açık konular

Hiçbiri 1. aşamayı engellemez; yanıt gelmezse varsayılan uygulanır.

| Konu | Varsayılan |
|---|---|
| Messenger mesajı nasıl gitsin? | Ziyaretçinin e-posta uygulaması hazır mesajla açılır; doğrudan gönderim sonra eklenebilir |
| Ziyaretçi defteri olsun mu? | İlk sürümde yok |
| Fotoğraf | Yerine çizim avatar |
| Gerçek belge dosyaları | Bilgi kartları |
