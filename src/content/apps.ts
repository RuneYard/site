import type { Lang } from "@/lib/copy";

export type AppChapter = {
  heading: string;
  body: string;
};

export type ShelfApp = {
  slug: string;
  glyph: string;
  image: string;
  name: string;
  badge: Record<Lang, string>;
  statusLabel: Record<Lang, string>;
  line: Record<Lang, string>;
  features: Record<Lang, readonly string[]>;
  chapters: Record<Lang, readonly AppChapter[]>;
  closing: Record<Lang, string>;
  googlePlay: string;
  appStore: string;
};

export const appsHall = {
  title: {
    tr: "Uygulamalar · RuneYard Dijital Ocak",
    en: "Applications · RuneYard Digital Hearth",
    sv: "Appar · RuneYard Digital Härd",
  },
  subtitle: {
    tr: "Kadim sembol sistemlerini, gökyüzü zamanlamasını, rüya hafızasını, botaniği ve mitolojiyi cebinize taşıyan 6 mobil uygulama",
    en: "Six mobile apps carrying ancient symbol systems, celestial timing, dream memory, botany, and mythology into daily practice",
    sv: "Sex mobilappar som bär uråldriga symbolsystem, himmelsk tidmätning, drömminne, botanik och mytologi in i daglig praktik",
  },
  intro: {
    tr: [
      "RuneYard dijital araçları; rün ilmini, ay ve gezegen saatleri hesabını, Jungiyen rüya analizini, geleneksel botaniği, kelime oyunlarını ve kuzey atmosferli hikâye deneyimini cebinizde taşıyabileceğiniz şekilde tasarlandı.",
      "Her uygulamanın kartından doğrudan Google Play ve App Store mağaza bağlantılarına ulaşabilir veya uygulama odasına girerek modülleri ayrıntılı inceleyebilirsiniz.",
    ],
    en: [
      "The RuneYard mobile ecosystem brings runic lore, lunar and planetary hour calculations, Jungian dream analysis, traditional botany, mythology-based vocabulary play, and northern atmospheric storytelling right to your pocket.",
      "Use the Google Play and App Store links on each card directly, or step into each application's room to explore its features in detail.",
    ],
    sv: [
      "RuneYards mobila ekosystem samlar runlära, mån- och planettimmar, jungiansk drömanalys, traditionell botanik, ordäventyr och nordiskt berättande i din ficka.",
      "Gå direkt till Google Play eller App Store från varje kort, eller öppna appens rum för att läsa mer om funktionerna.",
    ],
  },
  ui: {
    tr: {
      featuresLabel: "Temel Özellikler ve Modüller",
      openDetails: "Uygulama Odasını Aç →",
      backToApps: "← Tüm Uygulamalara Dön",
      downloadHeading: "Resmi Mağaza Bağlantıları",
    },
    en: {
      featuresLabel: "Core Features & Modules",
      openDetails: "Open App Room →",
      backToApps: "← Back to All Apps",
      downloadHeading: "Official Store Links",
    },
    sv: {
      featuresLabel: "Kärnfunktioner & Moduler",
      openDetails: "Öppna Apprummet →",
      backToApps: "← Tillbaka till Alla Appar",
      downloadHeading: "Officiella Butikslänkar",
    },
  },
} as const;

export const apps: ShelfApp[] = [
  {
    slug: "rune-yard",
    glyph: "ᚠ",
    image: "/apps/runeyard.jpg",
    name: "Rune Yard",
    badge: {
      tr: "Elder Futhark · Tarot · Bindrune",
      en: "Elder Futhark · Tarot · Bindrune",
      sv: "Äldre Futhark · Tarot · Bindrune",
    },
    statusLabel: {
      tr: "Yayında · iOS & Android",
      en: "Live · iOS & Android",
      sv: "Tillgänglig · iOS & Android",
    },
    line: {
      tr: "24 Elder Futhark rünü, Tarot açılımları, doğum ve ruh rünü, sesli Galdr ritüelleri ve uygulamaya özel altın Bindrune stüdyosu.",
      en: "24 Elder Futhark runes, Tarot spreads, birth and soul rune guidance, vocal Galdr rituals, and the exclusive golden Bindrune studio.",
      sv: "24 Elder Futhark-runor, Tarot-läggningar, födelse- och själsruneguide, muntliga Galdr-ritualer och den gyllene Bindruneverkstaden.",
    },
    features: {
      tr: [
        "24 Elder Futhark rününün düz ve gölge okumaları, mitolojik kökleri ve element bağları",
        "Doğum tarihine göre Doğum Rünü, Ruh Rünü ve kişilik Tarot analizi",
        "Tek Taş, Üç Norn, Beş Element, Yggdrasil ve Dokuz Dünya dahil 5 kadim açılım",
        "Sesli Galdr frekans ritüelleri ve yalnızca uygulamaya özel altın Bindrune (rün bağlama) stüdyosu",
      ],
      en: [
        "Upright and shadow readings, mythological roots, and elemental correspondences for all 24 Elder Futhark runes",
        "Birth Rune, Soul Rune, and personality Tarot analysis based on your natal date",
        "5 ancient spreads including Single Stave, Three Norns, Five Elements, Yggdrasil, and Nine Worlds",
        "Vocal Galdr frequency rituals and the app-exclusive golden Bindrune seal studio",
      ],
      sv: [
        "Raka och skuggade tolkningar, mytologiska rötter och elementband för alla 24 Elder Futhark-runor",
        "Beräkning av Födelseruna, Själsruna och personlig Tarot-analys",
        "5 forntida läggningar inklusive Enkelstav, De Tre Nornorna, Fem Element, Yggdrasil och De Nio Världarna",
        "Muntliga Galdr-frekvensritualer och den appexklusiva gyllene Bindruneverkstaden",
      ],
    },
    chapters: {
      tr: [
        {
          heading: "Yirmi Dört Kapı, Doğum Rünü ve Beş Kadim Açılım",
          body: "Rune Yard, Elder Futhark’ın 24 rününü üç Aett dizilimi, mitolojik arka planı ve düz/gölge akışlarıyla eksiksiz bir kütüphane olarak sunar. Güneşin yıl çarkındaki derecesine göre Doğum Rününüzü hesaplayabilir; Tek Rün, Üç Norn ve Dokuz Dünya açılımlarıyla derin okumalar yapabilirsiniz.",
        },
        {
          heading: "Sesli Galdr Ritüelleri ve Uygulamaya Özel Bindrune Atölyesi",
          body: "Kuzey geleneğinde rün yalnızca çizilen bir şekil (Stöðul) değil, aynı zamanda seslendirilen bir titreşimdir (Galdr). Uygulama içindeki sesli Galdr modülüyle her rünün ses frekansını dinleyebilir; yalnızca mobil uygulamada bulunan Bindrune stüdyosunda niyetinize özel altın mühürler oluşturup duvar kâğıdı olarak kaydedebilirsiniz.",
        },
      ],
      en: [
        {
          heading: "Twenty-Four Doors, Birth Rune & Five Ancient Spreads",
          body: "Rune Yard presents the 24 staves of the Elder Futhark structured by the Three Aettir, mythological lore, and upright/shadow dynamics. Calculate your personal Birth Rune by solar degree and cast readings across five traditional spreads.",
        },
        {
          heading: "Vocal Galdr Rituals & App-Exclusive Bindrune Studio",
          body: "In Northern tradition, a rune is both a carved stave (Stöðul) and a chanted vibration (Galdr). Attune to each rune's phonetic resonance during breathwork and fuse multiple runes into custom golden seals exclusively inside the mobile app.",
        },
      ],
      sv: [
        {
          heading: "Tjugofyra Portar, Födelseruna & Fem Forntida Läggningar",
          body: "Rune Yard presenterar den äldre futharkens 24 stavar strukturerat efter de tre ätterna samt raka och skuggade flöden. Beräkna din personliga Födelseruna och gör traditionella läggningar.",
        },
        {
          heading: "Muntliga Galdr-Ritualer & Gyllene Bindruneverkstad",
          body: "I nordisk tradition är en runa både en ristad stav och en sjungen vibration. Lyssna till varje runas resonans och skapa personliga gyllene sigill direkt i mobilappen.",
        },
      ],
    },
    closing: {
      tr: "Taşa kazınan işaret, sesle uyandırıldığında yol gösterir.",
      en: "The mark incised in stone guides the way when awakened by voice.",
      sv: "Tecknet ristat i sten visar vägen när det väcks av rösten.",
    },
    googlePlay: "https://play.google.com/store/apps/details?id=build.runeyard",
    appStore: "https://apps.apple.com/app/rune-yard-runes-tarot/id6818285230",
  },
  {
    slug: "moon-yard",
    glyph: "☽",
    image: "/apps/moonyard.jpg",
    name: "Moon Yard",
    badge: {
      tr: "Ay Evreleri · Boşlukta Saatler · 24 Gezegen Saati",
      en: "Lunar Phases · Void-of-Course · 24 Planetary Hours",
      sv: "Månfaser · Tomgångstimmar · 24 Planettimmar",
    },
    statusLabel: {
      tr: "Yayında · Android",
      en: "Live · Android",
      sv: "Tillgänglig · Android",
    },
    line: {
      tr: "Konuma göre canlı ay takvimi: günlük ay evresi, ayın bulunduğu burç, boşlukta saatler ve 24 Keldani gezegen saati.",
      en: "Location-based live moon calendar: daily lunar phase, Moon’s zodiac sign, void-of-course hours, and 24 Chaldean planetary hours.",
      sv: "Platsbaserad månkalender: daglig månfas, månens stjärntecken, tomgångstimmar och 24 kaldeiska planettimmar.",
    },
    features: {
      tr: [
        "Bulunduğunuz konuma göre gerçek Gündoğumu ve Günbatımı üzerinden hesaplanan 24 Keldani Gezegen Saati",
        "Anlık Ay evresi, aydınlanma yüzdesi ve Ay’ın içinden geçtiği zodyak burcu takibi",
        "Ay Boşlukta (Void of Course) başlangıç ve bitiş saatleri ile seçim astrolojisi notları",
        "Gün ve saat yöneticisi gezegene göre ritüel, niyet ve çalışma zamanlaması",
      ],
      en: [
        "24 Chaldean Planetary Hours calculated from true local sunrise and sunset at your exact coordinates",
        "Real-time lunar phase, illumination percentage, and the Moon's current zodiacal sign",
        "Exact Void-of-Course Moon start and end windows with electional astrology notes",
        "Ritual, study, and action timing aligned with the planetary ruler of the day and hour",
      ],
      sv: [
        "24 kaldeiska planettimmar beräknade utifrån faktisk soluppgång och solnedgång på din plats",
        "Aktuell månfas, belysningsgrad och månens nuvarande zodiaktecken",
        "Exakta start- och sluttider för månen i tomgång (Void of Course)",
        "Tidsval för ritual, studier och handling i samklang med dagens och timmens planetstyrare",
      ],
    },
    chapters: {
      tr: [
        {
          heading: "Keldani Sırası ve Gerçek Eşit Olmayan Gezegen Saatleri",
          body: "Klasik astrolojide bir gezegen saati 60 dakikalık sabit bir dilim değil; bulunduğunuz şehrin o günkü Gündoğumu ile Günbatımı arasındaki sürenin 12’ye, gecenin ise ayrıca 12’ye bölünmesiyle elde edilen canlı astronomik ölçüdür. Moon Yard bu saatleri saniyesi saniyesine hesaplar.",
        },
        {
          heading: "Ay’ın Burç Yolculuğu ve Boşlukta (Void of Course) Pencereleri",
          body: "Ay bir burçtan ayrılmadan önce son temel açısını yaptığında bir sonraki burca geçene kadar ‘Boşlukta’ kabul edilir. Moon Yard bu geçiş pencerelerini önceden görünür kılarak yeni başlangıçlarla içsel dinlenme saatlerini ayırmanıza yardımcı olur.",
        },
      ],
      en: [
        {
          heading: "The Chaldean Order & True Unequal Planetary Hours",
          body: "In classical astrology, a planetary hour divides the daylight span between local sunrise and sunset into 12 equal parts, and the night into 12 parts. Moon Yard computes Saturn, Jupiter, Mars, Sun, Venus, Mercury, and Moon hours for your exact coordinates.",
        },
        {
          heading: "Lunar Ingresses & Void-of-Course Windows",
          body: "Between its final major aspect in one sign and its ingress into the next, the Moon is Void of Course. Moon Yard tracks every lunar ingress and void window with precision.",
        },
      ],
      sv: [
        {
          heading: "Den Kaldeiska Ordningen & Äkta Planettimmar",
          body: "I klassisk astrologi delas dagens längd mellan soluppgång och solnedgång i 12 delar och natten i 12 delar. Moon Yard beräknar planettimmarna för din exakta plats.",
        },
        {
          heading: "Månens Teckenbyten & Tomgångstimmar (Void of Course)",
          body: "Moon Yard visar när månen befinner sig i tomgång så att du kan välja rätt tid för handling respektive vila.",
        },
      ],
    },
    closing: {
      tr: "Her tohum kendi mevsiminde, her niyet kendi gezegen saatinde kök salar.",
      en: "Every seed takes root in its season, every intention in its planetary hour.",
      sv: "Varje frö slår rot i sin årstid, varje avsikt i sin planettimme.",
    },
    googlePlay: "https://play.google.com/store/apps/details?id=build.moonyard.moon_yard",
    appStore: "",
  },
  {
    slug: "dream-yard",
    glyph: "◈",
    image: "/apps/dreamyard.jpg",
    name: "Dream Yard",
    badge: {
      tr: "Jungiyen Rüya Analizi · Günlük · Görsel Sembol",
      en: "Jungian Dream Analysis · Journal · Symbol AI",
      sv: "Jungiansk Drömanalys · Dagbok · Symbol-AI",
    },
    statusLabel: {
      tr: "Yayında · iOS & Android",
      en: "Live · iOS & Android",
      sv: "Tillgänglig · iOS & Android",
    },
    line: {
      tr: "Carl Jung derinlik psikolojisi, arketipsel rüya analizi, çizilen rüya eskizlerini okuyan görsel yorum ve kişisel rüya günlüğü.",
      en: "Archetypal dream journal integrating Carl Jung's depth psychology, AI interpretation, and visual sketch symbol recognition.",
      sv: "Arketypisk drömdagbok som förenar Carl Jungs djuppsykologi, AI-tolkning och visuell skissigenkänning.",
    },
    features: {
      tr: [
        "Carl Jung derinlik psikolojisi ve evrensel arketipler ışığında rüya analizi",
        "Çizdiğiniz rüya eskizlerini çözümleyebilen çok modlu görsel sembol tanıma",
        "Ay evresi ve tarihle otomatik eşleşen kişisel rüya günlüğü ve tekrar eden motif takibi",
        "Bilinçli rüya (Lucid Dream) farkındalık egzersizleri ve uyku öncesi niyet protokolleri",
      ],
      en: [
        "Dream analysis grounded in Carl Jung's depth psychology and universal archetypes",
        "Multimodal visual symbol recognition for user-drawn dream sketches",
        "Personal dream journal tagged with lunar phases and recurring motif tracking",
        "Lucid dreaming awareness practices and pre-sleep dream incubation protocols",
      ],
      sv: [
        "Drömanalys förankrad i Carl Jungs djuppsykologi och universella arketyper",
        "Visuell symboligenkänning för handritade drömskisser",
        "Personlig drömdagbok kopplad till månfas och återkommande symbolmönster",
        "Övningar för klardrömmande och dröminkubation inför sömnen",
      ],
    },
    chapters: {
      tr: [
        {
          heading: "Derinlik Psikolojisi ve Arketipsel Rüya Günlüğü",
          body: "Dream Yard, rüyalarınızı yalnızca rastgele sembollerle eşleştirmek yerine Carl Jung’un gölge, anima/animus ve bireyleşme kavramlarıyla okuyarak bilinçaltınızın tekrar eden dilini zaman çizelgesinde görünür kılar.",
        },
        {
          heading: "Çizimle Sembol Analizi ve Eşik Pratikleri",
          body: "Kelimelerle anlatmakta zorlandığınız bir rüya imgesini çizerek sisteme sunabilir, sembolik yansımalarını ve uyku öncesi rüya inkübasyonu adımlarını doğrudan telefonunuzda tutabilirsiniz.",
        },
      ],
      en: [
        {
          heading: "Depth Psychology & The Archetypal Dream Journal",
          body: "Rather than generic symbol lookups, Dream Yard reads your dreams through Jungian concepts of shadow, archetype, and individuation while tracking recurring motifs across lunar cycles.",
        },
        {
          heading: "Sketch Symbol Recognition & Incubation Practices",
          body: "Sketch any vivid dream image that resists words and explore its symbolic resonance alongside guided pre-sleep incubation practices.",
        },
      ],
      sv: [
        {
          heading: "Djuppsykologi & Arketypisk Drömdagbok",
          body: "Dream Yard tolkar dina drömmar genom jungianska arketyper och följer återkommande motiv över månens cykler.",
        },
        {
          heading: "Skissigenkänning & Dröminkubation",
          body: "Rita en svårfångad drömbild och utforska dess symboliska genklang tillsammans med guidade förberedelser inför sömnen.",
        },
      ],
    },
    closing: {
      tr: "Gündüz gözün görmediğini, gece rüya fısıldar.",
      en: "What the waking eye overlooks, the night dream whispers.",
      sv: "Det som dagens öga förbigår, viskar nattens dröm.",
    },
    googlePlay: "https://play.google.com/store/apps/details?id=com.mehmetyard.dream_yard",
    appStore: "https://apps.apple.com/app/dream-yard-dream-meaning/id6826398085",
  },
  {
    slug: "witch-yard",
    glyph: "⚝",
    image: "/portrait/still-apothecary-cauldron.jpg",
    name: "Witch Yard",
    badge: {
      tr: "Okült Botanik · Kristal Güvenliği · Sabbat & Davul",
      en: "Occult Botany · Crystal Safety · Sabbat & Drum",
      sv: "Ockult Botanik · Kristallsäkerhet · Sabbat & Trumma",
    },
    statusLabel: {
      tr: "Yayında · Android",
      en: "Live · Android",
      sv: "Tillgänglig · Android",
    },
    line: {
      tr: "Geleneksel ocak bilgisi, şifalı bitkiler herbaryumu, taş ve kristal güvenlik matrisi, yıl çarkı sabbat takvimi ve şamanik davul ritimleri.",
      en: "Traditional hearth lore, botanical herbarium, crystal safety matrix, wheel of the year sabbat calendar, and shamanic drum rhythms.",
      sv: "Traditionell härdkunskap, botaniskt herbarium, kristallsäkerhet, årshjulets sabbatter och schamanistiska trumrytmer.",
    },
    features: {
      tr: [
        "Geleneksel bitkiler, reçineler ve mevsimlik kullanım rehberi içeren geniş herbaryum",
        "Su, güneş ve toksisite hassasiyetlerini gösteren şeffaf taş/kristal güvenlik matrisi",
        "8 Sabbat / Yılın Çarkı takvimi ve uygulamalı ritüel programları",
        "Odak ve tefekkür çalışmaları için dahili şamanik çerçeve davulu ritim stüdyosu",
      ],
      en: [
        "Expansive herbarium covering traditional plants, resins, and seasonal practices",
        "Transparent crystal safety matrix covering water, sunlight, and toxicity cautions",
        "8-spoke Wheel of the Year sabbat calendar and structured ritual programs",
        "Built-in shamanic frame-drum rhythm studio for focus and meditative practice",
      ],
      sv: [
        "Omfattande herbarium över traditionella växter, hartser och säsongsarbete",
        "Tydlig kristallsäkerhetsmatris för vatten, solljus och toxicitet",
        "Årshjulets åtta sabbatter och strukturerade ritualprogram",
        "Inbyggd schamanistisk trumstudio för fokus och meditation",
      ],
    },
    chapters: {
      tr: [
        {
          heading: "Okült Botanik, Reçineler ve Kristal Güvenliği",
          body: "Witch Yard, bitkisel ve mineral çalışmaları romantik ezberlerle değil, gerçek güvenlik sınırlarıyla ele alır. Hangi taşın suya veya güneşe konmaması gerektiğini, hangi bitkinin yalnızca harici/tütsü kullanımına uygun olduğunu tek bakışta görebilirsiniz.",
        },
        {
          heading: "Yılın Çarkı Programları ve Şamanik Davul Stüdyosu",
          body: "Samhain’den Yule ve Yaz Dönümüne kadar sekiz eşiği takip eden mevsimlik takvim ile odaklanmayı derinleştiren şamanik davul ritimleri tek bir sessiz ocak uygulamasında buluşur.",
        },
      ],
      en: [
        {
          heading: "Occult Botany, Resins & Crystal Safety",
          body: "Witch Yard approaches herbal and mineral lore with practical safety discipline—clearly marking water/sunlight sensitivities and external-only botanical notes.",
        },
        {
          heading: "Wheel of the Year Programs & Drum Studio",
          body: "Follow all eight seasonal thresholds from Samhain through Yule and Litha alongside steady shamanic drum rhythms in one quiet hearth companion.",
        },
      ],
      sv: [
        {
          heading: "Ockult Botanik, Hartser & Kristallsäkerhet",
          body: "Witch Yard kombinerar ört- och mineralkunskap med tydliga säkerhetsgränser kring vatten, solljus och utvärtes användning.",
        },
        {
          heading: "Årshjulets Program & Trumstudio",
          body: "Följ årets åtta trösklar från Samhain till Yule och sommarsolstånd tillsammans med lugna trumrytmer.",
        },
      ],
    },
    closing: {
      tr: "Toprağın bilgisini taşıyan el, önce bitkinin sınırına saygı duyar.",
      en: "The hand that carries earth-lore first honors the boundary of every plant.",
      sv: "Handen som bär jordens kunskap respekterar först varje växts gräns.",
    },
    googlePlay: "https://play.google.com/store/apps/details?id=com.witchyard.sanctuary",
    appStore: "",
  },
  {
    slug: "runewords",
    glyph: "ᚦ",
    image: "/apps/runewords.jpg",
    name: "RuneWords",
    badge: {
      tr: "Mitoloji Temalı Kelime Oyunu · İngilizce Öğrenimi",
      en: "Mythology Word Puzzle · Vocabulary Builder",
      sv: "Mytologiskt Ordpussel · Ordförråd",
    },
    statusLabel: {
      tr: "Yayında · iOS & Android",
      en: "Live · iOS & Android",
      sv: "Tillgänglig · iOS & Android",
    },
    line: {
      tr: "Rün taşlarını eşleştirip harfleri kurtararak İngilizce kelime hazineni geliştiren, mitoloji temalı eşleştirme ve kelime oyunu.",
      en: "A mythology-themed match-3 puzzle and word-rescue game helping Turkish speakers master English vocabulary through ancient runes.",
      sv: "Ett mytologiskt match-3- och ordpusselspel där du befriar bokstäver och bygger engelskt ordförråd med runor.",
    },
    features: {
      tr: [
        "Rün taşı eşleştirme (match-3) ve kelime kurtarma mekaniğini birleştiren sürükleyici bölümler",
        "Türkçe anlam ipuçlarıyla oynayarak kalıcı İngilizce kelime pratiği",
        "İskandinav, Kelt ve Orta Asya mitolojilerinden esinlenen dünyalar ve bölüm güçleri",
        "Kısa molalarda hem zihni çalıştıran hem kelime dağarcığını büyüten ilerleme sistemi",
      ],
      en: [
        "Engaging match-3 rune stone mechanics fused with word-rescue puzzle boards",
        "Turkish meaning prompts designed to reinforce practical English vocabulary",
        "Mythological worlds inspired by Norse, Celtic, and Central Asian traditions",
        "Bite-sized progression that builds memory and vocabulary in daily breaks",
      ],
      sv: [
        "Match-3-mekanik med runstenar kombinerat med ordräddningspussel",
        "Turkiska betydelseledtrådar som stärker engelskt ordförråd",
        "Mytologiska världar inspirerade av nordisk, keltisk och centralasiatisk tradition",
        "Korta, belönande banor för daglig träning",
      ],
    },
    chapters: {
      tr: [
        {
          heading: "Rünleri Eşleştir, Harfleri Kurtar, Kelimeyi Öğren",
          body: "RuneWords her bölümün başında kelimenin Türkçe anlamını verir; tahtadaki kadim rün taşlarını eşleştirerek kilitli harfleri açığa çıkarır ve İngilizce karşılığını kurarak bölümü tamamlarsın.",
        },
        {
          heading: "Mitolojik Dünyalar ve Akıcı Öğrenme Döngüsü",
          body: "Klasik ezber listeleri yerine oyun içi görsel hafıza, rün güçlendiricileri ve mitolojik atmosfer sayesinde yeni kelimeler kalıcı olarak zihne yerleşir.",
        },
      ],
      en: [
        {
          heading: "Match Runes, Rescue Letters, Master Vocabulary",
          body: "Each level presents a Turkish meaning clue; match rune tiles on the board to unlock trapped letters and assemble the corresponding English word.",
        },
        {
          heading: "Mythological Worlds & Playful Retention",
          body: "Instead of dry flashcards, visual memory and mythological world-building turn daily vocabulary practice into a rewarding adventure.",
        },
      ],
      sv: [
        {
          heading: "Matcha Runor, Rädda Bokstäver, Lär Ord",
          body: "Varje bana ger en turkisk ledtråd; matcha runbrickor för att befria bokstäver och bilda det engelska ordet.",
        },
        {
          heading: "Mytologiska Världar & Lekfull Inlärning",
          body: "Visuellt minne och mytologisk atmosfär gör ordträning till ett engagerande äventyr.",
        },
      ],
    },
    closing: {
      tr: "Her kelime unutulmuş bir efsanenin anahtarıdır.",
      en: "Every word is the key to a forgotten legend.",
      sv: "Varje ord är nyckeln till en bortglömd saga.",
    },
    googlePlay: "https://play.google.com/store/apps/details?id=com.runeyard.runewords",
    appStore: "https://apps.apple.com/app/runewords-learn-english-words/id6824062347",
  },
  {
    slug: "granhult",
    glyph: "ᛉ",
    image: "/portrait/still-sky-pines.jpg",
    name: "Granhult: The Gate Watch",
    badge: {
      tr: "Kuzey Kış Oyunu · Karar & Hikâye · Strateji",
      en: "Nordic Winter Game · Narrative · Strategy",
      sv: "Nordiskt Vinterspel · Berättelse · Strategi",
    },
    statusLabel: {
      tr: "Yayında · iOS & Android",
      en: "Live · iOS & Android",
      sv: "Tillgänglig · iOS & Android",
    },
    line: {
      tr: "Kuzeyin sert kışında Granhult köyünün kapı bekçisi ol: sığınmacı, tüccar, casus ve kaçaklar arasından kimin içeri gireceğine karar ver.",
      en: "Hold the wooden gate of Granhult against brutal northern frost: judge refugees, merchants, spies, and fugitives at the village threshold.",
      sv: "Vakta porten till Granhult i den hårda nordiska vintern: avgör vilka flyktingar, köpmän och spioner som släpps in.",
    },
    features: {
      tr: [
        "Zorlu ahlaki ve stratejik kararlarla ilerleyen Kuzey kış temalı kapı nöbeti oyunu",
        "Kapıya gelen tüccar, sığınmacı, kaçak ve casusları belgeleri ve tutarlılıklarıyla sorgulama",
        "Erzak, güven ve köyün hayatta kalma dengesini etkileyen dallanan hikâye sonları",
        "Soğuk orman ve kış ocağı atmosferini yaşatan minimalist İskandinav sanat yönetimi",
      ],
      en: [
        "Atmospheric northern winter gatekeeping shaped by moral and strategic choices",
        "Inspect travelers—merchants, refugees, fugitives, and spies—through clues and testimony",
        "Branching outcomes balancing village provisions, trust, and survival",
        "Stark Nordic visual direction evoking frostbound timber gates and watchfires",
      ],
      sv: [
        "Stämningsfullt nordiskt vinterspel format av moraliska och strategiska val",
        "Granska resenärer — köpmän, flyktingar och spioner — genom ledtrådar och vittnesmål",
        "Förgrenade slut där byns förråd, tillit och överlevnad står på spel",
        "Avskalad nordisk bildvärld med frostiga portar och vakteldar",
      ],
    },
    chapters: {
      tr: [
        {
          heading: "Kuzeyin Eşiği: Kimi İçeri Alacaksın?",
          body: "Tipi yolları kapattığında köyün ağır ahşap kapısı tek sığınaktır. Her yolcunun hikâyesi, çantası ve niyeti köyün kış sonuna kadar ayakta kalıp kalmayacağını belirler.",
        },
        {
          heading: "Kaynak Dengesi ve Dallanan Sonlar",
          body: "Merhamet ile temkin arasındaki ince çizgide verdiğin her karar yeni olayları tetikler ve Granhult’un kaderini farklı sonlara taşır.",
        },
      ],
      en: [
        {
          heading: "The Northern Threshold: Who Enters the Gate?",
          body: "When blizzards seal every mountain road, Granhult's heavy timber gate becomes the last shelter. Every traveler's story determines whether the village survives until thaw.",
        },
        {
          heading: "Resource Balance & Branching Fates",
          body: "Every verdict between mercy and caution ripples through provisions, watch morale, and branching narrative endings.",
        },
      ],
      sv: [
        {
          heading: "Nordens Tröskel: Vem Släpps In?",
          body: "När snöstormarna stänger vägarna blir Granhults tunga träport den sista tillflykten. Varje resenär avgör byns överlevnad.",
        },
        {
          heading: "Resursbalans & Förgrenade Öden",
          body: "Varje beslut mellan barmhärtighet och försiktighet formar byns förråd och dess slutgiltiga öde.",
        },
      ],
    },
    closing: {
      tr: "Kapının ardındaki soğuk, yalnızca rüzgâr değildir.",
      en: "The cold beyond the gate is never just the wind.",
      sv: "Kylan bortom porten är aldrig bara vinden.",
    },
    googlePlay: "https://play.google.com/store/apps/details?id=com.karakis.granhult",
    appStore: "https://apps.apple.com/app/granhult-the-gate-watch/id6828150197",
  },
];

export function findAppBySlug(slug: string): ShelfApp | undefined {
  return apps.find((a) => a.slug === slug);
}
