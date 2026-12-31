# Hikâyemiz — Kullanım Kılavuzu

Bu klasör, sevgilin için hazırlanmış tek sayfalık, etkileşimli bir yeni yıl sitesi.
Tarayıcıda açılmak için hazır; kurulum, derleme ya da sunucu gerekmez.

## 1. Klasörde neler var?

```
yilbasi-sitesi/
├── index.html        → Sitenin iskeleti (mektup ve bölüm başlıkları burada)
├── style.css         → Tasarım, renkler, animasyonlar, mobil uyum
├── app.js            → Yolculuk, müzik, yıldızlar, fener, geri sayım
├── hikaye.js         → ★ Senin düzenleyeceğin içerik dosyası
├── fotograflar/      → Anı fotoğrafların (+ kullanılmayan örnek SVG'ler, "ss ler klasörü")
└── OKUBENI.md        → Bu dosya
```

## 2. Hemen aç

`index.html` dosyasına çift tıkla. Site Chrome, Edge, Firefox veya Safari'de açılır.
Yazı tipleri (Cormorant Garamond, Manrope, Great Vibes) internetten yüklenir;
internet yoksa sistemdeki yedek yazı tipleriyle açılır.

Akış:

1. **Açılış ekranı** → “Yolculuğa Başla” (Emre Altuğ – Neyleyim ile başlar).
   Sessiz izlemek isteyen olursa “Sessiz başla” seçeneği de var.
2. **Fotoğraf gösterisi** → kendiliğinden geçmez; sağdaki oka dokunarak (ya da
   alttaki noktalarla, klavyedeki ← → veya boşluk tuşuyla, telefonda kaydırarak)
   sen geçirirsin. Her bölümde fotoğrafın adıyla aynı başlık ve altındaki yazı görünür.
   Dikey fotoğraflar kırpılmaz, tamamı sığdırılır.
   **“ss ler klasörü”** bölümünde 14 ekran görüntüsünün tamamı kaydırılabilir bir
   duvarda durur; birine dokununca büyür (kapatmak için boşluğa dokun / Esc).
3. **Sana son sözüm (final)** → Talha’nın yılbaşı mesajı olduğu gibi okunur;
   havai fişekler, konfeti ve geri sayım eşliğinde “Yeni yıla geç” ile devam edilir.
4. **Ana site** → geri sayım, 8 yıldızlı sevgi haritası, mektup, dilek feneri.

> Not: Şarkı, resmî YouTube kaydı üzerinden çalar; bu yüzden internet gerekir.
> Tarayıcı sesi ilk tıklamadan sonra açar. YouTube’a ulaşılamazsa veya tarayıcı
> sesi engellerse otomatik olarak yumuşak müzik kutusu melodisi devreye girer.
> Sağ üstteki “Müzik” düğmesiyle şarkıyı kapatıp açabilirsin.

## 3. Fotoğraflarını ekle

1. Fotoğrafları `fotograflar` klasörüne kopyala.
   - Dikey (portre) fotoğraflar en iyi görünür: yaklaşık **4:5** ya da **3:4**.
   - Kısa kenar 1200 px ve üzeri olsun; dosya başına 300 KB – 900 KB idealdir.
   - JPG, PNG veya WebP kullanabilirsin.
   - Dosya adlarında Türkçe karakter ve boşluk kullanmamak sürprizleri önler:
     `fotograflar/ilk-bulusmamiz.jpg`, `fotograflar/kahve-gunu.jpg` gibi.
2. `hikaye.js` içindeki `bolumler` listesinde her bölümün `foto` alanına yolu yaz:

```js
foto: "fotograflar/ilk-bulusmamiz.jpg",
```

3. Sitede şu an `fotograflar` klasöründeki dört gerçek fotoğraf kullanılıyor:
   `isim-kartlari.jpg`, `el-ele.jpg`, `bakisma.jpg` ve `habersiz-cekim.jpg`.
   `ss` klasöründeki `ss-01.jpg` … `ss-14.jpg` dosyalarının tamamı da `bolumler`
   içindeki son bölümün `galeri` listesinde. Dosya adları GitHub Pages uyumlu olsun
   diye Türkçe karaktersiz ve boşluksuz yapıldı. Yeni bir SS eklersen dosyayı `ss`
   klasörüne at ve yolunu `galeri: [ ... ]` listesine ekle.
   `01-ilk-kivilcim.svg` … `05-bugun.svg` dosyaları kullanılmıyor.

Fotoğraf bulunamazsa site çökmez; o bölümde “Fotoğraf 01” yazan zarif bir yedek
kutu görünür. Yani önce yazıları hazırlayıp fotoğrafları sonra da ekleyebilirsin.

## 4. Yazıları ve bölümleri düzenle

`hikaye.js` dosyasını Not Defteri (Notepad) veya VS Code ile aç.

### İsimler, yıl ve müzik

```js
onunAdi: "aşkım",   // Sevgilinin adı: "Elif" gibi
seninAdin: "Talha",
yil: 2027,
muzik: "",                         // "neyleyim.mp3" yazarsan kendi dosyan çalar
muzikYoutube: "H_GEWLbQCPQ",       // Emre Altuğ – Neyleyim (resmî YouTube kaydı)
muzikBaslik: "Emre Altuğ – Neyleyim",
```

- Varsayılan olarak şarkı YouTube’daki resmî kayıttan çalar. Açılış ekranındaki
  “Yolculuğa Başla” düğmesi şarkıyı başlatır; “Sessiz başla” ise müziksiz başlatır.
- YouTube’a erişilemezse, reklam engelleyici engellerse ya da tarayıcı sesi engellerse
  otomatik olarak sitenin kendi yumuşak müzik kutusu melodisi devreye girer.
- İnternetsiz bir ortamda şarkının mutlaka çalmasını istiyorsan MP3 dosyasını
  `index.html` ile aynı klasöre koyup `muzik: "neyleyim.mp3"` yaz; bu durumda
  YouTube yerine yerel dosya çalar. (Şarkının telif hakkı sanatçıya/plak şirketine aittir.)
- `muzikYoutube` alanına başka bir resmî videonun kimliğini de yazabilirsin.
- `onunAdi` “aşkım” olursa mektup “Sevgili aşkım,” diye başlar; başka bir ad yazarsan
  “Sevgili Elif,” biçiminde uyarlanır.

### Bölümler (`bolumler`)

Her bölüm şu alanlardan oluşur:

```js
{
  foto: "fotograflar/isim-kartlari.jpg",
  ustBaslik: "Bir anı",                              // küçük üst etiket
  baslik: "İsimlerimizin yazıldığı kartlar",         // büyük başlık
  aciklama: "Seninle tanıştığım gün...",             // paragraf
  detay: "İlk buluşmamız • 14 Şubat"                 // alttaki küçük not (boş bırakılabilir)
},
```

- Bölümler otomatik geçmez; her biri butonla/okla/slaytla geçilir. `sure` alanı artık kullanılmıyor.
- Yeni bölüm eklemek için bir bloğu kopyala, virgülü unutma, sıraya koy.
  İstediğin kadar bölüm olabilir.
- Birden çok fotoğrafı tek bölümde göstermek için `foto: ""` bırakıp
  `galeri: ["fotograflar/ss ler klasörü/bir.jpg", "fotograflar/ss ler klasörü/iki.jpg"]`
  yaz (ss ler klasörü bölümü böyle çalışır).
- Bölüm silmek için `{ ... },` bloğunu tamamen kaldır.
- `baslik` ve `aciklama` içinde `<em>kelime</em>` o kelimeyi altın renkli ve italik yapar;
  `<br>` alt satıra geçirir. `\n` alt satıra geçirir (boşluklu paragraflar için).
- Metinlerde çift tırnak kullanman gerekirse `\"` şeklinde yaz ya da tek tırnak kullan.
- Açılış ekranı yazıları `giris: { ... }` bölümündedir.

### Yolculuğun finalindeki yılbaşı mesajı

Mesaj, `hikaye.js` içindeki `final.mesaj` alanında durur ve yolculuğun son
bölümünde (“Sana son sözüm”) **değiştirilmeden** gösterilir. Mektup penceresinde
bu mesaj yer almaz; mektup ayrı ve daha kısa bir metindir. Mesajı değiştirmek
istersen `final.mesaj` içindeki backtick (`` ` ``) işaretlerinin arasını düzenle;
satır sonları ve emojiler korunur. Finaldeki küçük başlık `final.ustBaslik`,
düğme yazısı `final.buton` alanındadır.

### Yıldız notları, mektup ve diğer metinler

- **8 yıldızın başlıkları ve notları:** `app.js` içinde `STAR_DATA` listesi.
- **Mektubun paragrafları:** `index.html` içinde `<!-- MEKTUP PENCERESİ -->`
  bölümündeki `<div class="letter-body">` paragrafları.
- **Dilek feneri bölümünün yazıları ve örnek cümlesi:** `index.html` içindeki
  `id="dilek"` bölümü.
- **Ana sayfa başlığı / alt yazısı:** `index.html` içindeki `id="baslangic"` bölümü.

> Yılı ileride değiştirmek istersen `hikaye.js` içindeki `yil` alanını güncelle;
> geri sayım hedefi otomatik değişir. Ayrıca `giris.ustBaslik` ve `index.html`
> içindeki “31 Aralık 2026” tarihini de elden geçirmen yeterli olur.

## 5. Siteyi internette yayınla

Sitenin canlı bir adresi olsun istiyorsan en kolay yollar:

### A) Netlify Drop (en hızlı, üyelik bile şart değil)

1. <https://app.netlify.com/drop> adresine git.
2. `yilbasi-sitesi` klasörünü olduğu gibi sürükleyip bırak.
3. Sana verilen bağlantıyı sevgilinle paylaş. (İstersen Site settings'ten adı değiştirebilirsin.)

### B) GitHub Pages

1. GitHub'da yeni bir depo (repository) oluştur; `index.html`, `style.css`, `app.js`,
   `hikaye.js` ve `fotograflar` klasörünü yükle.
2. Depo → Settings → Pages → “Deploy from a branch” → `main` / `root` seç.
3. Birkaç dakika sonra `https://kullaniciadi.github.io/depo-adi/` adresinde yayında olur.

### C) Vercel

1. <https://vercel.com> üzerinden projeyi içe aktar (veya klasörü sürükle).
2. Framework olarak “Other” seçili kalsın; yayına al.

Yayınladıktan sonra bağlantıyı WhatsApp/mesajla göndermeden önce telefonda bir kez
açıp baştan sona denemen iyi olur. Ses ve tam ekran özellikleri için HTTPS gerekir;
bu platformlar HTTPS'i otomatik sağlar.

## 6. Küçük notlar

- **Dilek feneri:** Yazılan dilek sunucuya gönderilmez, kaydedilmez; sadece o an
  sayfada fenerle birlikte gökyüzüne yükselir. Yani yazdığı dilek sende kalmaz,
  bu yüzden dileğin kalıcı olmasını istiyorsan ondan ayrıca istemen gerekebilir. :)
- **Tam ekran:** Gösteri sırasında sağ üstteki tam ekran düğmesi kullanılabilir.
- **Hareket azaltma:** Telefonunda/bilgisayarında “hareketi azalt” açıksa otomatik
  geçiş ve yoğun animasyonlar kendiliğinden sadeleşir.
- **Gizlilik:** Site tamamen tarayıcıda çalışır; fotoğraflar ve yazılar yalnızca
  senin klasöründedir. Dışarıya veri gönderen bir kod yoktur.

## 7. Sorun giderme

| Sorun | Çözüm |
| --- | --- |
| Fotoğraf görünmüyor | `foto` yolunun dosya adıyla birebir aynı olduğundan emin ol (büyük/küçük harf dâhil). Sayfayı Ctrl+F5 ile yenile. |
| Yazılar bozuk görünüyor | `hikaye.js` içinde tırnak işaretlerini ve sondaki virgülleri kontrol et. |
| Şarkı (Neyleyim) çalmıyor | İnternet bağlantını ve reklam engelleyicini kontrol et; “Müzik” düğmesine bir kez daha dokun. Engellenirse site otomatik müzik kutusu melodisine geçer. Garantili çalması için MP3’ü `muzik` alanına bağla. |
| Finaldeki mesaj görünmüyor | `hikaye.js` içindeki `final.mesaj` alanının dolu ve backtick işaretlerinin kapalı olduğundan emin ol. |
| Yazı tipi farklı görünüyor | İnternet bağlantısını kontrol et; çevrimdışıyken yedek yazı tipleri kullanılır. |
| Değişiklikler görünmüyor | Dosyayı kaydettiğinden emin ol ve sayfayı Ctrl+F5 ile yenile. |

İyi ki varsın; nice mutlu yıllara. ✦
