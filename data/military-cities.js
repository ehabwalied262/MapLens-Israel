// ============================================
// military-cities.js
// المدن العسكرية
// ============================================

const MILITARY_CITIES = [
    {
      id: "kirya",
      name: "الكرياه — القيادة",
      en: "THE KIRYA IDF HQ",
      type: "military",
      icon: "⚡",
      danger: 5,
      x: 128,
      y: 224,
      desc: "مقر هيئة الأركان العامة (HaKirya) وغرفة عمليات الحرب البور. البنتاغون الإسرائيلي. ضربه = شلل القيادة العسكرية الكامل.",
      social: {
        title: "المجتمع: قلب تل أبيب العسكري وسط المدنيين",
        body: "الكرياه في قلب تل أبيب — محاطة بأحياء سكنية ومطاعم. المحتجون يتظاهرون في الشوارع المحيطة مباشرة.",
        tension: "الجيش والديمقراطية",
        tensionText: "بعد فشل استخبارات أكتوبر 2023، سرَّح نتنياهو رئيس الأركان. القيادة العسكرية والمحتجون أحياناً على نفس الموقف من الانقلاب القضائي — توتر غير مسبوق.",
        companies: []
      },
      assets: [
        { icon: "⚔", name: "IDF General Staff HQ", sub: "مقر رئيس الأركان · تحت الأرض", detail: "يضم غرف العمليات لكل جبهة. البنية التحتية تمتد تحت الأرض بمئات الأمتار. مُصمَّمة للصمود تحت قصف نووي تكتيكي." },
        { icon: "🕵", name: "Military Intelligence — Aman HQ", sub: "أمان · الاستخبارات العسكرية", detail: "الاستخبارات العسكرية التي فشلت في توقع 7 أكتوبر 2023. تعرّضت لتحقيق موسّع. رئيسها أُقيل. الهيكل يُعاد بناؤه." }
      ],
      stats: [
        { v: "24/7", l: "غرفة العمليات" },
        { v: "CLASSIFIED", l: "العمق تحت الأرض" },
        { v: "1948", l: "تأسست" }
      ],
      research: [
        {
          title: "فشل 7 أكتوبر 2023 — أين كانت الاستخبارات؟",
          text: "أكبر إخفاق استخباراتي في تاريخ إسرائيل منذ 1973. أمان كانت تمتلك معلومات عن تدريبات حماس على اقتحام المستوطنات لكنها صنّفتها 'غير قابلة للتنفيذ'. تقرير الشاباك الداخلي المُسرَّب أشار إلى تحذيرات متكررة من المراقِبين الميدانيين أُهملت من القيادة. أكثر من 1,200 قتيل في يوم واحد — الأكثر في يوم واحد منذ المحرقة.",
          sources: [
            { name: "The Guardian — October 7 Intelligence Failure", url: "https://www.theguardian.com/world/2023/oct/14/how-could-hamas-have-caught-israel-so-off-guard" },
            { name: "New York Times — Intelligence Failures Analysis", url: "https://www.nytimes.com/2023/10/29/world/middleeast/israel-intelligence-failure-gaza.html" }
          ]
        },
        {
          title: "البور — غرفة عمليات الحرب السرية",
          text: "غرفة 'البور' (הבור — الحفرة) هي مركز القيادة العملياتي الرئيسي تحت الكرياه. مُزوَّدة بمنظومات اتصال مشفرة مع الولايات المتحدة. مُصمَّمة للعمل تحت القصف. خلال الحروب يقضي رئيس الأركان والوزراء ساعات فيها. عمقها وحجمها الدقيقان مُصنَّفان بالكامل ولم يُكشف عنهما علناً قط.",
          sources: [{ name: "Wikipedia — HaKirya Complex", url: "https://en.wikipedia.org/wiki/HaKirya" }]
        },
        {
          title: "أزمة التجنيد الحريدي وأثرها على الجيش",
          text: "2024: المحكمة العليا الإسرائيلية حكمت بعدم دستورية إعفاء الحريديم من الخدمة العسكرية. الحكومة رفضت الامتثال. الجيش يعاني نقصاً حاداً في الجنود الاحتياطيين — 20-30% من وحدات الاحتياط متاحة بشكل أقل. مع تمدد الحرب، النقاش حول إجبار الحريديم على الخدمة بات وجودياً.",
          sources: [
            { name: "Times of Israel — Haredi Draft Supreme Court", url: "https://www.timesofisrael.com/liveblog_entry/supreme-court-unanimously-rules-ultra-orthodox-military-draft-exemptions-unconstitutional/" },
            { name: "Haaretz — IDF Manpower Shortage", url: "https://www.haaretz.com/israel-news/2024-04-02/ty-article/the-idf-is-running-short-of-soldiers/0000018e-a2b8-d2ea-afff-e2bf4c110000" }
          ]
        },
        {
          title: "نتنياهو وقيادة الجيش — الصراع على السلطة",
          text: "علاقة نتنياهو برئيس الأركان السابق هليفي كانت مليئة بالتوترات. هليفي أقام مؤتمرات صحفية دون تنسيق مع المكتب السياسي. نتنياهو أسّس مجلساً أمنياً موازياً يُهمّش دور الأركان. بعد الحرب خرج هليفي باتهامات ضمنية للحكومة بعرقلة القرارات العسكرية.",
          sources: [{ name: "Haaretz — Netanyahu vs Military", url: "https://www.haaretz.com/israel-news/2024-01-06/ty-article/netanyahu-and-his-generals-at-war-again/0000018c-c2e8-d8ab-abc4-e6e9b8820000" }]
        },
        {
          title: "الكرياه وتل أبيب — قاعدة عسكرية في قلب مدنية",
          text: "الكرياه تقع وسط تل أبيب المدنية — محاطة بأحياء سكنية وشوارع تجارية وجامعات. هذا اختيار مبدئي: المؤسسون أرادوا الجيش مندمجاً في المجتمع لا معزولاً في قواعد بعيدة. في أوقات الحرب، المناطق المجاورة تصبح محظورة والحياة المدنية حولها تتوقف.",
          sources: [{ name: "Wikipedia — HaKirya", url: "https://en.wikipedia.org/wiki/HaKirya" }]
        }
      ]
    },
    {
      id: "tel-nof",
      name: "قاعدة تل نوف",
      en: "TEL NOF AIR BASE",
      type: "military",
      icon: "⚡",
      danger: 5,
      x: 144,
      y: 252,
      desc: "أهم قاعدة جوية في إسرائيل. تضم F-35I Adir حاملة الأسلحة النووية الجوية. الذراع الجوي للردع النووي الإسرائيلي.",
      social: {
        title: "المجتمع: الطيارون — النخبة التي تمردت",
        body: "طيارو سلاح الجو يُمثّلون النخبة الاجتماعية العلمانية الأشكنازية. في 2023، عشرات الطيارين الاحتياطيين أعلنوا رفض التدريب احتجاجاً — أزمة وجودية للجيش.",
        tension: "أزمة الطيارين 2023 — التمرد من داخل النخبة",
        tensionText: "أعلن 1000+ جندي احتياطي بينهم عشرات الطيارين رفضهم للخدمة احتجاجاً على الانقلاب القضائي. قائد سلاح الجو حذّر من تهديد القدرات. نتنياهو وصفهم بالخونة.",
        companies: []
      },
      assets: [
        { icon: "✈", name: "F-35I Adir — Nuclear-Capable Stealth", sub: "التعديلات السرية الإسرائيلية", detail: "F-35I 'أدير' النسخة الإسرائيلية المُعدَّلة سراً. تعديلات تشمل تكامل الأسلحة النووية الجوية وأنظمة إلكترونية خاصة. مداها مع التزوّد يصل إيران." },
        { icon: "✈", name: "F-15I Ra'am — Long Range Strike", sub: "ضربة إيران النووية 2025", detail: "F-15I 'رعم' طائرة الضربة الاستراتيجية بعيدة المدى. نُسبت لها ضربات المواقع النووية الإيرانية في يونيو 2025." }
      ],
      stats: [
        { v: "F-35I", l: "الطائرة النووية" },
        { v: "1948", l: "تأسست" },
        { v: "CLASSIFIED", l: "مخزون الرؤوس" }
      ],
      research: [
        {
          title: "F-35I Adir — التعديلات السرية الإسرائيلية",
          text: "إسرائيل أول دولة خارج الولايات المتحدة تُشغّل F-35. لكن نسختها 'أدير' مختلفة: تشمل تكاملاً مع أسلحة إسرائيلية الصنع غير مسموح لأي دولة أخرى به، وأنظمة إلكترونية طورتها وحدة MANAT. يُعتقد أن التعديلات تشمل القدرة على حمل أسلحة نووية تكتيكية. Elbit Systems توفر خوذة HMDS بـ$400K لكل طائرة — نفس الخوذة في كل F-35 عالمياً.",
          sources: [
            { name: "Times of Israel — F-35I Adir Capabilities", url: "https://www.timesofisrael.com/israels-first-f-35-stealth-jets-land-in-israel/" },
            { name: "Wikipedia — F-35I Adir", url: "https://en.wikipedia.org/wiki/F-35_Lightning_II_variants#F-35I_Adir" }
          ]
        },
        {
          title: "أزمة الطيارين الاحتياطيين 2023",
          text: "في مارس 2023، أعلن 37 طياراً احتياطياً رفض حضور التدريبات احتجاجاً على مشروع الإصلاح القضائي. انضم إليهم مئات من وحدات النخبة. قائد سلاح الجو أصدر تحذيراً رسمياً بأن القدرة التشغيلية مهددة. الأزمة كشفت أن الانقسام السياسي اخترق المؤسسة الأمنية.",
          sources: [
            { name: "Haaretz — IDF Reservist Crisis", url: "https://www.haaretz.com/israel-news/2023-03-23/ty-article/senior-idf-reservists-warn-they-will-not-show-up-for-duty-amid-judicial-overhaul/00000186-e40d-df45-a596-ff8fef640000" },
            { name: "Times of Israel — Air Force Protest", url: "https://www.timesofisrael.com/air-force-reservists-warn-to-stop-training-in-protest-against-judicial-overhaul/" }
          ]
        },
        {
          title: "ضربة إيران يونيو 2025 — سلاح الجو في أقسى اختباراته",
          text: "في يونيو 2025، نفّذ سلاح الجو الإسرائيلي بالتنسيق مع الولايات المتحدة ضربات على المواقع النووية والعسكرية الإيرانية. الضربات شملت مفاعل نطنز الجديد ومواقع الصواريخ الباليستية. استُخدمت F-35I Adir بشكل رئيسي. المهمة استغرقت ساعات وشملت تزوّداً جوياً فوق البحر الأحمر.",
          sources: [
            { name: "Times of Israel — US-Israel Iran Strikes", url: "https://www.timesofisrael.com/us-israel-strike-irans-nuclear-sites/" },
            { name: "CNN — Operation Iran", url: "https://www.cnn.com/world/live-news/iran-war-us-israel-trump-03-21-26" }
          ]
        },
        {
          title: "التفوق الجوي الإسرائيلي — أسطورة أم حقيقة؟",
          text: "سلاح الجو الإسرائيلي (IAF) يُصنَّف ضمن أفضل 5 قوات جوية عالمياً. السجل التاريخي استثنائي: 1967 دمّر 3 قوات جوية في 6 ساعات. 1982 دمّر 19 بطارية صواريخ سورية دون خسارة. 2007 دمّر المفاعل النووي السوري غير المُعلن. لكن في حرب استنزاف طويلة مع إيران، المعادلة تختلف.",
          sources: [{ name: "Wikipedia — Israeli Air Force", url: "https://en.wikipedia.org/wiki/Israeli_Air_Force" }]
        },
        {
          title: "الردع النووي الجوي — الذراع الثانية",
          text: "يُعتقد على نطاق واسع أن إسرائيل تمتلك قنابل نووية جوية تكتيكية محمولة على F-35I وF-15I من قاعدة تل نوف. يُشار إلى صاروخ Popeye Turbo الكروزي كحامل نووي جوي محتمل. هذه القدرة الجوية + الغواصات + يريحو = ثلاثية ردع نووي حقيقية لا يمكن تدميرها بضربة أولى واحدة.",
          sources: [
            { name: "FAS — Israeli Nuclear Weapons", url: "https://fas.org/issues/nuclear-weapons/status-world-nuclear-forces/" },
            { name: "Arms Control Association — Israel Nuclear", url: "https://www.armscontrol.org/factsheets/israelprofile" }
          ]
        }
      ]
    },
    {
      id: "haifa",
      name: "حيفا",
      en: "HAIFA",
      type: "military",
      icon: "⚡",
      danger: 4,
      x: 116,
      y: 149,
      desc: "المدينة الساحلية الثالثة والمركز الصناعي-العسكري الأهم. مقر رافائيل وإلبيت. قيادة البحرية والغواصات النووية. مصفاة النفط.",
      social: {
        title: "المجتمع: نموذج التعايش — وهشاشته",
        body: "حيفا تُقدَّم كنموذج التعايش العربي-اليهودي. حي وادي نسناس مختلط. لكن مايو 2021 أشعل توترات طائفية. التعايش الوظيفي لا يعني المساواة.",
        tension: "الشرخ الطائفي المخفي",
        tensionText: "يهود حيفا من الطبقة الوسطى-العليا أشكنازيون. العرب (22%) في مناطق معينة. الصناعة العسكرية توظّف في الغالب يهوداً. الفجوة الاقتصادية متجذرة.",
        companies: ["Rafael", "Elbit"]
      },
      assets: [
        { icon: "⚔", name: "Rafael Advanced Defense Systems", sub: "صانع القبة الحديدية · $3B/سنة", detail: "صانعة Iron Dome، مقلاع داود، Spike ATGM (مُصدَّر لـ40 دولة). إيرادات $3B/سنة. ضربها = توقف إنتاج الأسلحة الدفاعية الرئيسية." },
        { icon: "📡", name: "Elbit Systems HQ", sub: "F-35 helmet · UAVs · $5.5B", detail: "ثاني أكبر شركة دفاعية إسرائيلية. تصنع خوذة F-35 ($400K/قطعة) لكل F-35 في العالم. Hermes 900 UAV يخدم 10+ دول." },
        { icon: "⚓", name: "Israeli Navy — Dolphin Submarines", sub: "5 غواصات نووية · الذراع الثالثة", detail: "5 غواصات Dolphin ألمانية الصنع. يُعتقد أنها تحمل صواريخ كروز نووية. الذراع البحرية الثالثة للردع النووي الإسرائيلي." }
      ],
      stats: [
        { v: "290K", l: "السكان" },
        { v: "$8.5B", l: "رافائيل + إلبيت" },
        { v: "5", l: "غواصات نووية" }
      ],
      research: [
        {
          title: "القبة الحديدية — كيف تعمل وما حدودها؟",
          text: "القبة الحديدية من تطوير رافائيل بتمويل أمريكي ($1.6B+). تعترض الصواريخ ذات المدى 4-70 كم. الرادار يحسب مسار الصاروخ ويُطلق صاروخ Tamir ($50K) فقط إذا توجّه للمناطق المأهولة. معدل النجاح المُعلَن 90%+. في 2023 اعترضت آلاف الصواريخ في أيام. الحدود: ضد الصواريخ الباليستية هي غير فعّالة — لهذا يوجد Arrow-3.",
          sources: [
            { name: "Times of Israel — Iron Dome Statistics", url: "https://www.timesofisrael.com/israel-says-iron-dome-intercepted-97-of-rockets-it-targeted-since-october-7/" },
            { name: "Wikipedia — Iron Dome", url: "https://en.wikipedia.org/wiki/Iron_Dome" }
          ]
        },
        {
          title: "غواصات الدولفين — الأسطول النووي البحري السري",
          text: "إسرائيل تمتلك 5 غواضات Dolphin II ألمانية الصنع مقرها حيفا. كل غواضة مزوّدة بأنابيب إطلاق 650mm يُعتقد أنها تطلق صواريخ كروز Popeye Turbo ذات قدرة نووية. هذه الغواضات تُشكّل الذراع الثالث للردع النووي — البحري — الذي يبقى قادراً على الانتقام حتى بعد تدمير كل المنشآت البرية.",
          sources: [
            { name: "Haaretz — Dolphin Submarines Nuclear", url: "https://www.haaretz.com/israel-news/2012-06-03/ty-article/report-israel-has-nuclear-armed-submarines/0000017f-e720-d9aa-afff-ff766ffe0000" },
            { name: "Wikipedia — Dolphin-class Submarine", url: "https://en.wikipedia.org/wiki/Dolphin-class_submarine" }
          ]
        },
        {
          title: "ميناء حيفا والصين — الصفقة التي أقلقت أمريكا",
          text: "في 2021 منحت إسرائيل عقد إدارة ميناء حيفا الجديد (بيريت) للشركة الصينية SIPG. أمريكا عبّرت عن قلق بالغ: الميناء يستضيف السفن الحربية الأمريكية. الاستخبارات الأمريكية حذّرت من احتمال مراقبة صينية للعمليات البحرية الأمريكية-الإسرائيلية. في 2024 أُعلن عن نهاية العقد الصيني في 2025.",
          sources: [
            { name: "Axios — US Concerns China Haifa Port", url: "https://www.axios.com/2021/07/06/us-concerned-chinas-new-haifa-port-spying" },
            { name: "Times of Israel — Chinese Operator", url: "https://www.timesofisrael.com/china-gets-contract-to-run-new-haifa-bay-port/" }
          ]
        },
        {
          title: "حيفا 2021 — هبّة الكرامة والتعايش المهدَّد",
          text: "مايو 2021 شهدت حيفا أعمال عنف طائفية متزامنة مع اللد وعكا. في حي وادي نسناس المختلط اندلعت مواجهات. شعر السكان العرب أن اقتحام الأقصى كان استفزازاً مباشراً. التعايش في حيفا — المُقدَّم كنموذج للعالم — انكسر مؤقتاً. الحدث فضح هشاشة هذا التعايش.",
          sources: [
            { name: "INSS — Arab Riots May 2021", url: "https://www.inss.org.il/strategic_assessment/israeli-arab-riots/" },
            { name: "Haaretz — Haifa Riots 2021", url: "https://www.haaretz.com/israel-news/2021-05-14/ty-article/amid-clashes-jews-and-arabs-call-to-protect-haifas-coexistence/0000017f-e0c0-da9b-a1ff-f8c7dce40000" }
          ]
        },
        {
          title: "Spike ATGM — صاروخ مضاد للدروع غزا كل العالم",
          text: "Spike من إنتاج رافائيل حيفا هو الصاروخ المضاد للدروع الأكثر تصديراً في العالم — 40+ دولة. له 5 إصدارات: MR (2km)، LR (5km)، ER (8km)، NLOS (25km). يُدمّر الدبابات الروسية في أوكرانيا. يُستخدم بالجيوش الأوروبية كبديل عن صواريخ Milan. قيمة العقود المُبرمة: عشرات المليارات.",
          sources: [{ name: "Wikipedia — Spike Missile", url: "https://en.wikipedia.org/wiki/Spike_missile" }]
        }
      ]
    },
    {
      id: "ramat-david",
      name: "رامات داود",
      en: "RAMAT DAVID AFB",
      type: "military",
      icon: "⚡",
      danger: 4,
      x: 136,
      y: 157,
      desc: "القاعدة الجوية الوحيدة في شمال إسرائيل. ثلاثة أسراب F-16 + حرب إلكترونية. استُهدفت بعشرات صواريخ حزب الله في 2024.",
      social: {
        title: "المجتمع: الجليل الهش بين الجيوش",
        body: "رامات داود في سهل مرج ابن عامر. محاطة بقرى عربية وبلدات مختلطة. حرب 2024 مع حزب الله: 60,000+ مهجّر داخلي من الشمال.",
        tension: "معضلة الخط الشمالي",
        tensionText: "حرب 2024 شهدت إخلاء مجتمعات بأكملها. القاعدة استُهدفت بصواريخ حزب الله وتضررت. الشمال 'جرح مفتوح' في صدر إسرائيل.",
        companies: []
      },
      assets: [
        { icon: "✈", name: "Squadron 101 'First Fighter' / F-16C", sub: "أعرق سرب في سلاح الجو — منذ 1948", detail: "أُسِّس 20 مايو 1948 — 6 أيام بعد الاستقلال. طار أولى طائراته على نسخ تشيكية من Messerschmitt. اليوم يُشغّل F-16C Barak." },
        { icon: "📡", name: "Electronic Warfare Squadron 157", sub: "سرب الحرب الإلكترونية السري", detail: "يُعطّل منظومات الرادار والاتصالات المعادية. مهامه ترافق كل غارة كبرى لفتح ممرات آمنة. قدراته مُصنَّفة بالكامل." }
      ],
      stats: [
        { v: "3", l: "أسراب F-16" },
        { v: "2", l: "سرب سري" },
        { v: "1942", l: "تأسست بريطانياً" }
      ],
      research: [
        {
          title: "حرب لبنان 2024 — ضربات حزب الله على رامات داود",
          text: "خلال حرب الإسناد ثم الحرب الشاملة مع حزب الله 2024، استهدف حزب الله رامات داود عشرات المرات بصواريخ كاتيوشا وصواريخ موجّهة. بعض الضربات أصابت محيط القاعدة. حزب الله نشر فيديو يُظهر مدرج القاعدة من طائرة مسيّرة — مما كشف مدى تفوقه الاستخباراتي على القواعد الإسرائيلية الشمالية.",
          sources: [
            { name: "Times of Israel — Ramat David Strikes", url: "https://www.timesofisrael.com/hezbollah-hits-ramat-david-air-base/" },
            { name: "Jerusalem Post — Northern Bases Under Fire", url: "https://www.jpost.com/israel-news/article-817395" }
          ]
        },
        {
          title: "Operation Orchard 2007 — كيف دمّر سلاح الجو المفاعل السوري؟",
          text: "في 6 سبتمبر 2007، شنّ سلاح الجو الإسرائيلي ضربة سرية على منشأة نووية سورية في دير الزور. الطائرات انطلقت من رامات داود. استخدمت تقنية 'kill switch' إلكترونية لتعطيل الرادار السوري. المنشأة كانت نسخة من مفاعل يونغبيون الكوري. سوريا لم تُعترض على الضربة علناً — لأن الاعتراض يعني الاعتراف بالبرنامج.",
          sources: [
            { name: "Wikipedia — Operation Outside the Box", url: "https://en.wikipedia.org/wiki/Operation_Outside_the_Box" },
            { name: "CIA — Declassified Syrian Reactor Report", url: "https://www.cia.gov/readingroom/docs/2018-04-24.pdf" }
          ]
        },
        {
          title: "60,000 مهجّر شمالي — الجرح المفتوح",
          text: "منذ 8 أكتوبر 2023، أُخليت 43 بلدة ومستوطنة في شمال إسرائيل. 60,000+ مدني باتوا نازحين داخليين لأكثر من عام. اقتصاد الجليل الغربي والجولان شُلّ. في أغسطس 2024 انطلقت الحرب الشاملة على لبنان. في نوفمبر 2024 وقف إطلاق النار ثم عادت الضربات.",
          sources: [{ name: "Times of Israel — Northern Evacuation", url: "https://www.timesofisrael.com/evacuation-of-northern-israel-communities/" }]
        },
        {
          title: "حزب الله — مخزون الصواريخ وتهديد الشمال",
          text: "قبل حرب 2024، قدّر الجيش الإسرائيلي مخزون حزب الله بـ150,000+ صاروخ. الصواريخ تشمل: كاتيوشا (4-40 كم)، فجر-5 (75 كم)، خيبر-1 (100 كم)، وصواريخ موجّهة دقيقة. بعد حرب 2024 تُشير تقديرات لتدمير 40-60% من هذا المخزون. لكن إيران بدأت فوراً في إعادة التسليح.",
          sources: [{ name: "CSIS — Hezbollah Arsenal Assessment", url: "https://www.csis.org/analysis/hezbollah-strategic-threat-assessment" }]
        },
        {
          title: "الـ Squ. 101 'First Fighter' — أعرق سرب",
          text: "السرب 101 تأسس 20 مايو 1948 — قبل 10 أيام من الهجوم العربي. أول طائراته كانت Avia S-199 (نسخة تشيكية من Messerschmitt Bf 109). الطيارون الأوائل متطوعون يهود من أمريكا وكندا من الحرب العالمية الثانية. السرب قاتل في كل الحروب الإسرائيلية منذ 1948.",
          sources: [{ name: "Wikipedia — 101 Squadron IAF", url: "https://en.wikipedia.org/wiki/101_Squadron_(IAF)" }]
        }
      ]
    },
    {
      id: "beersheba",
      name: "بئر السبع",
      en: "BE'ER SHEVA",
      type: "military",
      icon: "⚡",
      danger: 4,
      x: 144,
      y: 385,
      desc: "عاصمة النقب والمركز السيبراني الأضخم في العالم نسبةً للحجم. مقر وحدة 8200. القيادة الجنوبية للجيش.",
      social: {
        title: "المجتمع: مدينة التطوير التي أصبحت عاصمة السيبر",
        body: "أُسِّست لاستيعاب مهاجري الشرق الأوسط. ظلت عقوداً مدينة فقيرة. نقل وحدة 8200 جلب شباباً تقنياً علمانياً. الآن ساحة التقاء بين الإسرائيل القديمة والجديدة.",
        tension: "التناقض الجوهري للطبقتين",
        tensionText: "خريجو 8200 من بيئات تل أبيبية — يعملون في بئر السبع لكن لا يعيشون في ثقافتها. هذا الفصل يُعيد إنتاج فجوة الطبقتين وطنياً.",
        companies: ["Claroty", "Axonius", "Silverfort"]
      },
      assets: [
        { icon: "💻", name: "Unit 8200 HQ — SIGINT & Cyber", sub: "مولّد الاقتصاد التكنولوجي الإسرائيلي", detail: "وحدة الاستخبارات الإشارية والسيبرانية. نُقل مقرها لبئر السبع بعد 2014. 5,000+ منتسب. خريجوها أسّسوا Check Point وCyberArk وWiz." },
        { icon: "🏭", name: "CyberSpark — #2 Cyber Hub Globally", sub: "500+ شركة · NSA مشترك · IBM · Dell", detail: "منطقة التقنية السيبرانية — 500+ شركة في مجمع واحد. تضم مكاتب IBM Security وDell EMC والـ NSA الأمريكي (مكتب مشترك). ثاني أكبر تجمع سيبراني بعد Silicon Valley." }
      ],
      stats: [
        { v: "500+", l: "شركة سيبر" },
        { v: "5,000+", l: "منتسب 8200" },
        { v: "#2", l: "مركز سيبر عالمي" }
      ],
      research: [
        {
          title: "وحدة 8200 — أقوى جهاز استخباراتي سيبراني في العالم",
          text: "وحدة 8200 مختلفة عن كل أجهزة الاستخبارات: هي مدرسة ريادة أعمال مموّلة عسكرياً. تُدرّب مئات الشباب سنوياً على أعلى مستويات SIGINT والاختراق. بعد الخدمة يؤسس هؤلاء شركات. سجلها: Check Point (شويد)، Wiz (4 من 8200)، CyberArk، NSO Group، Cellebrite — كلها من 8200.",
          sources: [
            { name: "Haaretz — Unit 8200 and Startups", url: "https://www.haaretz.com/israel-news/tech-news/2020-05-11/ty-article-magazine/unit-8200-alumni-are-taking-over-the-global-cyber-industry/0000017f-e41a-dc91-a17f-f7dab2d60000" },
            { name: "Times of Israel — Unit 8200 Success", url: "https://www.timesofisrael.com/unit-8200-grads-have-built-a-cybersecurity-empire/" }
          ]
        },
        {
          title: "فشل أكتوبر 2023 — القيادة الجنوبية في الأزمة",
          text: "في 7 أكتوبر 2023، كانت القيادة الجنوبية في بئر السبع. عند الهجوم، فقدت الاتصالات مع الوحدات الميدانية لساعات. أنظمة الاستخبارات الآلية أطلقت تحذيرات لكن البشر لم يستجيبوا. تقرير لجنة التحقيق الداخلي وصف القيادة الجنوبية بأنها 'انهارت' في الساعات الأولى.",
          sources: [{ name: "New York Times — October 7 Intelligence Failure", url: "https://www.nytimes.com/2023/10/29/world/middleeast/israel-intelligence-failure-gaza.html" }]
        },
        {
          title: "NSA في بئر السبع — الحضور الأمريكي المشترك",
          text: "CyberSpark في بئر السبع يضم مكتباً مشتركاً لوكالة NSA الأمريكية — موثّق في تقارير صحفية متعددة رغم عدم الإعلان الرسمي. هذا التواجد يجسّد عمق تكامل الاستخبارات السيبرانية الأمريكية-الإسرائيلية. بعد تسريبات سنودن تكشّف أن NSA وUnit 8200 تشتركان في عمليات SIGINT واسعة.",
          sources: [
            { name: "Haaretz — NSA Israel Cyber", url: "https://www.haaretz.com/israel-news/tech-news/2013-09-12/ty-article/report-nsa-shares-raw-intel-including-on-us-citizens-with-israel/0000017f-f2c8-d47e-a37f-fbce1a030000" },
            { name: "The Intercept — NSA and Unit 8200", url: "https://theintercept.com/2014/07/17/nsa-Israel/" }
          ]
        },
        {
          title: "بئر السبع الجديدة — حين تلتقي الصحراء بالسيليكون",
          text: "في عقد واحد تحوّلت بئر السبع من مدينة فقيرة لعاصمة سيبرانية دولية. العملية: نقل وحدة 8200 (2014) + جامعة BGU التكنولوجية + CyberSpark + حوافز ضريبية = مجمع تكنولوجي يضم Microsoft وIBM وOracle وعشرات الشركات العالمية.",
          sources: [{ name: "Times of Israel — Beer Sheva Cyber Hub", url: "https://www.timesofisrael.com/be-er-sheva-emerges-as-global-cyber-security-capital/" }]
        },
        {
          title: "أزمة التجنيد الحريدي وأثرها على وحدة 8200",
          text: "وحدة 8200 تعتمد على خريجين علمانيين متعلمين تقنياً. مع الضغط لتجنيد الحريديم، يخشى المسؤولون أن إدخال آلاف الجنود الحريديم الأقل تعليماً تقنياً سيُربك بيئة الأداء العالي في 8200 التي تُشبه ثقافتها شركة تكنولوجيا أكثر من وحدة عسكرية.",
          sources: [{ name: "Times of Israel — Haredi Draft Impact", url: "https://www.timesofisrael.com/liveblog_entry/supreme-court-unanimously-rules-ultra-orthodox-military-draft-exemptions-unconstitutional/" }]
        }
      ]
    },
    {
      id: "netanya",
      name: "نتانيا",
      en: "NETANYA",
      type: "military",
      icon: "⚡",
      danger: 3,
      x: 116,
      y: 188,
      desc: "مقر ألوية المظليين وغولاني. أكبر تجمع لليهود الروس في إسرائيل — 40% من سكانها. تحمل تناقضاً هوياتياً بين روسيا وأوكرانيا.",
      social: {
        title: "المجتمع: مدينة الروس — هوية ممزّقة بين قارتين",
        body: "نتانيا تضم أكبر تجمع لليهود الروس في إسرائيل. 40% من سكانها. موجة هجرة التسعينات جلبت مليون شخص، غيّرت الديموغرافيا والسياسة الإسرائيلية.",
        tension: "تناقض الهوية الروسية-الإسرائيلية",
        tensionText: "بعد غزو أوكرانيا 2022، كثير من الإسرائيليين الروس لديهم أقارب في روسيا وأوكرانيا معاً. فرّ 20,000+ إسرائيلي-روسي لروسيا هرباً من التجنيد.",
        companies: []
      },
      assets: [
        { icon: "🪂", name: "35th Paratroopers Brigade HQ", sub: "أحد أعرق ألوية النخبة", detail: "لواء المظليين — القوة الضاربة الأمامية في العمليات البرية الكبرى. قاتل في غزة ولبنان وسيناء في كل الحروب." },
        { icon: "⚔", name: "Golani Brigade — Northern Garrison", sub: "גולני · من أشهر الألوية", detail: "لواء غولاني خاض أشرس المعارك الحضرية في خان يونس ورفح 2024. وحدة منه تتمركز قرب نتانيا." }
      ],
      stats: [
        { v: "230K", l: "السكان" },
        { v: "40%", l: "يهود روس" },
        { v: "محور شمال-وسط", l: "الموقع" }
      ],
      research: [
        {
          title: "موجة الهجرة الروسية — مليون شخص غيّروا إسرائيل",
          text: "بين 1990-2000، هاجر نحو مليون يهودي من الاتحاد السوفيتي السابق لإسرائيل — زيادة 20% في حجم الدولة في 10 سنوات. الموجة أنتجت حزب Yisrael Beiteinu بقيادة أفيغدور ليبرمان (روسي المولد) الذي أصبح قوة سياسية كبرى. الروس يصوّتون لأحزاب الأمن والاقتصاد وليس الأيديولوجيا الدينية.",
          sources: [
            { name: "Wikipedia — Soviet Aliyah", url: "https://en.wikipedia.org/wiki/Soviet_aliyah" },
            { name: "Pew Research — Russian Jews in Israel", url: "https://www.pewresearch.org/religion/2016/03/08/israels-religiously-divided-society/" }
          ]
        },
        {
          title: "الإسرائيليون الروس وحرب أوكرانيا — أزمة هوية",
          text: "بعد غزو روسيا لأوكرانيا فبراير 2022، وجد 1.2 مليون إسرائيلي من أصل روسي أنفسهم في مأزق: دولتهم تدعم أوكرانيا رسمياً، لكن كثيراً منهم لديهم أسرة في روسيا وتعاطف مع الموقف الروسي. إسرائيل تعاملت بحذر شديد — رفضت تسليح أوكرانيا خشية إغضاب روسيا التي تتحكم في سماء سوريا.",
          sources: [{ name: "Haaretz — Israeli Russians Ukraine War", url: "https://www.haaretz.com/israel-news/2022-02-28/ty-article/russian-speaking-israelis-divided-over-ukraine-war/00000180-8c57-d5d1-afb9-9d5be8a30000" }]
        },
        {
          title: "مجزرة فندق بارك نتانيا 2002 — الأسوأ في الانتفاضة",
          text: "في 27 مارس 2002 (ليلة عيد الفصح) فجّرت منفّذة انتحارية نفسها في فندق بارك بنتانيا خلال احتفال عيد الفصح. قُتل 30 مدنياً وجُرح 140. كان اليوم الأعلى في عدد الضحايا في الانتفاضة الثانية. الهجوم استفزّ إسرائيل لشنّ عملية 'الدرع الواقي' في رام الله ودخول مخيم جنين.",
          sources: [
            { name: "Wikipedia — Netanya Hotel Massacre", url: "https://en.wikipedia.org/wiki/Netanya_hotel_massacre" },
            { name: "Human Rights Watch — Operation Defensive Shield", url: "https://www.hrw.org/reports/2002/israel3/" }
          ]
        },
        {
          title: "لواء المظليين الإسرائيلي — التاريخ والحاضر",
          text: "اللواء 35 (المظليين) تأسس 1955 ويُعدّ من أعرق وأقوى وحدات الجيش. قاتل في سيناء 1956، حرب الأيام الستة 1967، أكتوبر 1973، لبنان 1982 و2006، غزة متعدد المرات. تدريبهم من الأشد قسوة — مسيرة 90 كم بالكامل كاختبار نهائي للانضمام.",
          sources: [{ name: "Wikipedia — Paratroopers Brigade Israel", url: "https://en.wikipedia.org/wiki/Paratroopers_Brigade_(Israel)" }]
        },
        {
          title: "المهاجرون الجدد من فرنسا — نتانيا 'لا بيتيت فرانس'",
          text: "نتانيا تستقطب أعداداً كبيرة من المهاجرين الفرنسيين — 10,000+ فرنسي هاجروا سنوياً منذ 2015. المدينة تُقدّم نفسها كالبديل الأهدأ والأرخص من تل أبيب. الأحياء الجديدة ذات الطابع الأوروبي جذبت طبقة وسطى فرنسية هرباً من الخوف من الإسلاموفوبيا والعنصرية في فرنسا.",
          sources: [
            { name: "Times of Israel — French Aliyah", url: "https://www.timesofisrael.com/why-french-jews-are-still-choosing-to-make-aliyah-to-israel/" },
            { name: "Haaretz — Netanya French Community", url: "https://www.haaretz.com/israel-news/2015-01-18/ty-article/in-netanya-the-little-france-of-israel/0000017f-da7d-d9aa-afff-fa7f59890000" }
          ]
        }
      ]
    }
  ];