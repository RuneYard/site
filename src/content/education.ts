import type { Lang } from "@/lib/copy";

export type CourseModule = {
  title: string;
  subtitle?: string;
  lessons: readonly string[];
};

export type EducationCourse = {
  slug: string;
  code: string;
  glyph: string;
  image: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  status: Record<Lang, string>;
  badge: Record<Lang, string>;
  summary: Record<Lang, string>;
  opening: Record<Lang, readonly string[]>;
  questions?: Record<Lang, readonly string[]>;
  note?: Record<Lang, string>;
  scope?: Record<Lang, string>;
  modules: Record<Lang, readonly CourseModule[]>;
  closing: Record<Lang, readonly string[]>;
  facts: Record<Lang, readonly (readonly [string, string])[]>;
  phone: string;
  whatsappUrl: string;
};

export const educationHall = {
  image: "/egitim/akademi-hall.jpg",
  title: {
    tr: "RuneYard Akademi · Eğitimler",
    en: "RuneYard Academy · Trainings",
    sv: "RuneYard Akademi · Utbildningar",
  },
  subtitle: {
    tr: "Canlı sınıflar, kayıt arşivleri ve kadim disiplinlerin uygulamalı müfredatı",
    en: "Live classes, recorded archives, and the applied curriculum of ancient disciplines",
    sv: "Direktsända lektioner, inspelade arkiv och tillämpad läroplan i uråldriga discipliner",
  },
  intro: {
    tr: [
      "RuneYard Akademi’de yer alan tüm eğitimler, yüzeysel derlemeler değil; kökeni, tarihi, kozmolojisi ve ritüel uygulaması adım adım işlenen canlı ders programlarıdır. Her sınıf haftalık düzenli buluşmalarla ilerler ve her dersin video kaydı katılımcılarla paylaşılır.",
      "Mevcut dört akademi programımız aşağıda yer almaktadır. Yeni dönem sınıfları ve yeni eğitim başlıkları açıldıkça bu salona eklenir.",
    ],
    en: [
      "All trainings within RuneYard Academy are live, structured programs where origin, history, cosmology, and ritual application are worked step by step. Each class progresses through weekly live sessions on Zoom, and every lesson recording is shared with participants.",
      "Our four academy programs are open below. As new cohorts and new training disciplines open, they are added to this hall.",
    ],
    sv: [
      "Alla utbildningar i RuneYard Akademi är direktsända, strukturerade program där ursprung, historia, kosmologi och rituell tillämpning bearbetas steg för steg. Varje klass går framåt genom veckovisa möten på Zoom, och inspelningen av varje lektion delas med deltagarna.",
      "Våra fyra akademiprogram finns nedan. När nya grupper och nya utbildningar öppnar läggs de till i denna sal.",
    ],
  },
  pillars: {
    tr: [
      {
        title: "Canlı Zoom Sınıfları & Kayıt Arşivi",
        body: "Dersler haftalık canlı oturumlarla işlenir; kaçırılan veya tekrar edilmek istenen dersler için tüm kayıtlar katılımcılara iletilir.",
      },
      {
        title: "Teori, Sembol ve Uygulama Bütünlüğü",
        body: "Her müfredat önce tarihsel ve kozmolojik temeli kurar, ardından okuma, kehanet, ritüel veya trans pratiğine geçer.",
      },
      {
        title: "Yeni Eğitimler & Dönem Duyuruları",
        body: "Bu katalog yaşayan bir akademi yapısıdır; yeni açılacak uzmanlık sınıfları ve atölyeler doğrudan bu sayfada ilan edilir.",
      },
    ],
    en: [
      {
        title: "Live Zoom Classes & Recording Archive",
        body: "Lessons are held in weekly live sessions; full recordings are shared with every participant for review or missed classes.",
      },
      {
        title: "Unity of Theory, Symbol & Practice",
        body: "Every curriculum first establishes historical and cosmological foundations before moving into reading, divination, ritual, or trance practice.",
      },
      {
        title: "New Trainings & Cohort Announcements",
        body: "This catalog is a living academy structure; newly opened specialized classes and workshops are announced directly in this hall.",
      },
    ],
    sv: [
      {
        title: "Direktsända Zoom-lektioner & Arkiv",
        body: "Lektionerna hålls varje vecka i realtid; alla inspelningar delas med deltagarna för repetition eller missade tillfällen.",
      },
      {
        title: "Enhet av Teori, Symbol & Praktik",
        body: "Varje läroplan lägger först den historiska och kosmologiska grunden innan den går vidare till läsning, spådom, ritual eller trans.",
      },
      {
        title: "Nya Utbildningar & Kommande Grupper",
        body: "Denna katalog är en levande akademi; nya fördjupningskurser och seminarier meddelas direkt i denna sal.",
      },
    ],
  },
  ui: {
    tr: {
      activeHeading: "Açık Akademi Programları",
      curriculumHeading: "Müfredat ve Ders Programı",
      factsHeading: "Eğitim Künyesi ve Kayıt Bilgileri",
      questionsHeading: "Bu Yolculukta Yanıt Aradığımız Sorular",
      enrollCta: "WhatsApp ile Bilgi ve Kayıt",
      callCta: "Telefon ile Ara",
      backToEducation: "← Tüm Eğitimlere Dön",
      openCourse: "Müfredatı İncele →",
      upcomingNotice:
        "Not: Yeni eğitim başlıkları ve ileri seviye atölyeler açıldıkça bu salona eklenecektir. Güncel kayıt durumu ve yeni sınıflar için WhatsApp hattından bilgi alabilirsiniz.",
    },
    en: {
      activeHeading: "Active Academy Programs",
      curriculumHeading: "Curriculum & Lesson Plan",
      factsHeading: "Course Details & Enrollment",
      questionsHeading: "Questions Explored on This Journey",
      enrollCta: "Inquire & Enroll via WhatsApp",
      callCta: "Call by Phone",
      backToEducation: "← Back to All Trainings",
      openCourse: "View Curriculum →",
      upcomingNotice:
        "Note: New training titles and advanced workshops are added to this hall as they open. You may contact our WhatsApp line for current cohort availability.",
    },
    sv: {
      activeHeading: "Aktiva Akademiprogram",
      curriculumHeading: "Läroplan & Lektionsprogram",
      factsHeading: "Kursfakta & Anmälan",
      questionsHeading: "Frågor Vi Utforskar Under Resan",
      enrollCta: "Fråga & Anmäl via WhatsApp",
      callCta: "Ring via Telefon",
      backToEducation: "← Tillbaka till Alla Utbildningar",
      openCourse: "Se Läroplan →",
      upcomingNotice:
        "Not: Nya utbildningar och fördjupningskurser läggs till i denna sal när de öppnar. Kontakta oss gärna via WhatsApp för aktuell platsinformation.",
    },
  },
} as const;

export const educationCourses: readonly EducationCourse[] = [
  {
    slug: "el-yuz-element",
    code: "AKADEMİ I",
    glyph: "◈",
    image: "/egitim/el-yuz-element.jpg",
    phone: "0545 564 21 64",
    whatsappUrl: "https://wa.me/905455642164",
    title: {
      tr: "El, Yüz ve Element Okuma Teknikleri",
      en: "Hand, Face, and Element Reading Techniques",
      sv: "Tekniker för hand-, ansikts- och elementläsning",
    },
    subtitle: {
      tr: "İlm-i Sima, Kiromansi (El Çizgileri ve Gezegen Tepeleri) ile Kum, Su ve Ateş Kehaneti",
      en: "İlm-i Sima, Chiromancy (Palm Lines & Planetary Mounts), and Sand, Water, and Fire Divination",
      sv: "İlm-i Sima, Kiromanti (Handlinjer & Planetberg) samt Sand-, Vatten- och Eldspådom",
    },
    status: {
      tr: "Başladı · Kayıt & Kayıt Arşivi Açık",
      en: "Has Begun · Enrollment & Recordings Open",
      sv: "Har Börjat · Anmälan & Inspelningar Öppna",
    },
    badge: {
      tr: "16 Ders · 4 Modül · Zoom",
      en: "16 Lessons · 4 Modules · Zoom",
      sv: "16 Lektioner · 4 Moduler · Zoom",
    },
    summary: {
      tr: "Şakile felsefesi, dört element eliyle mizaç analizi, gezegen tepeleri, yaşam-akıl-kalp-kader çizgileri ve kum (jeomansi), su (hidromansi), ateş (piromansi) üzerinden kadim okuma sanatı.",
      en: "The philosophy of Şakile, temperament analysis through the four elemental hands, planetary mounts, life-head-heart-fate lines, and ancient divination through sand (geomancy), water (hydromancy), and fire (pyromancy).",
      sv: "Şakiles filosofi, temperamentsanalys genom de fyra elementhänderna, planetberg, livs-, huvud-, hjärt- och ödeslinjer samt uråldrig spådom genom sand (geomanti), vatten (hydromanti) och eld (pyromanti).",
    },
    opening: {
      tr: [
        "Beden, zihin ve ruh bütünlüğünü kapsayan bu akademide, İlm-i Sima'nın bilgeliğinden şamanik trans pratiklerine uzanan derin bir sırra iniyoruz.",
      ],
      en: [
        "In this academy, which holds body, mind, and spirit as one, we descend into a deep secret that runs from the wisdom of İlm-i Sima to shamanic trance practices.",
      ],
      sv: [
        "I denna akademi, som rymmer kropp, sinne och ande som en helhet, stiger vi ned i en djup hemlighet som löper från İlm-i Simas visdom till schamanistiska transpraktiker.",
      ],
    },
    modules: {
      tr: [
        {
          title: "I. Bedenin ve kaderin haritası (İlm-i Sima ve kiromansi)",
          subtitle: "Ders 01 – 12 · Morfoloji, Gezegen Dağları ve Çizgiler",
          lessons: [
            "1–2. Şakile felsefesi ve makro anatomi. Kaderin mutlak bir son değil, işlenecek bir potansiyel olduğunu kavrama. Toprak, hava, ateş ve su elleriyle mizaç analizi.",
            "3–4. Parmakların arketipsel morfolojisi ve Venüs'ün sırrı. Sivri, kare, spatula uçlarla zihin okuması. Başparmaktaki irade, mantık ve nefs dinamikleri.",
            "5–6. Mikro teşhis ve gezegen dağları. Renkler ve tırnaklardaki fiziksel ve ruhsal blokajlar. Avuç içindeki Jüpiter, Satürn ve Ay tepelerinin enerjetik sırları.",
            "7–8. Yaşam nehirleri. Hayat, akıl ve kalp çizgileri üzerinden fiziksel dirilik, düşünce kapasitesi ve duygusal bağlanma modelleri.",
            "9–10. Kader ve ilham çizgileri. Dış koşullar, kariyer kırılmaları, şifacılık ve mistik yetenek kanalları.",
            "11–12. Kaderin mühürleri. Yıldız, haç, kare gibi gizli işaretler, zamanlama hesaplamaları ve holistik danışmanlık etiği.",
          ],
        },
        {
          title: "II. Elementlerin fısıltısı ve kadim kehanet",
          subtitle: "Ders 13 – 16 · Jeomansi, Hidromansi, Piromansi ve Simya",
          lessons: [
            "13. Kumun bilgeliği (jeomansi). Topraklanma, atalarla bağ ve kum yüzeyinde rün okumaları.",
            "14. Suyun hafızası (hidromansi). Alt dünya portalını açma, ses ve galdr titreşimiyle su yüzeyinde durugörü pratiği.",
            "15. Ateşin ruhu (piromansi). Aktif dönüşüm, alevin dansı ve duman üzerinden ruhla diyalog.",
            "16. Kadim simya. Su, ateş ve toprağın ritüel masasında birleşimi. Vizyonları arketiplerle sentezleyip enerjiyi mühürleme.",
          ],
        },
      ],
      en: [
        {
          title: "I. The map of the body and of fate (İlm-i Sima and chiromancy)",
          subtitle: "Lessons 01 – 12 · Morphology, Planetary Mounts & Lines",
          lessons: [
            "1–2. The philosophy of Şakile and macro anatomy. Grasping that fate is not a fixed end, but a potential to be worked. Temperament analysis through the hands of earth, air, fire, and water.",
            "3–4. The archetypal morphology of the fingers and the secret of Venus. Reading the mind through pointed, square, and spatula tips. The dynamics of will, reason, and nafs in the thumb.",
            "5–6. Micro-diagnosis and the planetary mounts. Physical and spiritual blockages in colors and nails. The energetic secrets of the mounts of Jupiter, Saturn, and the Moon in the palm.",
            "7–8. The rivers of life. Physical vitality, capacity of thought, and patterns of emotional attachment, read through the life, head, and heart lines.",
            "9–10. The lines of fate and inspiration. Outer conditions, breaks in a career, healing, and channels of mystical ability.",
            "11–12. The seals of fate. Hidden marks such as the star, the cross, and the square, calculations of timing, and the ethics of holistic consultation.",
          ],
        },
        {
          title: "II. The whisper of the elements and ancient divination",
          subtitle: "Lessons 13 – 16 · Geomancy, Hydromancy, Pyromancy & Alchemy",
          lessons: [
            "13. The wisdom of sand (geomancy). Grounding, the bond with the ancestors, and rune readings on the surface of sand.",
            "14. The memory of water (hydromancy). Opening the lower-world portal, and the practice of clear sight on the surface of water through sound and galdr vibration.",
            "15. The spirit of fire (pyromancy). Active transformation, the dance of the flame, and dialogue with spirit through smoke.",
            "16. Ancient alchemy. Water, fire, and earth joined on the ritual table. Synthesizing visions with archetypes and sealing the energy.",
          ],
        },
      ],
      sv: [
        {
          title: "I. Kroppens och ödets karta (İlm-i Sima och kiromanti)",
          subtitle: "Lektion 01 – 12 · Morfologi, Planetberg & Linjer",
          lessons: [
            "1–2. Şakiles filosofi och makroanatomi. Att fatta att ödet inte är ett absolut slut, utan en potential att bearbeta. Temperamentsanalys genom jord-, luft-, eld- och vattenhänder.",
            "3–4. Fingrarnas arketypiska morfologi och Venus hemlighet. Att läsa sinnet genom spetsiga, fyrkantiga och spatelformade toppar. Vilja, förnuft och nafs i tummen.",
            "5–6. Mikrodiagnos och planetbergen. Fysiska och andliga blockeringar i färger och naglar. De energetiska hemligheterna i Jupiter-, Saturnus- och Månbergen i handflatan.",
            "7–8. Livets floder. Fysisk livskraft, tankeförmåga och mönster av känslomässig bindning genom livslinjen, huvudlinjen och hjärtlinjen.",
            "9–10. Ödets och inspirationens linjer. Yttre villkor, brott i en bana, helande och kanaler för mystisk förmåga.",
            "11–12. Ödets sigill. Dolda tecken som stjärna, kors och fyrkant, beräkningar av tid och etiken i holistisk rådgivning.",
          ],
        },
        {
          title: "II. Elementens viskning och uråldrig spådom",
          subtitle: "Lektion 13 – 16 · Geomanti, Hydromanti, Pyromanti & Alkemi",
          lessons: [
            "13. Sandens visdom (geomanti). Jordning, bandet till förfäderna och runläsning på sandens yta.",
            "14. Vattnets minne (hydromanti). Att öppna portalen till den nedre världen, och klarseende på vattenytan genom ljud och galdr-vibration.",
            "15. Eldens ande (pyromanti). Aktiv förvandling, lågans dans och dialog med anden genom rök.",
            "16. Uråldrig alkemi. Vatten, eld och jord förenas på ritualbordet. Att syntetisera visioner med arketyper och försegla energin.",
          ],
        },
      ],
    },
    closing: {
      tr: [
        "Kadim hafızayı uyandırmak ve kendini okumak isteyenleri bu dönüştürücü serüvene bekliyorum.",
      ],
      en: [
        "I am waiting for those who want to wake ancient memory and read themselves, on this transforming journey.",
      ],
      sv: [
        "Jag väntar dem som vill väcka det uråldriga minnet och läsa sig själva, på denna förvandlande färd.",
      ],
    },
    facts: {
      tr: [
        ["Başlangıç", "6 Ekim Salı"],
        ["Yer", "Zoom"],
        ["Saat", "20:30–22:00"],
        ["Ücret", "her modül 2750 TL, toplam 4 modül"],
        ["Kayıt", "0545 564 21 64"],
      ],
      en: [
        ["Start", "6 October, Tuesday"],
        ["Place", "Zoom"],
        ["Time", "20:30–22:00"],
        ["Fee", "2750 TL per module, four modules in all"],
        ["Enrollment", "0545 564 21 64"],
      ],
      sv: [
        ["Start", "6 oktober, tisdag"],
        ["Plats", "Zoom"],
        ["Tid", "20:30–22:00"],
        ["Avgift", "2750 TL per modul, fyra moduler sammanlagt"],
        ["Anmälan", "0545 564 21 64"],
      ],
    },
  },
  {
    slug: "rune-bilgeligi",
    code: "AKADEMİ II",
    glyph: "ᚠ",
    image: "/egitim/rune-bilgeligi.jpg",
    phone: "0545 564 21 64",
    whatsappUrl: "https://wa.me/905455642164",
    title: {
      tr: "Rune Bilgeliği Eğitimi",
      en: "Rune Wisdom Training",
      sv: "Utbildning i runvisdom",
    },
    subtitle: {
      tr: "24 Elder Futhark Rünü, Ağaç Seçimi ve Takdis, Bindrune Mühürleri ve Kehanet Yöntemleri",
      en: "The 24 Elder Futhark Runes, Wood Selection & Consecration, Bindrune Seals, and Divination Methods",
      sv: "De 24 äldre futhark-runorna, trädval och invigning, bindrunor och spådomsmetoder",
    },
    status: {
      tr: "Başladı · Kayıt & Kayıt Arşivi Açık",
      en: "Has Begun · Enrollment & Recordings Open",
      sv: "Har Börjat · Anmälan & Inspelningar Öppna",
    },
    badge: {
      tr: "20 Ders · Haftada Bir · Zoom",
      en: "20 Lessons · Weekly · Zoom",
      sv: "20 Lektioner · Varje Vecka · Zoom",
    },
    summary: {
      tr: "Kuzey şamanizmi, Kelt ve Cermen geleneğinin 24 rün kapısını; kendi rün taşlarını yapma ve takdis etmeden başlayarak bindrune bağlama, şifa ve kehanet açılımlarına kadar işleyen 20 haftalık kapsamlı yolculuk.",
      en: "A comprehensive 20-week journey through the 24 rune doors of northern shamanism and Germanic tradition—from crafting and consecrating your own rune stones to bindrunes, healing, and divination spreads.",
      sv: "En omfattande 20-veckors resa genom den nordliga schamanismens och germanska traditionens 24 runportar — från att tillverka och inviga egna runstenar till bindrunor, läkning och spådom.",
    },
    opening: {
      tr: [
        "Kuzey şamanizminin, Keltlerin, Germenlerin, Avrupa’da yaşayan kadim toplumların yüzlerce yılda oluşturdukları bu sembol dilini hem kehanet hem bindrune mantığı ile öğrenmek istiyorsanız aramıza hoşgeldiniz. Sıkı giyinin kuzeye yolculuk edeceğiz.",
        "Bir çok şeye çok şaşıracağınıza söz veriyorum.",
      ],
      en: [
        "If you want to learn this symbolic language — shaped over hundreds of years by northern shamanism, the Celts, the Germanic peoples, and the ancient societies living in Europe — both as divination and through the logic of the bindrune, you are welcome among us. Dress warmly. We are traveling north.",
        "I promise you will be surprised by a great many things.",
      ],
      sv: [
        "Om du vill lära dig detta symbolspråk — det som nordlig schamanism, kelterna, germanerna och de gamla samhällena i Europa formade under hundratals år — både som spådom och enligt bindrunans logik, är du välkommen. Klä dig varmt. Vi reser norrut.",
        "Jag lovar att du kommer att förvånas över mycket.",
      ],
    },
    questions: {
      tr: [
        "Fehu, sadece bereket midir?",
        "Hagalaz sadece felaket mi?",
        "Tiwaz neden kolunu kaybetmiştir?",
        "Thurisaz gerçekten yenilmez midir?",
        "Runları sen çizebilir, kendi taşlarını oluşturabilir misin?",
      ],
      en: [
        "Is Fehu only abundance?",
        "Is Hagalaz only disaster?",
        "Why did Tiwaz lose his arm?",
        "Is Thurisaz truly invincible?",
        "Can you draw the runes yourself, and make your own stones?",
      ],
      sv: [
        "Är Fehu bara överflöd?",
        "Är Hagalaz bara en katastrof?",
        "Varför förlorade Tiwaz sin arm?",
        "Är Thurisaz verkligen oövervinnelig?",
        "Kan du själv rita runorna och göra dina egna stenar?",
      ],
    },
    scope: {
      tr: "Eğitim içeriğinde; rune tarihi, temsil ettikleri konular, öz anlamları, mitolojisi, ritüelleri, pratik kullanım alanları, rune çemberi, rune bağlama (bindrune) ve şifa ve kehanet yöntemleri yer almaktadır.",
      en: "The course includes rune history, the subjects they stand for, their essential meanings, their mythology, their rituals, practical uses, the rune circle, rune binding (bindrune), and methods of healing and divination.",
      sv: "I utbildningen ingår runornas historia, det de står för, deras kärnbetydelser, mytologi, ritualer, praktisk användning, runcirkeln, runbindning (bindrune) samt metoder för läkning och spådom.",
    },
    modules: {
      tr: [
        {
          title: "I. Köken, Kutsal Ağaçlar ve Takdis Ritüeli",
          subtitle: "Ders 01 – 03 · Tarih, Frekanslar, Çember Açma ve Rune Yoga",
          lessons: [
            "1. Rune tarihi ve mitolojisi, rune yapımında ağaçların kullanımı",
            "2. Elementler, frekanslar ve ritüel hazırlamanın mantığı",
            "3. Çember açma, rune takdis ritüeli, rune yoga",
          ],
        },
        {
          title: "II. Yirmi Dört Elder Futhark Kapısı (Üç Aett İncelemesi)",
          subtitle: "Ders 04 – 15 · İkili Arketip Çiftleriyle 24 Rünün Derin Okuması",
          lessons: [
            "4. Fehu ve Uruz",
            "5. Thurisaz ve Ansuz",
            "6. Raidho ve Kenaz",
            "7. Gebo ve Wunjo",
            "8. Hagalaz ve Nauthiz",
            "9. Isa ve Jera",
            "10. Eihwaz ve Perthro",
            "11. Algiz ve Sowilo",
            "12. Tiwaz ve Berkano",
            "13. Ehwaz ve Mannaz",
            "14. Laguz ve Ingwaz",
            "15. Othala ve Dagaz",
          ],
        },
        {
          title: "III. Şifa, Meditasyon ve Bindrune (Rün Bağlama) Sanatı",
          subtitle: "Ders 16 – 17 · Enerjetik Denge ve Mühür Tasarımı",
          lessons: [
            "16. Rune ve sağlık, rune meditasyonu",
            "17. Rune bağlama (bindrune) pratikler",
          ],
        },
        {
          title: "IV. Kehanet Yöntemleri ve Element Çemberi Uygulaması",
          subtitle: "Ders 18 – 20 · Açılımlar, Okuma Disiplini ve Element Pratiği",
          lessons: [
            "18. Kehanet yöntemleri ve pratikler",
            "19. Kehanet yöntemi ve pratikler",
            "20. Element çemberi ve pratik",
          ],
        },
      ],
      en: [
        {
          title: "I. Origins, Sacred Trees & The Consecration Ritual",
          subtitle: "Lessons 01 – 03 · History, Frequencies, Circle Opening & Rune Yoga",
          lessons: [
            "1. Rune history and mythology, the use of trees in making runes",
            "2. Elements, frequencies, and the logic of preparing a ritual",
            "3. Opening the circle, the rune consecration ritual, rune yoga",
          ],
        },
        {
          title: "II. The Twenty-Four Elder Futhark Doors (Three Aettir Study)",
          subtitle: "Lessons 04 – 15 · Deep Reading of All 24 Runes in Archetypal Pairs",
          lessons: [
            "4. Fehu and Uruz",
            "5. Thurisaz and Ansuz",
            "6. Raidho and Kenaz",
            "7. Gebo and Wunjo",
            "8. Hagalaz and Nauthiz",
            "9. Isa and Jera",
            "10. Eihwaz and Perthro",
            "11. Algiz and Sowilo",
            "12. Tiwaz and Berkano",
            "13. Ehwaz and Mannaz",
            "14. Laguz and Ingwaz",
            "15. Othala and Dagaz",
          ],
        },
        {
          title: "III. Healing, Meditation & The Art of the Bindrune",
          subtitle: "Lessons 16 – 17 · Energetic Balance & Seal Construction",
          lessons: [
            "16. Runes and health, rune meditation",
            "17. Rune binding (bindrune), practice",
          ],
        },
        {
          title: "IV. Divination Methods & The Element Circle",
          subtitle: "Lessons 18 – 20 · Spreads, Reading Discipline & Elemental Practice",
          lessons: [
            "18. Divination methods and practice",
            "19. A divination method and practice",
            "20. The element circle and practice",
          ],
        },
      ],
      sv: [
        {
          title: "I. Ursprung, Heliga Träd & Invigningsritualen",
          subtitle: "Lektion 01 – 03 · Historia, Frekvenser, Cirkelöppning & Runyoga",
          lessons: [
            "1. Runornas historia och mytologi, användningen av träd när runor görs",
            "2. Element, frekvenser och logiken i att förbereda en ritual",
            "3. Att öppna cirkeln, ritual för att inviga runor, runyoga",
          ],
        },
        {
          title: "II. De Tjugofyra Äldre Futhark-Portarna (De Tre Ätterna)",
          subtitle: "Lektion 04 – 15 · Fördjupning i Alla 24 Runor i Arketypiska Par",
          lessons: [
            "4. Fehu och Uruz",
            "5. Thurisaz och Ansuz",
            "6. Raidho och Kenaz",
            "7. Gebo och Wunjo",
            "8. Hagalaz och Nauthiz",
            "9. Isa och Jera",
            "10. Eihwaz och Perthro",
            "11. Algiz och Sowilo",
            "12. Tiwaz och Berkano",
            "13. Ehwaz och Mannaz",
            "14. Laguz och Ingwaz",
            "15. Othala och Dagaz",
          ],
        },
        {
          title: "III. Läkning, Meditation & Bindrunans Konst",
          subtitle: "Lektion 16 – 17 · Energetisk Balans & Sigillbindning",
          lessons: [
            "16. Runor och hälsa, runmeditation",
            "17. Runbindning (bindrune), övningar",
          ],
        },
        {
          title: "IV. Spådomsmetoder & Elementcirkeln",
          subtitle: "Lektion 18 – 20 · Läggningar, Tolkningsdisciplin & Elementövning",
          lessons: [
            "18. Spådomsmetoder och övningar",
            "19. En spådomsmetod och övningar",
            "20. Elementcirkeln och övning",
          ],
        },
      ],
    },
    closing: {
      tr: [
        "İçerik en temelden orta ve orta-ileri seviyeye uygun olarak hazırlanmıştır. Hem rünlerle çalışan hem de rünleri öğrenmek isteyen herkese kapı açıktır.",
      ],
      en: [
        "The material is prepared from the very beginning through intermediate and upper-intermediate level. The door is open both to those who already work with runes and to those who want to learn them.",
      ],
      sv: [
        "Innehållet är lagt från den allra första grunden till medel och övre medelnivå. Dörren är öppen både för den som redan arbetar med runor och för den som vill lära sig dem.",
      ],
    },
    facts: {
      tr: [
        ["Ücret", "2750 TL / ay"],
        ["Başlangıç", "7 Ekim Çarşamba"],
        ["Sıklık", "Haftada bir"],
        ["Ders", "20 ders"],
        ["Saat", "20:30"],
        ["Yer", "Zoom"],
        ["Kayıt", "Kayıt düşer"],
        ["İletişim", "0545 564 21 64"],
      ],
      en: [
        ["Fee", "2750 TL / month"],
        ["Start", "7 October, Wednesday"],
        ["Rhythm", "Once a week"],
        ["Lessons", "20 lessons"],
        ["Time", "20:30"],
        ["Place", "Zoom"],
        ["Recording", "A recording is kept"],
        ["Contact", "0545 564 21 64"],
      ],
      sv: [
        ["Avgift", "2750 TL / mån"],
        ["Start", "7 oktober, onsdag"],
        ["Takt", "En gång i veckan"],
        ["Lektioner", "20 lektioner"],
        ["Tid", "20:30"],
        ["Plats", "Zoom"],
        ["Inspelning", "Spelas in"],
        ["Kontakt", "0545 564 21 64"],
      ],
    },
  },
  {
    slug: "samanizm",
    code: "AKADEMİ III",
    glyph: "☥",
    image: "/egitim/samanizm-egitimi.jpg",
    phone: "0545 564 21 64",
    whatsappUrl: "https://wa.me/905455642164",
    title: {
      tr: "Şamanizm Eğitimi",
      en: "Shamanism Training",
      sv: "Schamanismutbildning",
    },
    subtitle: {
      tr: "Şamanik Kozmoloji, Düngür ve Trans, Otacılık, Alt ve Üst Dünya Yolculukları ve Şifa Teknikleri",
      en: "Shamanic Cosmology, Düngür & Trance, Herbalism, Lower & Upper World Journeys, and Healing Techniques",
      sv: "Schamanistisk kosmologi, Düngür och trans, örtkunskap, resor till nedre och övre världen samt helandetekniker",
    },
    status: {
      tr: "Başladı · Kayıt & Kayıt Arşivi Açık",
      en: "Has Begun · Enrollment & Recordings Open",
      sv: "Har Börjat · Anmälan & Inspelningar Öppna",
    },
    badge: {
      tr: "24 Ders · Haftada Bir · Zoom",
      en: "24 Lessons · Weekly · Zoom",
      sv: "24 Lektioner · Varje Vecka · Zoom",
    },
    summary: {
      tr: "Şamanik kozmoloji, davul (düngür) ve ruh şarkısı, otacılık, tamgalar, Alt ve Üst Dünya trans yolculukları, ruh parçalarının geri getirilmesi, kurşun dökme, rüya, ağaç iyeleri ve alan tutma disiplinini kapsayan 24 derslik program.",
      en: "A 24-lesson curriculum covering shamanic cosmology, the drum (düngür) and spirit song, herbalism, tamgas, Lower and Upper World trance journeys, soul retrieval, lead pouring, dream work, tree spirits, and holding sacred space.",
      sv: "Ett 24-lektioners program som omfattar schamanistisk kosmologi, trumman (düngür) och andesång, örtkunskap, tamgor, transresor till nedre och övre världen, själsåterhämtning, blygjutning, drömarbete, trädandar och att hålla heligt rum.",
    },
    opening: {
      tr: [
        "Köklerinize dönmeye, doğanın enerjisini hissetmeye ve ruhsal yolculuğunuza başlamak ister misiniz?",
        "24 derslik kapsamlı bir Şamanizm eğitim programı ile sizleri, binlerce yıllık kadim bilgelikte buluşuyoruz.",
      ],
      en: [
        "Do you want to return to your roots, feel the energy of nature, and begin your spiritual journey?",
        "With a comprehensive shamanism training of 24 lessons, we meet you in an ancient wisdom thousands of years old.",
      ],
      sv: [
        "Vill du vända tillbaka till dina rötter, känna naturens energi och börja din andliga resa?",
        "Med en omfattande schamanismutbildning i 24 lektioner möter vi dig i en uråldrig visdom, tusentals år gammal.",
      ],
    },
    note: {
      tr: "Not: Şamanizm, Tengricilik ile aynı değildir. Eğitim içerisinde dünya genelinde şamanik felsefeye uygun müfredat bulunmaktadır.",
      en: "Note: shamanism is not the same as Tengricilik. The training holds a curriculum suited to shamanic philosophy across the world.",
      sv: "Not: schamanism är inte detsamma som Tengricilik. Utbildningen rymmer en läroplan som följer schamanistisk filosofi i världen.",
    },
    modules: {
      tr: [
        {
          title: "I. Köken, Şamanik Kozmoloji ve Düngür (Davul) Ritmi",
          subtitle: "Ders 01 – 05 · Tarihçe, Ruhlar Alemi, Doğa Algısı ve Ruh Şarkısı",
          lessons: [
            "1. Şamanizme giriş: köken ve tarihçe",
            "2. Şaman kimdir? Görevleri ve yetkileri",
            "3. Şamanik kozmoloji ve ruhlar alemi",
            "4. Doğa ve şamanik algı. Doğanın çağrısı. Elementlere bakış",
            "5. Şamanik davul (düngürler), çıngırak ve ritimler. Ruh şarkısı",
          ],
        },
        {
          title: "II. Otacılık, Tamgalar ve Üç Dünya Trans Yolculukları",
          subtitle: "Ders 06 – 12 · Bitkisel Çalışmalar, Tılsımlar, Alt ve Üst Dünya, Erk Hayvanları",
          lessons: [
            "6. Otacılık ve bitkisel çalışmalar",
            "7. Otacılık ve bitkisel çalışmalar 2",
            "8. Şamanik tamga, tılsım ve semboller",
            "9. Şamanik trans teknikleri",
            "10. Alt dünya yolculuğu, ruhsal rehberlik, ata ruhları",
            "11. Üst dünya yolculuğu, şifa ve bilgi almak, yükselmiş üstadlara ulaşmak",
            "12. Ruhsal hayvanlarla çalışmak ve rehberlik almak",
          ],
        },
        {
          title: "III. Ruh Parçaları, Şamanik Şifa ve Arınma Ocakları",
          subtitle: "Ders 13 – 18 · Ruh Geri Getirme, Blokaj Çözümü, Element Ritüelleri ve Kurşun Dökme",
          lessons: [
            "13. Ruh parçaları ve ruh parçalarının geri getirilmesi",
            "14. Şamanik şifa teknikleri, enerji blokajlarını görme ve şifa",
            "15. Şamanik şifa teknikleri, travma ve affetme",
            "16. Doğa elementleriyle çalışma, element ritüelleri",
            "17. Nazar, majikal temizlik ve kurşun dökme yöntemleri",
            "18. Topluluk için şifa yöntemleri. Afet öncesi ve afet sonrası doğa çalışmaları",
          ],
        },
        {
          title: "IV. Rüya, Ağaç İyeleri, Kutsal Alan ve Şaman Yolu",
          subtitle: "Ders 19 – 24 · Üç Rüzgar Kehaneti, Labirent, Rehberlik ve Ölüm Ötesi Anlayışı",
          lessons: [
            "19. Şaman rüyası ve rüya çalışmaları",
            "20. Üç rüzgarın ruhu ve kehanet çalışmaları",
            "21. Ağaç iyeleri ve ağaçların ruhu ile çalışma",
            "22. Kutsal alan oluşturma. Alan tutmak. Labirent çalışması",
            "23. Kendi şaman yolunu bulmak. Rehberlik etmek",
            "24. Ölüm, ölüm ötesi ve ölüm anlayışı",
          ],
        },
      ],
      en: [
        {
          title: "I. Origins, Shamanic Cosmology & The Drum (Düngür)",
          subtitle: "Lessons 01 – 05 · History, Spirit Realm, Nature Perception & Spirit Song",
          lessons: [
            "1. Introduction to shamanism: origin and history",
            "2. Who is the shaman? Duties and authority",
            "3. Shamanic cosmology and the realm of spirits",
            "4. Nature and shamanic perception. The call of nature. A look at the elements",
            "5. The shamanic drum (düngürler), rattle, and rhythms. Spirit song",
          ],
        },
        {
          title: "II. Herbalism, Tamgas & Trance Journeys Across the Worlds",
          subtitle: "Lessons 06 – 12 · Plant Work, Talismans, Lower & Upper Worlds, Spirit Animals",
          lessons: [
            "6. Herbalism and plant work",
            "7. Herbalism and plant work 2",
            "8. Shamanic tamga, talisman, and symbols",
            "9. Shamanic trance techniques",
            "10. Lower-world journey, spiritual guidance, ancestor spirits",
            "11. Upper-world journey, receiving healing and knowledge, reaching ascended masters",
            "12. Working with spirit animals and receiving guidance",
          ],
        },
        {
          title: "III. Soul Retrieval, Shamanic Healing & Cleansing Hearths",
          subtitle: "Lessons 13 – 18 · Returning Soul Parts, Trauma Work, Element Rituals & Lead Pouring",
          lessons: [
            "13. Soul parts, and bringing soul parts back",
            "14. Shamanic healing techniques, seeing energy blockages, and healing",
            "15. Shamanic healing techniques, trauma and forgiveness",
            "16. Working with the elements of nature, element rituals",
            "17. The evil eye, magical cleansing, and methods of lead pouring",
            "18. Healing methods for the community. Nature work before and after a disaster",
          ],
        },
        {
          title: "IV. Dream Work, Tree Spirits, Sacred Space & The Shamanic Path",
          subtitle: "Lessons 19 – 24 · Three Winds Divination, Labyrinth, Guidance & Beyond Death",
          lessons: [
            "19. The shamanic dream and dream work",
            "20. The spirit of the three winds, and divination work",
            "21. Tree iyes, and working with the spirit of trees",
            "22. Making a sacred space. Holding the field. Labyrinth work",
            "23. Finding your own shamanic path. Offering guidance",
            "24. Death, what lies beyond death, and the understanding of death",
          ],
        },
      ],
      sv: [
        {
          title: "I. Ursprung, Schamanistisk Kosmologi & Trumman (Düngür)",
          subtitle: "Lektion 01 – 05 · Historia, Andevärlden, Naturuppfattning & Andesång",
          lessons: [
            "1. Introduktion till schamanism: ursprung och historia",
            "2. Vem är schamanen? Uppgifter och befogenhet",
            "3. Schamanistisk kosmologi och andarnas värld",
            "4. Natur och schamanistisk varseblivning. Naturens kallelse. En blick på elementen",
            "5. Den schamanistiska trumman (düngürler), skallra och rytmer. Andesång",
          ],
        },
        {
          title: "II. Örtkunskap, Tamgor & Transresor Genom Världarna",
          subtitle: "Lektion 06 – 12 · Växtarbete, Talismaner, Nedre & Övre Världen, Kraftdjur",
          lessons: [
            "6. Örtkunskap och arbete med växter",
            "7. Örtkunskap och arbete med växter 2",
            "8. Schamanistisk tamga, talisman och symboler",
            "9. Schamanistiska transtekniker",
            "10. Resa till den nedre världen, andlig vägledning, förfädersandar",
            "11. Resa till den övre världen, ta emot helande och kunskap, nå upphöjda mästare",
            "12. Arbeta med andedjur och ta emot vägledning",
          ],
        },
        {
          title: "III. Själsåterhämtning, Schamanistiskt Helande & Rening",
          subtitle: "Lektion 13 – 18 · Själadelar, Energiblockeringar, Elementritualer & Blygjutning",
          lessons: [
            "13. Själadelar och att föra själadelar tillbaka",
            "14. Schamanistiska helandetekniker, att se energiblockeringar och helande",
            "15. Schamanistiska helandetekniker, trauma och förlåtelse",
            "16. Arbete med naturens element, elementritualer",
            "17. Onda ögat, magisk rening och metoder för blygjutning",
            "18. Helandemetoder för gemenskapen. Naturarbete före och efter en katastrof",
          ],
        },
        {
          title: "IV. Drömarbete, Trädandar, Heligt Rum & Schamanvägen",
          subtitle: "Lektion 19 – 24 · De Tre Vindarna, Labyrint, Vägledning & Bortom Döden",
          lessons: [
            "19. Den schamanistiska drömmen och drömarbete",
            "20. De tre vindarnas ande och spådomsarbete",
            "21. Trädens iye och arbete med trädens ande",
            "22. Att skapa ett heligt rum. Hålla fältet. Labyrintarbete",
            "23. Att finna sin egen schamanväg. Att vägleda",
            "24. Döden, bortom döden och förståelsen av döden",
          ],
        },
      ],
    },
    closing: {
      tr: [
        "Bu eğitim, hem bireysel dönüşüm hem de çevreniz için bir rehber olmayı hedefliyor. Teori ve pratiği birleştirerek içsel yolculuğunuzda adım adım ilerleyeceğiz.",
        "Dersler kayıt edilecek olup kayıtlar sizinle paylaşılacaktır.",
      ],
      en: [
        "This training aims to be a guide both for your own transformation and for the people around you. Joining theory and practice, we will move step by step on your inner journey.",
        "The lessons will be recorded, and the recordings will be shared with you.",
      ],
      sv: [
        "Utbildningen vill vara en vägledning både för din egen förvandling och för dem omkring dig. Vi förenar teori och praktik och går steg för steg på din inre resa.",
        "Lektionerna spelas in, och inspelningarna delas med dig.",
      ],
    },
    facts: {
      tr: [
        ["Başlangıç", "2 Ekim 2026"],
        ["Saat", "20:30–22:00"],
        ["Yer", "Zoom"],
        ["Ücret", "aylık 2750 TL"],
        ["Kayıt", "0545 564 21 64"],
      ],
      en: [
        ["Start", "2 October 2026"],
        ["Time", "20:30–22:00"],
        ["Place", "Zoom"],
        ["Fee", "2750 TL a month"],
        ["Enrollment", "0545 564 21 64"],
      ],
      sv: [
        ["Start", "2 oktober 2026"],
        ["Tid", "20:30–22:00"],
        ["Plats", "Zoom"],
        ["Avgift", "2750 TL i månaden"],
        ["Anmälan", "0545 564 21 64"],
      ],
    },
  },
  {
    slug: "okult-sanatlar-witchcraft",
    code: "AKADEMİ IV",
    glyph: "☉",
    image: "/egitim/okult-sanatlar-witchcraft.jpg",
    phone: "0545 564 21 64",
    whatsappUrl: "https://wa.me/905455642164",
    title: {
      tr: "Okült Sanatlar & Witchcraft Eğitimi",
      en: "Occult Arts & Witchcraft Training",
      sv: "Utbildning i ockulta konster & witchcraft",
    },
    subtitle: {
      tr: "2 Aylık Hermetik Hazırlık, Sıralı 4 Element (21 Günlük Döngüler), Enerji ve Kristal Sistemleri, Etnobotanik, Enokyan, Marduk’un 50 İsmi ve 72 Kutsal İsim",
      en: "2-Month Hermetic Preparation, Sequential 4 Elements (21-Day Cycles), Energy & Crystal Systems, Ethnobotany, Enochian, 50 Names of Marduk, and 72 Sacred Names",
      sv: "2 Månaders Hermetisk Förberedelse, Sekventiella 4 Element (21-Dagarscykler), Energi- & Kristallsystem, Etnobotanik, Enokiskt, Marduks 50 Namn och 72 Heliga Namn",
    },
    status: {
      tr: "Yeni Dönem · 21 Ocak 2027 Perşembe · Ön Kayıt Açık",
      en: "New Cohort · 21 January 2027 Thursday · Pre-Enrollment Open",
      sv: "Ny Grupp · 21 Januari 2027 Torsdag · Förhandsanmälan Öppen",
    },
    badge: {
      tr: "28 Ders · 7 Ay · Haftada Bir · Zoom",
      en: "28 Lessons · 7 Months · Weekly · Zoom",
      sv: "28 Lektioner · 7 Månader · Varje Vecka · Zoom",
    },
    summary: {
      tr: "İlk 2 ayda 7 Hermetik Yasa, çember disiplini, nefes/radyestezi, Hayat Ağacı ve gökyüzü zamanlamasıyla sağlam temel kuran; sonraki 4 ayda Toprak, Hava, Su ve Ateş elementlerini birbirine karıştırmadan 21 günlük sıralı uyumlanma + uygulama döngüleriyle işleyen; 7. ayda 72 Kutsal İsim ve dünya gelenekleriyle bütünlenen 28 derslik canlı akademi programı.",
      en: "A 28-lesson live academy program building a solid foundation over the first 2 months with the 7 Hermetic Laws, circle discipline, breathwork/radiesthesia, Tree of Life, and celestial timing; working sequentially through Earth, Air, Water, and Fire in dedicated 21-day attunement + practice cycles over the next 4 months; and culminating in the 7th month with the 72 Sacred Names and world traditions.",
      sv: "Ett 28-lektioners direktsänt akademiprogram som under de första 2 månaderna bygger en stabil grund med de 7 hermetiska lagarna, cirkeldisciplin, andning/pendel, Livets Träd och himmelsk tajming; därefter går sekventiellt genom Jord, Luft, Vatten och Eld i separata 21-dagarscykler under 4 månader; och avslutas den 7:e månaden med de 72 Heliga Namnen och världstraditioner.",
    },
    opening: {
      tr: [
        "Kadim gelenekler; doğayı, insanı ve gökyüzünü birbirinden kopuk parçalar olarak değil, tek bir kozmik düzenin yansımaları olarak okur. “Yukarıda ne varsa, aşağıda da o vardır” ilkesi; zihinsel disiplinden nefes frekansına, gökyüzü saatlerinden bitki ve kristallere, ses titreşiminden kadim isimlere kadar uzanan tutarlı bir yöntem bilgisidir.",
        "Bu yeni dönem programımız, 7 ay ve 28 derste her adımı netleşmiş, tekrarlardan arındırılmış ve aşamalı bir yapı sunar: İlk 2 ay tamamen hazırlık aylarıdır ve hiçbir element uyumlanması başlatılmaz. 3., 4., 5. ve 6. aylarda ise dört element kesinlikle iç içe geçmeden Toprak → Hava → Su → Ateş sırasıyla, her biri 21 günlük uyumlanma ve uygulama döngüsü olarak çalışılır; 7. ayda ise 72 Kutsal İsim ve Dünya Gelenekleri külliyatıyla eğitim bütünlenir.",
      ],
      en: [
        "Ancient traditions read nature, the human being, and the sky not as disconnected fragments, but as reflections of a single cosmic order. The principle “As above, so below” is a coherent methodology spanning mental discipline, breath frequencies, planetary hours, herbs, crystals, vocal resonance, and sacred names.",
        "This new cohort offers a clear, step-by-step 7-month, 28-lesson structure free of clutter: the first 2 months are strictly preparatory with no elemental attunements begun. In months 3 through 6, the four elements are worked sequentially without ever overlapping—Earth → Air → Water → Fire—each through a 21-day attunement and applied practice cycle; in month 7, the training culminates with the 72 Sacred Names and World Traditions.",
      ],
      sv: [
        "Uråldriga traditioner läser naturen, människan och himlen inte som skilda fragment, utan som speglingar av en enda kosmisk ordning. Principen ”Så ovan, så nedan” är en sammanhängande metodik från mental disciplin och andningsfrekvenser till planettider, örter, kristaller, röstklang och heliga namn.",
        "Denna nya omgång erbjuder en tydlig, stegvis struktur på 7 månader och 28 lektioner: de första 2 månaderna är helt förberedande utan elementinvigningar. Under månad 3–6 arbetas de fyra elementen i strikt följd utan att blandas — Jord → Luft → Vatten → Eld — varje gång med en 21-dagarscykel av toning och tillämpning; månad 7 avslutas med de 72 Heliga Namnen och världstraditioner.",
      ],
    },
    note: {
      tr: "Akış Kuralı ve Etik İlke: İlk 2 ay (Ders 01–08) yalnızca hazırlık dönemidir; element uyumlanmaları 3. ayda Toprak ile başlar, her elementin 21 günü ve uygulaması tamamlanmadan diğerine geçilmez. Program boyunca hiçbir kişinin özgür iradesine müdahale eden veya zarar odaklı yöntemler öğretilmez ve tavsiye edilmez.",
      en: "Sequence Rule & Ethical Principle: The first 2 months (Lessons 01–08) are strictly preparatory; elemental attunements begin in Month 3 with Earth, and one element never overlaps another until its 21-day cycle and application are complete. No methods that interfere with another person’s free will or intend harm are ever taught or recommended.",
      sv: "Ordningsregel & Etisk Princip: De första 2 månaderna (Lektion 01–08) är enbart förberedelse; elementtoningar börjar i månad 3 med Jord, och inget element överlappar nästa förrän dess 21-dagarscykel och praktik är slutförda. Inga metoder som ingriper i någon annans fria vilja eller avser skada lärs ut eller rekommenderas.",
    },
    questions: {
      tr: [
        "Neden ilk 2 ay boyunca hiçbir element çalışmasına başlanmaz ve hazırlık disiplini neleri değiştirir?",
        "Toprak, Hava, Su ve Ateş elementlerinin 21’er günlük sıralı uyumlanma döngüleri hayat akışında nasıl deneyimlenir?",
        "Gezegen saatleri, 12 burç transitleri, Kamea kareleri ve Behenian yıldızları pratik bir takvim olarak nasıl kullanılır?",
        "Çakra, aura, Takyon enerjisi, doğal taş frekansları ve Paracelsus etnobotaniği tek bir sistemde nasıl birleşir?",
        "Enokyan mudraları, Marduk’un 50 İsmi ve 72 Kutsal İsim geleneklerinin tarihsel kökeni ve meditatif uygulama protokolü nedir?",
      ],
      en: [
        "Why do elemental attunements wait until Month 3, and what does a 2-month preparatory foundation transform?",
        "How are the sequential 21-day Earth, Air, Water, and Fire cycles experienced in daily life?",
        "How do planetary hours, 12-sign transits, Kamea squares, and Behenian fixed stars work together as a practical calendar?",
        "How do chakras, aura hygiene, Tachyon energy, mineral frequencies, and Paracelsian ethnobotany unite into one system?",
        "What are the historical roots and meditative protocols of Enochian mudras, the 50 Names of Marduk, and the 72 Sacred Names?",
      ],
      sv: [
        "Varför börjar inga elementtoningar under de första 2 månaderna, och vad förändrar förberedelsedisciplinen?",
        "Hur upplevs de sekventiella 21-dagarscyklerna för Jord, Luft, Vatten och Eld i vardagen?",
        "Hur fungerar planettider, 12 teckentransiter, Kamea-kvadrater och Behenian-stjärnor som en praktisk kalender?",
        "Hur förenas chakran, aurarening, Tachyon-energi, kristallfrekvenser och paracelsisk etnobotanik i ett system?",
        "Vad är det historiska ursprunget och de meditativa protokollen för enokiska mudror, Marduks 50 namn och de 72 heliga namnen?",
      ],
    },
    scope: {
      tr: "Eğitim içeriğinde; 7 Hermetik Yasa ve gözlemci ilkesi, sunak ve çember mimarisi, beyin dalgaları nefesleri, radyestezi, Hayat Ağacı (10 Sefirot), gezegen saatleri ve Kamea kareleri, Behenian sabit yıldızları, sıralı 4 element 21 günlük uyumlanma ve uygulama döngüleri, çakra-aura-Takyon ve doğal taş frekansları, Paracelsus etnobotaniği, doğal tuz/tütsü/yağ/mürekkep formülleri, rüya ve astral farkındalık teknikleri, Enokyan mudraları, Marduk’un 50 İsmi (2 ders), Kabalistik 72 Kutsal İsim (2 ders) ve dünya gelenekleri sentezi yer almaktadır.",
      en: "The curriculum spans the 7 Hermetic Laws and observer principle, altar and circle architecture, brainwave breathwork, radiesthesia, the Tree of Life (10 Sephiroth), planetary hours and Kamea squares, Behenian fixed stars, sequential 21-day four-element cycles, chakra-aura-Tachyon and crystal frequencies, Paracelsian ethnobotany, natural salt/incense/oil/ink preparations, dream and astral awareness techniques, Enochian mudras, the 50 Names of Marduk (2 lessons), the Kabbalistic 72 Sacred Names (2 lessons), and world traditions.",
      sv: "Utbildningen omfattar de 7 hermetiska lagarna och observatörsprincipen, altare och cirkelarkitektur, hjärnvågsandning, pendelarbete, Livets Träd (10 Sefirot), planettider och Kamea-kvadrater, Behenian-stjärnor, sekventiella 21-dagarscykler för de fyra elementen, chakra-aura-Tachyon och kristallfrekvenser, paracelsisk etnobotanik, naturliga salt/rökelse/olja/bläck-recept, dröm- och astraltekniker, enokiska mudror, Marduks 50 namn (2 lektioner), kabbalistiska 72 heliga namn (2 lektioner) samt världstraditioner.",
    },
    modules: {
      tr: [
        {
          title: "I. HAZIRLIK I: Hermetik Temeller, Kutsal Alan ve Kozmoloji",
          subtitle: "Ders 01 – 04 · 21 Ocak – 11 Şubat 2027 · Element Uyumlanması Başlamaz",
          lessons: [
            "1. (21 Ocak) Ezoterik Bilgelik, 7 Hermetik Yasa (Kybalion), İkiz Yarık Gözlemci İlkesi ve Özgür İrade Etiği.",
            "2. (28 Ocak) Sunak (Altar) Mimarisi, Asa-Kadeh-Kesici Araçlar, Dört Yön Muhafızlarıyla Çember Açma/Mühürleme, Tehuti Sessizlik Yemini ve Temel Siyah Tuz & Kutsal Su Hazırlığı.",
            "3. (4 Şubat) Beyin Dalgaları (Gamma, Alpha, Theta, Delta) Nefesleri, Radyestezi (Sarkaç) ve Kroki Üzerinden 72 Saatlik Mekan Enerjisi Dengeleme.",
            "4. (11 Şubat) Dört Element Teorisi (Toprak, Hava, Su, Ateş, Akaşa) ve Kabalistik Hayat Ağacı (10 Sefirot, 3 Sütun ve 4 Alem Haritası).",
          ],
        },
        {
          title: "II. HAZIRLIK II: Gökyüzü Takvimi, Gezegen Kareleri ve Sabit Yıldızlar",
          subtitle: "Ders 05 – 08 · 18 Şubat – 11 Mart 2027 · Element Uyumlanması Başlamaz",
          lessons: [
            "5. (18 Şubat) Astrolojik Zamanlama I: Ay’dan Plüton’a 10 Gezegen Arketipi, Mitolojik Karşılıklar ve Gezegen Gün/Saat Cetveli.",
            "6. (25 Şubat) Astrolojik Zamanlama II: 12 Burç Frekansları, Güneş/Ay Transitleri, Ay Fazları ve Merkür Retrosu Transandantal (999 Hz) Dengeleme.",
            "7. (4 Mart) Kadim Gezegen Kareleri (Kamea) ve 7 Gezegen Mantra Döngüleri (Satürn 9 Günden Ay 81 Güne Kadar Kesintisiz Sistemler).",
            "8. (11 Mart) Behenian 15 Sabit Yıldızı, Ay’ın 28 Menzili Sistemi ve 3. Ayda Başlayacak Toprak Sürecine Ön Hazırlık.",
          ],
        },
        {
          title: "III. 1. ELEMENT DÖNGÜSÜ: TOPRAK + Enerji Anatomisi & Kristaller",
          subtitle: "Ders 09 – 12 · 18 Mart – 8 Nisan 2027 · 21 Günlük Toprak Uyumlanması",
          lessons: [
            "9. (18 Mart) TOPRAK UYUMLANMASI BAŞLANGICI (21 Gün · Kuzey Yönü & 528 Hz) · 7 Çakra Anatomisi, Mudralar, Mantralar (LAM–AUM), Üçüncü Göz Meditasyonu ve Aura Renkleri.",
            "10. (25 Mart) (Toprak Uyumlanması 8. Gün) Enerjisel Bağ (Aura Çengeli) Arındırma (Bitki, Tuz, 417 Hz) ve Temel Koruyucu Alan İnşası.",
            "11. (1 Nisan) (Toprak Uyumlanması 15. Gün) Kundalini Reiki (1–2–Master) ve Bolluk Frekansı (Money Reiki 1–2, Bereket Kutusu & Odak Objesi).",
            "12. (8 Nisan) TOPRAK ELEMENTİ UYGULAMASI (21 Gün Tamamlandı: Toprak & Kubera Yantraları, Niyet Yapılandırma) · Doğal Taşların Mineralojik/Hertz Frekans Analizi ve Takyon Antenleri.",
          ],
        },
        {
          title: "IV. 2. ELEMENT DÖNGÜSÜ: HAVA + Etnobotanik, Formüller & Ses",
          subtitle: "Ders 13 – 16 · 15 Nisan – 6 Mayıs 2027 · 21 Günlük Hava Uyumlanması",
          lessons: [
            "13. (15 Nisan) HAVA UYUMLANMASI BAŞLANGICI (21 Gün · Doğu Yönü & Merkür/Venüs Saati) · Etnobotanik, Paracelsus Bitki-Gezegen Sistemi ve Kişisel Haritada Element Dengeleme.",
            "14. (22 Nisan) (Hava Uyumlanması 8. Gün) 4 Element Tuzu ve Renkli Tuzlar, 7 Gezegen Tütsü Formülleri, Aromatik Yağlar, Ay/Güneş/Fırtına Suyu ve Geleneksel Mürekkep Yapımı.",
            "15. (29 Nisan) (Hava Uyumlanması 15. Gün) Kutsal Sembol Geometrisi (1–8 Arketipler), Theban Alfabesi ve 7 Kadim Tanrıça Arketipi (Hekate, İsis, Artemis, İnanna, Demeter, Astarte, Kali).",
            "16. (6 Mayıs) HAVA ELEMENTİ UYGULAMASI (21 Gün Tamamlandı) · Ses Titreşimi Sanatı (Anadolu Ses Çayı, Hitabet Tonlaması, KUM Nefesi ve Etik Sınırlı Tragna–Tisan Odak Mantraları).",
          ],
        },
        {
          title: "V. 3. ELEMENT DÖNGÜSÜ: SU + Folklor, Rüya & Kadim Kökenler",
          subtitle: "Ders 17 – 20 · 13 Mayıs – 3 Haziran 2027 · 21 Günlük Su Uyumlanması",
          lessons: [
            "17. (13 Mayıs) SU UYUMLANMASI BAŞLANGICI (21 Gün · Batı Yönü & Su Nefesi) · Kelt Doğa Folkloru (Tuatha Dé Danann / İyi Halk) ve Alt–Üst Dünya İçsel Yolculuk Pratikleri.",
            "18. (20 Mayıs) (Su Uyumlanması 8. Gün) 7 Rüya Hatırlama Yöntemi, 12 Lucid Rüya Tekniği, 13 Astral Farkındalık Tekniği ve 7 Gecelik Yönlü Astral Beden Disiplini.",
            "19. (27 Mayıs) (Su Uyumlanması 15. Gün) Kadim Köken Anlatıları, Yıldız Soyları, Blavatsky Yedi Kök Irk Modeli ve Yedi Mühür Meditasyonu.",
            "20. (3 Haziran) SU ELEMENTİ UYGULAMASI (21 Gün Tamamlandı) · Su Odaklı Çalışma Protokolü, Su–Mum İmge Okuma Pratiği ve Kozyrev Aynaları Zaman–Mekan Kuramı.",
          ],
        },
        {
          title: "VI. 4. ELEMENT DÖNGÜSÜ: ATEŞ + Enokyan & Marduk’un 50 İsmi",
          subtitle: "Ders 21 – 24 · 10 Haziran – 1 Temmuz 2027 · 21 Günlük Ateş Uyumlanması",
          lessons: [
            "21. (10 Haziran) ATEŞ UYUMLANMASI BAŞLANGICI (21 Gün · Güney Yönü & 832–999 Hz) · Enokyan (Melek Dili) Sistemine Giriş, Hazırlık Kuralları ve Temel Çağrı Dizilimleri.",
            "22. (17 Haziran) (Ateş Uyumlanması 8. Gün) Enokyan Mudraları (21 Melek Arketipi El Pozisyonu) ve İleri Sembolik Odaklanma Pratiği.",
            "23. (24 Haziran) (Ateş Uyumlanması 15. Gün) Mezopotamya Geleneği I: Sümer-Babil Kozmolojisi, Enuma Eliş / Necronomicon Külliyatı ve Marduk’un 50 İsmi (1–25. İsimler: Mühür ve Sesletim).",
            "24. (1 Temmuz) ATEŞ ELEMENTİ UYGULAMASI (21 Gün Tamamlandı — 4 Element Biter: İleri Ateş Çemberi & Ateş Perdesi) · Mezopotamya Geleneği II: Marduk’un 50 İsmi (26–50. İsimler) ve Güvenli Uygulama İlkeleri.",
          ],
        },
        {
          title: "VII. USTALIK: Kabalistik 72 Kutsal İsim ve Dünya Gelenekleri Külliyatı",
          subtitle: "Ders 25 – 28 · 8 Temmuz – 29 Temmuz 2027 · 4 Element Tamamlanmış Uygulama Aşaması",
          lessons: [
            "25. (8 Temmuz) Kabalistik Gelenek I: 72 Kutsal İsim (Şem HaMeforaş) Kökeni, İbranice Üçlü Harf Yapısı ve İlk 36 İsmin Frekans Haritası.",
            "26. (15 Temmuz) Kabalistik Gelenek II: 72 Kutsal İsim (37–72. İsimler), Kişisel İsim Seçimi ve Günlük Meditatif Uygulama Protokolü.",
            "27. (22 Temmuz) Dünya Gelenekleri I (Arınma, Korunma, Huzur ve Toplu Afet Meditasyonu): Eski Mısır (Anubis, İsis, Ra), İskandinav (Ægishjálmur, Svefnþorn), Kelt (Caim, Brigid), Mezopotamya (Šurpu, Şamaş), Greko-Mısır (PGM) ve Anadolu Halk Kültürü.",
            "28. (29 Temmuz) Dünya Gelenekleri II (Bolluk, İlham, Kişisel Sistem Tasarımı ve Kapanış Sentezi): Antik Yunan (Hermes, Apollon, Tyche), Vedik (Lakshmi, Kubera Yage, Dzambhala, Klevet), İskandinav (Lukkustafur) ve Rönesans (Regulus, Süleyman’ın Aynası).",
          ],
        },
      ],
      en: [
        {
          title: "I. PREPARATION I: Hermetic Foundations, Sacred Space & Cosmology",
          subtitle: "Lessons 01 – 04 · 21 Jan – 11 Feb 2027 · No Elemental Attunement Yet",
          lessons: [
            "1. (21 Jan) Esoteric Wisdom, the 7 Hermetic Laws (Kybalion), Double-Slit Observer Principle, and Free-Will Ethics.",
            "2. (28 Jan) Altar Architecture, Wand-Chalice-Blade Tools, Circle Casting with Watchtowers, Tehuti Oath of Silence, and Basic Black Salt & Sacred Water Clearing.",
            "3. (4 Feb) Brainwave Breathwork (Gamma, Alpha, Theta, Delta), Radiesthesia (Pendulum), and 72-Hour Space Energy Balancing.",
            "4. (11 Feb) Four-Element Theory (Earth, Air, Water, Fire, Akasha) and the Kabbalistic Tree of Life (10 Sephiroth, 3 Pillars, 4 Worlds).",
          ],
        },
        {
          title: "II. PREPARATION II: Celestial Calendar, Planetary Squares & Fixed Stars",
          subtitle: "Lessons 05 – 08 · 18 Feb – 11 Mar 2027 · No Elemental Attunement Yet",
          lessons: [
            "5. (18 Feb) Astrological Timing I: 10 Planetary Archetypes (Moon to Pluto), Mythic Correspondences, and Planetary Days/Hours.",
            "6. (25 Feb) Astrological Timing II: 12 Zodiac Frequencies, Sun/Moon Transits, Lunar Phases, and Mercury Retrograde Transcendental Balancing (999 Hz).",
            "7. (4 Mar) Ancient Planetary Squares (Kamea) and 7 Planetary Mantra Cycles (Saturn 9-Day to Moon 81-Day Systems).",
            "8. (11 Mar) 15 Behenian Fixed Stars, 28 Lunar Mansions, and Preparatory Checklist for the Earth Cycle.",
          ],
        },
        {
          title: "III. ELEMENT CYCLE 1: EARTH + Energy Anatomy & Crystals",
          subtitle: "Lessons 09 – 12 · 18 Mar – 8 Apr 2027 · 21-Day Earth Attunement",
          lessons: [
            "9. (18 Mar) EARTH ATTUNEMENT START (21 Days · North & 528 Hz) · 7 Chakras, Mudras, Mantras (LAM–AUM), Third Eye Meditation, and Aura Colors.",
            "10. (25 Mar) (Earth Day 8) Clearing Energetic Cords (Herbs, Salt, 417 Hz) and Foundational Protective Space Architecture.",
            "11. (1 Apr) (Earth Day 15) Kundalini Reiki (1–2–Master) and Money Reiki (1–2, Abundance Box & Focus Object).",
            "12. (8 Apr) EARTH ELEMENT PRACTICE (21 Days Complete: Earth & Kubera Yantras, Intention Structuring) · Mineral Chemistry/Hz Frequencies and Tachyon Antennas.",
          ],
        },
        {
          title: "IV. ELEMENT CYCLE 2: AIR + Ethnobotany, Formulas & Sound",
          subtitle: "Lessons 13 – 16 · 15 Apr – 6 May 2027 · 21-Day Air Attunement",
          lessons: [
            "13. (15 Apr) AIR ATTUNEMENT START (21 Days · East & Mercury/Venus Hour) · Paracelsian Ethnobotany and Personal Chart Element Balancing.",
            "14. (22 Apr) (Air Day 8) 4-Element & Colored Salts, 7 Planetary Incenses, Botanical Oils, Moon/Sun/Storm Waters, and Traditional Inks.",
            "15. (29 Apr) (Air Day 15) Sacred Symbol Geometry (1–8 Archetypes), Theban Script, and 7 Ancient Goddess Archetypes (Hecate, Isis, Artemis, Inanna, Demeter, Astarte, Kali).",
            "16. (6 May) AIR ELEMENT PRACTICE (21 Days Complete) · Art of Vocal Resonance (Traditional Voice Tea, KUM Breath, and Ethical Tragna–Tisan Focus Mantras).",
          ],
        },
        {
          title: "V. ELEMENT CYCLE 3: WATER + Folklore, Dreams & Ancient Origins",
          subtitle: "Lessons 17 – 20 · 13 May – 3 Jun 2027 · 21-Day Water Attunement",
          lessons: [
            "17. (13 May) WATER ATTUNEMENT START (21 Days · West & Water Breath) · Celtic Folklore (Tuatha Dé Danann) and Lower/Upper World Meditative Journeys.",
            "18. (20 May) (Water Day 8) 7 Dream Recall Methods, 12 Lucid Dream Techniques, 13 Astral Awareness Techniques, and 7-Night Directional Practice.",
            "19. (27 May) (Water Day 15) Ancient Origin Narratives, Star Lineages, Blavatsky’s Seven Root Races, and Seven Seals Meditation.",
            "20. (3 Jun) WATER ELEMENT PRACTICE (21 Days Complete) · Water-Element Protocol, Water & Candle Image Reading, and Kozyrev Mirror Theory.",
          ],
        },
        {
          title: "VI. ELEMENT CYCLE 4: FIRE + Enochian & 50 Names of Marduk",
          subtitle: "Lessons 21 – 24 · 10 Jun – 1 Jul 2027 · 21-Day Fire Attunement",
          lessons: [
            "21. (10 Jun) FIRE ATTUNEMENT START (21 Days · South & 832–999 Hz) · Introduction to the Enochian System, Preparation Rules, and Core Calls.",
            "22. (17 Jun) (Fire Day 8) Enochian Mudras (21 Angelic Hand Postures) and Advanced Symbolic Focus.",
            "23. (24 Jun) (Fire Day 15) Mesopotamian Tradition I: Sumero-Babylonian Cosmology, Enuma Elish / Necronomicon Corpus, and the 50 Names of Marduk (Names 1–25).",
            "24. (1 Jul) FIRE ELEMENT PRACTICE (21 Days Complete — All 4 Elements Completed: Advanced Circle of Fire & Veil of Fire) · Mesopotamian Tradition II: 50 Names of Marduk (Names 26–50) & Safety Rules.",
          ],
        },
        {
          title: "VII. MASTERY: Kabbalistic 72 Sacred Names & World Traditions Corpus",
          subtitle: "Lessons 25 – 28 · 8 Jul – 29 Jul 2027 · Post-4-Element Applied Stage",
          lessons: [
            "25. (8 Jul) Kabbalistic Tradition I: Origins of the 72 Sacred Names (Shem HaMephorash), Hebrew Triplet Structure, and Names 1–36.",
            "26. (15 Jul) Kabbalistic Tradition II: 72 Sacred Names (37–72), Personal Name Selection, and Daily Meditative Protocol.",
            "27. (22 Jul) World Traditions I (Purification, Protection, Peace & Collective Disaster Meditation): Egypt (Anubis, Isis, Ra), Nordic (Ægishjálmur, Svefnþorn), Celtic (Caim, Brigid), Mesopotamia (Šurpu, Shamash), PGM, and Anatolian Folk Heritage.",
            "28. (29 Jul) World Traditions II (Abundance, Inspiration, Personal System Design & Synthesis): Greece (Hermes, Apollo, Tyche), Vedic (Lakshmi, Kubera Yage, Dzambhala, Klevet), Nordic (Lukkustafur), and Renaissance (Regulus, Mirror of Solomon).",
          ],
        },
      ],
      sv: [
        {
          title: "I. FÖRBEREDELSE I: Hermetisk Grund, Heligt Rum & Kosmologi",
          subtitle: "Lektion 01 – 04 · 21 jan – 11 feb 2027 · Ingen Elementtoning Än",
          lessons: [
            "1. (21 jan) Esoterisk Visdom, de 7 Hermetiska Lagarna (Kybalion), Observatörsprincipen och Etik kring Fri Vilja.",
            "2. (28 jan) Altarets Arkitektur, Cirkelöppning med De Fyra Väderstreckens Väktare, Tehutis Tystnadsed samt Svart Salt & Heligt Vatten.",
            "3. (4 feb) Hjärnvågsandning (Gamma, Alpha, Theta, Delta), Pendelarbete och 72-timmars Rumsbalansering.",
            "4. (11 feb) De Fyra Elementens Teori och Kabbalans Livets Träd (10 Sefirot, 3 Pelare och 4 Världar).",
          ],
        },
        {
          title: "II. FÖRBEREDELSE II: Himmelsk Kalender, Planetkvadrater & Fixstjärnor",
          subtitle: "Lektion 05 – 08 · 18 feb – 11 mar 2027 · Ingen Elementtoning Än",
          lessons: [
            "5. (18 feb) Astrologisk Tajming I: 10 Planetarketyper (Månen till Pluto), Mytologi samt Planetdagar och Planettider.",
            "6. (25 feb) Astrologisk Tajming II: 12 Zodiakfrekvenser, Sol/Mån-transiter, Månfaser och Merkurius Retrograd (999 Hz).",
            "7. (4 mar) Uråldriga Planetkvadrater (Kamea) och 7 Mantracykler (Saturnus 9 dagar till Månen 81 dagar).",
            "8. (11 mar) 15 Behenian-fixstjärnor, 28 Månhus samt Förberedelse inför Jordelementet.",
          ],
        },
        {
          title: "III. ELEMENTCYKEL 1: JORD + Energianatomi & Kristaller",
          subtitle: "Lektion 09 – 12 · 18 mar – 8 apr 2027 · 21 Dagars Jordtoning",
          lessons: [
            "9. (18 mar) START JORDTONING (21 Dagar · Norr & 528 Hz) · 7 Chakran, Mudror, Mantran (LAM–AUM), Tredje Ögat och Aurafärger.",
            "10. (25 mar) (Jord Dag 8) Rening av Energetiska Band (Örter, Salt, 417 Hz) och Grundläggande Skyddscirkel.",
            "11. (1 apr) (Jord Dag 15) Kundalini Reiki (1–2–Master) och Överflödsfrekvens (Money Reiki 1–2).",
            "12. (8 apr) JORDELEMENTETS PRAKTIK (21 Dagar Slutförda: Jord- & Kubera-yantra) · Kristallers Mineralogi/Hz och Tachyon-antenner.",
          ],
        },
        {
          title: "IV. ELEMENTCYKEL 2: LUFT + Etnobotanik, Recept & Ljud",
          subtitle: "Lektion 13 – 16 · 15 apr – 6 maj 2027 · 21 Dagars Lufttoning",
          lessons: [
            "13. (15 apr) START LUFTTONING (21 Dagar · Öster & Merkurius/Venus-timme) · Paracelsus Etnobotanik och Elementbalans i Födelsekartan.",
            "14. (22 apr) (Luft Dag 8) 4-Elementsalt & Färgade Salter, 7 Planetrökelser, Oljor, Mån/Sol/Stormvatten och Traditionellt Bläck.",
            "15. (29 apr) (Luft Dag 15) Helig Symbolgeometri (1–8), Thebanska Alfabetet och 7 Gudinnearketyper (Hekate, Isis, Artemis, Inanna, Demeter, Astarte, Kali).",
            "16. (6 maj) LUFTELEMENTETS PRAKTIK (21 Dagar Slutförda) · Röstklang, KUM-andning och Etiska Tragna–Tisan-mantran.",
          ],
        },
        {
          title: "V. ELEMENTCYKEL 3: VATTEN + Folklore, Drömmar & Ursprung",
          subtitle: "Lektion 17 – 20 · 13 maj – 3 jun 2027 · 21 Dagars Vattentoning",
          lessons: [
            "17. (13 maj) START VATTENTONING (21 Dagar · Väster) · Keltisk Naturfolklore (Tuatha Dé Danann) samt Resor till Nedre och Övre Världen.",
            "18. (20 maj) (Vatten Dag 8) 7 Drömminnesmetoder, 12 Klardrömstekniker, 13 Astraltekniker och 7 Nätters Riktad Övning.",
            "19. (27 maj) (Vatten Dag 15) Uråldriga Ursprungsberättelser, Stjärnlinjer, Blavatskys Sju Rotraser och Sju Sigill.",
            "20. (3 jun) VATTENELEMENTETS PRAKTIK (21 Dagar Slutförda) · Vatten- & Ljusbildsläsning samt Kozyrev-speglarnas Teori.",
          ],
        },
        {
          title: "VI. ELEMENTCYKEL 4: ELD + Enokiskt & Marduks 50 Namn",
          subtitle: "Lektion 21 – 24 · 10 jun – 1 jul 2027 · 21 Dagars Eldtoning",
          lessons: [
            "21. (10 jun) START ELDTONING (21 Dagar · Söder & 832–999 Hz) · Introduktion till Enokiska Systemet, Förberedelse och Grundåkallelser.",
            "22. (17 jun) (Eld Dag 8) Enokiska Mudror (21 Handpositioner) och Fördjupad Symbolisk Fokus.",
            "23. (24 jun) (Eld Dag 15) Mesopotamisk Tradition I: Sumerisk-Babylonisk Kosmologi, Enuma Elish / Necronomicon och Marduks 50 Namn (1–25).",
            "24. (1 jul) ELDELEMENTETS PRAKTIK (21 Dagar Slutförda — Alla 4 Element Klara) · Mesopotamisk Tradition II: Marduks 50 Namn (26–50) och Eldslöjan.",
          ],
        },
        {
          title: "VII. MÄSTERSKAP: 72 Heliga Namn & Världstraditionernas Korpus",
          subtitle: "Lektion 25 – 28 · 8 jul – 29 jul 2027 · Efter Slutförda Element",
          lessons: [
            "25. (8 jul) Kabbalistisk Tradition I: De 72 Heliga Namnen (Shem HaMephorash), Hebreiska Trebokstavsstrukturer och Namn 1–36.",
            "26. (15 jul) Kabbalistisk Tradition II: 72 Heliga Namn (37–72), Personligt Namnval och Dagligt Meditationsprotokoll.",
            "27. (22 jul) Världstraditioner I (Rening, Skydd, Frid & Kollektiv Katastrofmeditation): Egypten (Anubis, Isis, Ra), Norden (Ægishjálmur, Svefnþorn), Keltiskt (Caim, Brigid), Mesopotamien (Šurpu, Shamash), PGM och Anatolisk Folktro.",
            "28. (29 jul) Världstraditioner II (Överflöd, Inspiration & Personligt System): Grekland (Hermes, Apollon, Tyche), Vediskt (Lakshmi, Kubera Yage, Dzambhala, Klevet), Norden (Lukkustafur) och Renässansen (Regulus, Salomos Spegel).",
          ],
        },
      ],
    },
    closing: {
      tr: [
        "Bu program; önce sağlam bir zihinsel ve kozmik zemin kurmak, ardından dört elementle acele etmeden sırayla derinleşmek ve kadim gelenekleri etik bir farkındalıkla yaşam pratiğine dönüştürmek isteyenler için hazırlanmıştır.",
        "Tüm dersler canlı Zoom oturumu olarak işlenir ve her oturumun video kaydı katılımcılarla paylaşılır.",
      ],
      en: [
        "This program is crafted for those who wish to lay a solid philosophical and cosmic foundation first, deepen through the four elements sequentially without haste, and bring ancient traditions into ethical daily practice.",
        "Every session is held live on Zoom, and full video recordings are shared with all participants.",
      ],
      sv: [
        "Detta program är utformat för dig som först vill lägga en stadig filosofisk och kosmisk grund, fördjupa dig sekventiellt i de fyra elementen utan brådska och föra in uråldriga traditioner i ett etiskt vardagsliv.",
        "Alla lektioner hålls live på Zoom och varje inspelning delas med deltagarna.",
      ],
    },
    facts: {
      tr: [
        ["Başlangıç", "21 Ocak 2027 Perşembe"],
        ["Süre", "7 Ay · 28 Ders"],
        ["Saat", "20:30–22:00"],
        ["Ücret", "3.450 TL / ay"],
        ["Sıklık", "Haftada bir (Perşembe)"],
        ["Yer", "Zoom"],
        ["Kayıt", "Tüm ders kayıtları paylaşılır"],
        ["İletişim", "0545 564 21 64"],
      ],
      en: [
        ["Start", "21 January 2027, Thursday"],
        ["Duration", "7 Months · 28 Lessons"],
        ["Time", "20:30–22:00"],
        ["Fee", "3.450 TL / month"],
        ["Rhythm", "Once a week (Thursday)"],
        ["Place", "Zoom"],
        ["Recording", "Full video archive shared"],
        ["Contact", "0545 564 21 64"],
      ],
      sv: [
        ["Start", "21 januari 2027, torsdag"],
        ["Omfattning", "7 månader · 28 lektioner"],
        ["Tid", "20:30–22:00"],
        ["Avgift", "3.450 TL / mån"],
        ["Takt", "En gång i veckan (torsdag)"],
        ["Plats", "Zoom"],
        ["Inspelning", "Fullt videoarkiv delas"],
        ["Kontakt", "0545 564 21 64"],
      ],
    },
  },
];

export function findEducationCourse(slug: string): EducationCourse | undefined {
  return educationCourses.find((c) => c.slug === slug);
}
