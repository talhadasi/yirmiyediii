/* ============================================================
   HİKÂYEMİZ — İÇERİK DOSYASI
   ------------------------------------------------------------
   Buradaki yazıları değiştirerek siteyi tamamen
   kişiselleştirebilirsin. Fotoğraflarını "fotograflar"
   klasörüne at ve aşağıdaki "foto" alanlarına dosya yolunu yaz.

   Örnek:
     foto: "fotograflar/bakisma.jpg",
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
      foto: "fotograflar/isim-kartlari.jpg",
      ustBaslik: "Bir anı",
      baslik: "İsimlerimizin yazıldığı kartlar",
      aciklama: "Şakasız 2 isim birbirine bu kadar mı yakışır yaaa. Ama haksız mıyımmmmm. Bu yılın da favori çifti bizizzzzz. TALHA❤️CEREN oyyyyyyyyy"
    },
    {
      foto: "fotograflar/el-ele.jpg",
      ustBaslik: "Bir anı",
      baslik: "El Ele tutuştuğumuz an",
      aciklama: "Ne ev ne yatak ne de ateşin karşısı sıcak değildi ellerin kadar. Elini her tutuşumda kendimi güvende ve rahat hissettim. İlk elini tutmaya çalıştığım hatta izin aldığım günler neydi öyle😂. Hepsi ayrı güzel hepsi mükemmeldiiii."
    },
    {
      foto: "fotograflar/bakisma.jpg",
      ustBaslik: "Bir anı",
      baslik: "Bakışma",
      aciklama: "Sana bakarken öyle kendimden geçiyordum öyle kayboluyordum ki.\nGözlerine her baktığımda unutuyordum günü, saati, nerde olduğumu ve O an ne bir şey düşünebiliyorum ne başka bir şey. Sanki nefesim kesiliyor gibi hissediyorum ve her defasında büyüleniyorum. Şarkıda da dediği gibi ben yağmuru gözlerinde sevdimmmm.."
    },
    {
      foto: "fotograflar/habersiz-cekim.jpg",
      ustBaslik: "Bir anı",
      baslik: "Habersiz çekim",
      aciklama: "Bu yeni yıla girerken de zaten bildiğin bir itirafta bulunayım.\nDAYANAMAYIP SS ALIYODUM GÖRÜNTÜLÜ KONUŞURKEN. bu da onlardan biri kjdhsfkjdnsfkjds. ama napiyiiiiiiim çok tatlı karşımdakiiiii yicemmmmmmm."
    },
    {
      // "ss ler klasörü" içindeki bütün ekran görüntüleri burada listelenir.
      foto: "",
      galeri: [
        "fotograflar/ss/ss-01.jpg",
        "fotograflar/ss/ss-02.jpg",
        "fotograflar/ss/ss-03.jpg",
        "fotograflar/ss/ss-04.jpg",
        "fotograflar/ss/ss-05.jpg",
        "fotograflar/ss/ss-06.jpg",
        "fotograflar/ss/ss-07.jpg",
        "fotograflar/ss/ss-08.jpg",
        "fotograflar/ss/ss-09.jpg",
        "fotograflar/ss/ss-10.jpg",
        "fotograflar/ss/ss-11.jpg",
        "fotograflar/ss/ss-12.jpg",
        "fotograflar/ss/ss-13.jpg",
        "fotograflar/ss/ss-14.jpg"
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
