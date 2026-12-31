/* ============================================================
   HİKÂYEMİZ — İÇERİK DOSYASI
   ------------------------------------------------------------
   Buradaki yazıları değiştirerek siteyi tamamen
   kişiselleştirebilirsin. Fotoğraflarını "fotograflar"
   klasörüne at ve aşağıdaki "foto" alanlarına dosya yolunu yaz.

   Örnek:
     foto: "fotograflar/Bakışma.jpg",
     ustBaslik: "Bir anı",
     baslik: "Bakışma",
     aciklama: "Sana bakarken...",
     detay: "Bir kare, bir anı"

   İpucu: Başlık ve açıklamalarda <em>kelime</em> yazarsan
   o kelime altın renkli ve italik görünür. <br> alt satıra geçirir.
   Tırnak işaretlerini ve virgülleri silmemeye dikkat et. :)
   ============================================================ */

const HIKAYE = {

  // İsimler
  onunAdi: "aşkım",          // İstersen sevgilinin adını yaz: "Elif"
  seninAdin: "Talha",
  yil: 2027,                 // Yeni yıl

  // ——— MÜZİK ———
  // Şarkı: Emre Altuğ – Neyleyim (resmî YouTube kaydı üzerinden çalar).
  // Kendi MP3 dosyanı kullanmak istersen dosyayı bu klasöre koyup
  // muzik: "neyleyim.mp3" yaz; bu durumda YouTube yerine o dosya çalar.
  // İnternet / YouTube engellenirse otomatik olarak müzik kutusu devreye girer.
  muzik: "",
  muzikYoutube: "H_GEWLbQCPQ",
  muzikBaslik: "Emre Altuğ – Neyleyim",

  // ——— AÇILIŞ EKRANI ———
  giris: {
    ustBaslik: "31 Aralık 2026 • Sana özel",
    baslik: "Seninle<br><em>bir yıl daha.</em>",
    aciklama: "Bu, seninle yaşadığımız anlardan küçük bir yolculuk. Birkaç fotoğraf, birkaç cümle ve yeni yıla dair kocaman bir dilek... Hazırsan başlayalım.",
    buton: "Yolculuğa Başla",
    sessizButon: "Sessiz başla"
  },

  // ——— FOTOĞRAF BÖLÜMLERİ ———
  // Her bölüm butonla (ok, nokta, klavye veya kaydırma) geçilir; otomatik geçmez.
  // Fotoğrafın adı ile başlığı aynı tutuldu ki hangi yazının hangi fotoğrafa
  // ait olduğu karışmasın.
  // "galeri": birden fazla fotoğrafı tek bölümde, kaydırılabilir bir duvar
  // hâlinde gösterir; birine dokununca büyür.
  bolumler: [
    {
      foto: "fotograflar/İsimlerimizin yazıldığı kartlar.jpg",
      ustBaslik: "Bir anı",
      baslik: "İsimlerimizin yazıldığı kartlar",
      aciklama: "Şakasız 2 isim birbirine bu kadar mı yakışır yaaa. Ama haksız mıyımmmmm. Bu yılın da favori çifti bizizzzzz. TALHA❤️CEREN oyyyyyyyyy"
    },
    {
      foto: "fotograflar/El Ele tutuştuğumuz an.jpg",
      ustBaslik: "Bir anı",
      baslik: "El Ele tutuştuğumuz an",
      aciklama: "Ne ev ne yatak ne de ateşin karşısı sıcak değildi ellerin kadar. Elini her tutuşumda kendimi güvende ve rahat hissettim. İlk elini tutmaya çalıştığım hatta izin aldığım günler neydi öyle😂. Hepsi ayrı güzel hepsi mükemmeldiiii."
    },
    {
      foto: "fotograflar/Bakışma.jpg",
      ustBaslik: "Bir anı",
      baslik: "Bakışma",
      aciklama: "Sana bakarken öyle kendimden geçiyordum öyle kayboluyordum ki.\nGözlerine her baktığımda unutuyordum günü, saati, nerde olduğumu ve O an ne bir şey düşünebiliyorum ne başka bir şey. Sanki nefesim kesiliyor gibi hissediyorum ve her defasında büyüleniyorum. Şarkıda da dediği gibi ben yağmuru gözlerinde sevdimmmm.."
    },
    {
      foto: "fotograflar/Habersiz çekim.jpg",
      ustBaslik: "Bir anı",
      baslik: "Habersiz çekim",
      aciklama: "Bu yeni yıla girerken de zaten bildiğin bir itirafta bulunayım.\nDAYANAMAYIP SS ALIYODUM GÖRÜNTÜLÜ KONUŞURKEN. bu da onlardan biri kjdhsfkjdnsfkjds. ama napiyiiiiiiim çok tatlı karşımdakiiiii yicemmmmmmm."
    },
    {
      // "ss ler klasörü" içindeki bütün ekran görüntüleri burada listelenir.
      foto: "",
      galeri: [
        "fotograflar/ss ler klasörü/Screenshot_2025-12-25-22-43-46-03_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2025-12-27-22-33-00-58_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-15-03-52-00-73_6012fa4d4ddec268fc5c7112cbb265e7.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-16-01-32-31-99_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-17-01-20-18-96_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-17-01-25-42-40_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-17-01-59-48-39_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-18-15-17-18-35_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-23-01-46-40-81_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-29-01-35-07-80_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-01-30-16-44-22-30_6f8f7a6a69f2aa2976412416ecb84f7a.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-02-05-01-52-42-45_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-02-09-01-01-04-26_1c337646f29875672b5a61192b9010f9.jpg",
        "fotograflar/ss ler klasörü/Screenshot_2026-02-09-01-06-33-15_1c337646f29875672b5a61192b9010f9.jpg"
      ],
      ustBaslik: "SS arşivi",
      baslik: "ss ler klasörü",
      aciklama: "Bu ve bunlar gibi daha benim için büyük anlamları olan bir sürü SS varrrr. bu ss'lerdeki mesajları okurken ayrı, ss alırken ayrı, ss'leri tekrar okurken ayrı duygulanıyorummmmmm. ve allah bilir bu yıl kaç kere okumuşumdur",
      detay: "Bir SS'e dokun, büyüt"
    }
  ],

  // ——— GÖSTERİNİN SONU (YOLCULUĞUN FİNALİ) ———
  // "mesaj" alanındaki yazı, yolculuğun sonunda olduğu gibi okunur.
  final: {
    ustBaslik: "Sana son sözüm",
    mesaj: `Zaman su gibi akıp geçti. Sanki daha dün tanışmışız da daha dün ilk defa gözlerinin içine bakıp kaybolmuş gibiyim. Yeni yılımı en anlamlı yapan şey seninle girmiş olmam. 2027 başlayabileceği en iyi şekilde başladı (seninleeeeee…)

Güzel gözlümmmm, bitanemmmm, saçlarına kurban olduğummmmm. Bu yeni yıl ikimiz içindeee mutlu, huzurlu, sağlıklı ve en önemlisiiii birlikteeee bir sürü vakiy geçirdiğimiz anılar biriktirdiğimiz harika bir yıl olsunnnnnn. Seniiii çokkkkkkk ama çooookkk seviyorummmmmmmm. İyiki varsın iyiki benimlesinnnnnnnnnn. Yeni yılımızzz kutlu ve mutlu olsunnnnn hayatımın anlamıııııı💕😘`,
    buton: "Yeni yıla geç"
  }
};
