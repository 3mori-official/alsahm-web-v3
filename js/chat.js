/* ==========================================================================
   مساعد السهم سوفت — شات بوت بدون أي API
   كل الإجابات متبنية من محتوى الموقع نفسه (الأسعار، الباقات، الفاتورة
   الإلكترونية، التركيب، الدعم، الأسئلة الشائعة). مفيش أي اختراع لمعلومة.
   ========================================================================== */
(function () {
  "use strict";

  var WA = "966554635042";
  var WA_TEXT = encodeURIComponent("مرحباً، عندي سؤال من موقع السهم سوفت");

  /* ---------- قاعدة المعرفة ---------- */
  var KB = [
    {
      id: "plans", q: "الباقات والأسعار",
      keys: ["الباقات", "الاسعار", "اسعار", "سعر", "بكام", "بكم", "كم", "باقه", "باقات", "تكلفه", "ثمن", "ترخيص", "اشتراك", "1500", "2500", "3500"],
      a: "عندنا تلات باقات، والترخيص بيتدفع <b>مرة واحدة</b> شامل التحديثات والدعم:\n" +
         "• <b>باقة المبيعات ونقاط البيع</b> — 1,500 ريال: كاشير، فاتورة إلكترونية، ربط مدى، تقارير (جهاز ومستخدم واحد).\n" +
         "• <b>باقة المبيعات والمخزون</b> — 2,500 ريال: كل اللي فوق + مخزون وموردين وميزان وجرد (جهازين).\n" +
         "• <b>الباقة الشاملة</b> — 3,500 ريال: كل اللي فوق + محاسبة وقيود وقوائم مالية وفروع وربط سحابي.\n" +
         "مفيش رسوم سنوية ومفيش تجديد إجباري، والترقية بفرق السعر بس.",
      link: ["pricing.html", "شوف جدول المقارنة كامل"],
      follow: ["cashier", "upgrade", "pay"]
    },
    {
      id: "cashier", q: "أسعار الكاشير",
      keys: ["اسعار الكاشير", "سعر الكاشير", "باقه المبيعات", "نقاط البيع", "الكاشير", "كاشير", "pos", "فاتوره", "كاشير سريع", "جهاز الكاشير"],
      a: "<b>باقة المبيعات ونقاط البيع بـ1,500 ريال</b> ترخيص مرة واحدة، وفيها: كاشير سريع على شاشة لمس، فاتورة إلكترونية للمرحلتين الأولى والثانية، ربط مدى من غير كتابة المبلغ مرتين، مبيعات ومرتجعات وطباعة إيصالات، طابعات وقارئ باركود، وتقارير مبيعات يومية وشهرية — لجهاز ومستخدم واحد.\n" +
         "سعر الأجهزة نفسها بيتحدد حسب الموديل والكمية، وبنبعت عرض سعر مكتوب قبل الشراء.",
      link: ["pos.html", "صفحة نقاط البيع"],
      follow: ["hardware", "einv", "install"]
    },
    {
      id: "einv", q: "الفاتورة الإلكترونية",
      keys: ["الفاتوره الالكترونيه", "فاتوره الكترونيه", "زاتكا", "zatca", "الهيئه", "الزكاه", "الضريبه", "الجمارك", "المرحله الثانيه", "المرحله الاولي", "qr", "رمز", "فاتوره"],
      a: "بنغطي <b>المرحلتين الأولى والثانية</b> من هيئة الزكاة والضريبة والجمارك:\n" +
         "• رمز QR على الفاتورة والإيصال، وحفظ إلكتروني وأرشفة لكل فاتورة.\n" +
         "• المرحلة الثانية: الفاتورة بتتبعت لمنصة فاتورة لوحدها وبتستلم رد الاعتماد، مع التوقيع الرقمي والرمز المشفر ومتابعة حالة كل فاتورة وإشعارات دائن ومدين للمرتجعات.\n" +
         "• لو النت قطع: الفاتورة بتتحفظ محلياً والبيع بيكمل، وبتتبعت أول ما الاتصال يرجع.\n" +
         "• التسجيل والربط بنعمله معاك خطوة بخطوة (تسجيل الجهاز، شهادة الامتثال، ثم التشغيل الفعلي).\n" +
         "المرحلتان مدعومتان في <b>الباقات التلاتة</b>، مش في أعلى باقة بس.",
      link: ["e-invoicing.html", "دليل الفاتورة الإلكترونية"],
      follow: ["plans", "install", "local"]
    },
    {
      id: "local", q: "الفرق بين المحلية والسحابية",
      keys: ["المحليه", "السحابيه", "محلي", "سحابي", "سحابه", "الفرق بين", "انترنت", "نت", "اونلاين"],
      a: "<b>المحلية:</b> بتشتغل على جهازك وشبكة المحل من غير إنترنت — الكاشير والبيع شغالين عادي.\n" +
         "<b>السحابية:</b> بتفتح من أي مكان (لابتوب أو موبايل) وتتابع منها فروعك وتقاريرك.\n" +
         "<b>الباقة الشاملة</b> بتجمع الاتنين مع بعض، وفي خيار اشتراك سحابي لمن يفضّل إدارة أعماله سحابياً.",
      link: ["erp.html", "صفحة الباقة الشاملة"],
      follow: ["mobile", "branches", "backup"]
    },
    {
      id: "inventory", q: "المخزون والمستودعات",
      keys: ["باقه المخزون", "سعر المخزون", "المبيعات والمخزون", "المخزون", "مخزون", "مستودع", "مستودعات", "اصناف", "جرد", "موردين", "مورد", "تنبيهات", "باركود"],
      a: "باقة المبيعات والمخزون (2,500 ريال) فيها: إدارة المخزون والمستودعات، الموردين وفواتير المشتريات ومردوداتها، تنبيهات نقص المخزون وتواريخ الصلاحية، دعم الميزان الإلكتروني، جرد دوري وآلي وطباعة باركود، وتقارير حركة الأصناف وأرباح المنتجات — لجهازين أو مستخدمين على نفس الشبكة.",
      link: ["inventory.html", "صفحة المخزون"],
      follow: ["plans", "hardware", "cashier"]
    },
    {
      id: "accounting", q: "المحاسبة والحسابات",
      keys: ["المحاسبه", "محاسبه", "حسابات", "قيود", "دليل الحسابات", "ميزان مراجعه", "قائمه الدخل", "الارباح", "الخسائر", "سندات", "ضريبه القيمه المضافه"],
      a: "المحاسبة في <b>الباقة الشاملة (3,500 ريال)</b>: دليل حسابات وقيود يومية، عملاء وموردين وسندات قبض وصرف، ميزان مراجعة وقائمة دخل وأرباح وخسائر، مع ربط المخزون والمبيعات في نظام واحد، وتعدد فروع ومراكز تكلفة وصلاحيات متقدمة.",
      link: ["accounting.html", "صفحة المحاسبة"],
      follow: ["erp", "partners", "branches"]
    },
    {
      id: "erp", q: "الباقة الشاملة",
      keys: ["سعر الشامله", "الباقه الشامله", "الشامله", "erp", "متكامل", "كل الانظمه", "الباقه الكبيره"],
      a: "<b>الباقة الشاملة بـ3,500 ريال</b> = باقة المبيعات + المخزون + المحاسبة، وزيادة: ربط سحابي ومحلي للمتابعة عن بُعد، صلاحيات متقدمة وتعدد فروع ومراكز تكلفة، أجهزة ومستخدمين متعددين، وأولوية قصوى في الدعم والاستشارات.",
      link: ["erp.html", "صفحة الباقة الشاملة"],
      follow: ["plans", "accounting", "branches"]
    },
    {
      id: "hardware", q: "الأجهزة والملحقات",
      keys: ["الاجهزه", "اجهزه", "جهاز", "طابعه", "طابعات", "ميزان", "قارئ باركود", "درج", "مدي", "شاشه لمس", "ورق كاشير", "ملحقات", "هاردوير"],
      a: "بنوفّر الأجهزة والملحقات مع البرنامج: جهاز كاشير بشاشة لمس ودرج نقدي، طابعة فواتير حرارية، ميزان إلكتروني للخضار والعطارة، قارئ باركود، جهاز مدى، وورق كاشير ومستلزمات.\n" +
         "بنورّد الجهاز ونظبّطه ونربطه بالنظام في نفس الزيارة.\n" +
         "<b>أسعار الأجهزة بتتحدد حسب الموديل والكمية</b> — ابعت احتياجك وبنبعتلك عرض سعر مكتوب.",
      link: ["pricing.html#hardware", "الأجهزة والملحقات"],
      follow: ["cashier", "install", "contact"]
    },
    {
      id: "install", q: "التركيب والتدريب",
      keys: ["التركيب", "تركيب", "تنصيب", "تدريب", "بتركب", "بتشتغل علي جهازي", "زياره"],
      a: "التركيب بيتم بزيارة: بنحدد موعد، نظبّط الأصناف والأسعار والصلاحيات، نربط مدى والطابعة والميزان، ونجرّب فاتورة كاملة معاك قبل ما نسيبك.\n" +
         "التدريب الأولي الكامل لفريق العمل <b>جزء من الترخيص</b>، وأول أسبوع تشغيل إحنا معاك على واتساب.\n" +
         "وقبل التركيب بنفحص جهازك وطابعتك والباركود، وبنقولك بصراحة لو محتاج تغيير.\n" +
         "سعر التركيب بيتحدد حسب النشاط والمسافة، وبنقولك الرقم كامل قبل ما تدفع حاجة.",
      link: ["contact.html", "اطلب زيارة تركيب"],
      follow: ["hardware", "support", "trial"]
    },
    {
      id: "support", q: "الدعم الفني",
      keys: ["الدعم", "دعم", "صيانه", "مشكله", "مشاكل", "مساعده", "واتساب الدعم", "وقت العمل"],
      a: "الدعم الفني على واتساب في وقت العمل، والتدريب الأولي داخل الترخيص.\n" +
         "<b>الباقة الشاملة</b> ليها أولوية قصوى في الدعم والاستشارات.\n" +
         "الرقم: 0554 635 042 — وفيه كمان 0557 745 652.",
      link: ["contact.html", "صفحة التواصل"],
      follow: ["install", "backup", "contact"]
    },
    {
      id: "backup", q: "النسخ الاحتياطي",
      keys: ["النسخ الاحتياطي", "نسخه احتياطيه", "باك اب", "backup", "فقدان البيانات", "البيانات"],
      a: "نسخ احتياطي <b>آلي محلي</b> في كل الباقات، وفي <b>الباقة الشاملة</b> نسخة سحابية كمان — عشان ما تفقدش بياناتك لو الجهاز باظ.",
      follow: ["local", "support", "upgrade"]
    },
    {
      id: "mobile", q: "الموبايل والتقارير عن بُعد",
      keys: ["الموبايل", "موبايل", "جوال", "تابلت", "من بره", "عن بعد", "لابتوب", "تطبيق"],
      a: "<b>النسخة السحابية</b> بتفتح من المتصفح على اللابتوب والموبايل لمتابعة التقارير. الكاشير نفسه بيشتغل على جهاز الكاشير.\n" +
         "الربط السحابي للمتابعة عن بُعد موجود في <b>الباقة الشاملة</b>.",
      follow: ["local", "erp", "plans"]
    },
    {
      id: "branches", q: "الفروع والصلاحيات",
      keys: ["الفروع", "فرع", "فروع", "مراكز التكلفه", "الصلاحيات", "مستخدمين", "مستخدم", "اجهزه متعدده"],
      a: "<b>تعدد الفروع ومراكز التكلفة والصلاحيات المتقدمة</b> في الباقة الشاملة، وكل فرع بحسابه وصلاحياته.\n" +
         "عدد الأجهزة: باقة المبيعات جهاز ومستخدم واحد، باقة المخزون جهازين أو مستخدمين على نفس الشبكة، والشاملة أجهزة ومستخدمين متعددين.\n" +
         "لو غيّرت جهاز أو زودت فرع: بننقل البيانات للجهاز الجديد ونظبّط الترخيص على الفرع الجديد.",
      follow: ["erp", "upgrade", "plans"]
    },
    {
      id: "upgrade", q: "الترقية بين الباقات",
      keys: ["ترقيه", "ارقي", "اطلع لباقه", "اغير الباقه", "زياده الباقه", "ترقيه"],
      a: "الترقية من باقة لباقة في أي وقت <b>بفرق السعر بس</b>، وكل بياناتك وأصنافك وتقاريرك بتفضل زي ما هي من غير فقدان.",
      link: ["pricing.html", "الباقات"],
      follow: ["plans", "pay", "branches"]
    },
    {
      id: "pay", q: "الدفع والأقساط",
      keys: ["الدفع", "اقساط", "تقسيط", "فيزا", "تحويل", "ادفع", "طريقه الدفع", "رسوم سنويه", "تجديد"],
      a: "الترخيص بيتدفع <b>مرة واحدة</b> — مفيش رسوم إضافية بعد الشراء ومفيش تجديد سنوي إجباري على الترخيص المحلي.\n" +
         "اتفاق الدفع أو الأقساط بيتحدد مع المبيعات حسب حجم الطلب — كلّمنا على واتساب ونشوف المناسب.\n" +
         "سعر التركيب والأجهزة والملحقات بيتحدد حسب النشاط والمسافة، وبنقولك الرقم كامل قبل ما تدفع حاجة.",
      follow: ["plans", "contact", "hardware"]
    },
    {
      id: "trial", q: "نسخة تجريبية",
      keys: ["تجريبيه", "نسخه تجريبيه", "ديمو", "اجرب", "تجربه", "demo"],
      a: "تقدر تطلب نسخة تجريبية من صفحة التواصل: بتكتب الاسم والجوال والنشاط والباقة اللي تهمك، وبنرد عليك — أو كلّمنا على واتساب على طول وبنرتبها.",
      link: ["contact.html", "اطلب نسخة تجريبية"],
      follow: ["contact", "plans", "install"]
    },
    {
      id: "contact", q: "كلم حد من الفريق",
      keys: ["كلم", "اكلم", "اتواصل", "تواصل", "رقم", "تليفون", "هاتف", "اتصال", "مبيعات", "العنوان", "فين", "المكتب", "الطائف"],
      a: "إحنا في <b>الطائف — الشهداء الشمالية — شارع 25</b>.\n" +
         "واتساب/اتصال: <b>0554 635 042</b> و <b>0557 745 652</b>، والإيميل info@alsahmsoft.com.\n" +
         "أو ابعت طلبك من صفحة التواصل ونرد عليك.",
      link: ["contact.html", "صفحة التواصل"],
      follow: ["trial", "support", "company"]
    },
    {
      id: "company", q: "عن السهم سوفت",
      keys: ["السهم سوفت", "الشركه", "مين انتو", "مين انتم", "من 2014", "تاريخ", "وكيل", "علم الويب"],
      a: "السهم سوفت: برامج محاسبية وإدارية ونقاط بيع، <b>في السوق السعودي منذ 2014</b>، مقرها الطائف.\n" +
         "الوكيل الرئيسي: مؤسسة علم الويب لتقنية المعلومات.\n" +
         "بنقدّم ترخيص يُدفع مرة واحدة، وأجهزة وتركيب ودعم على واتساب.",
      link: ["about.html", "عن السهم سوفت"],
      follow: ["contact", "plans", "sectors"]
    },
    {
      id: "sectors", q: "القطاعات اللي تخدمونها",
      keys: ["القطاعات", "قطاع", "نشاط", "تموينات", "كافيه", "مطعم", "صيدليه", "خضار", "عطاره", "مخبز", "حلويات", "صالون", "مغسله", "مصنع", "توزيع", "جملة", "تجزئه"],
      a: "بنخدم 9 قطاعات: تموينات وبقالات، تجزئة وجملة، خضار وعطارة، كافيهات ومطاعم، مخابز وحلويات، صيدليات، صالونات ومغاسل، مصانع صغيرة، وتوزيع ومندوبين — كل نشاط بلغته ومصطلحاته.",
      link: ["sectors.html", "القطاعات"],
      follow: ["plans", "cashier", "contact"]
    },
    {
      id: "partners", q: "برنامج الشركاء للمحاسبين",
      keys: ["الشركاء", "شريك", "المحاسبين", "مكتب محاسبه", "مراجعه", "عموله", "احاله"],
      a: "برنامج الشركاء للمحاسبين ومكاتب المراجعة: <b>عمولة إحالة معلنة</b> وخصم لعملائك، ودعم فني من فريقنا لعملاءك — إحنا اللي بنتابعهم.",
      link: ["partners.html", "برنامج الشركاء"],
      follow: ["accounting", "contact", "plans"]
    },
    {
      id: "compare", q: "الفرق بينكم وبين الأنظمة التانية",
      keys: ["مقارنه", "الفرق بينكم", "وافق", "قيود", "دفتره", "انظمه تانيه", "بديل", "ليه اختاركم"],
      a: "في صفحة مقارنة الأنظمة بنقارن بصراحة مع واقِق وقيود ودفترة: طريقة الدفع (ترخيص مرة واحدة مقابل اشتراك)، الأجهزة، التركيب، الدعم، والفاتورة الإلكترونية.\n" +
         "الخلاصة: ترخيص يُدفع مرة واحدة، أجهزة وتركيب من نفس المكان، ودعم على واتساب.",
      link: ["compare.html", "صفحة المقارنة"],
      follow: ["plans", "pay", "support"]
    },
    {
      id: "integrations", q: "التكاملات",
      keys: ["تكامل", "التكاملات", "سله", "زد", "تابي", "tabby", "sic", "apple pay", "مدي", "الربط مع"],
      a: "متاح الربط مع: <b>مدى، سلة، زد، تابي، SIC Pay</b> — وبنركّبها ونربطها على أجهزتك في المحل.\n" +
         "والنظام بيدعم متطلبات هيئة الزكاة والضريبة والجمارك (ZATCA) للمرحلتين.",
      follow: ["einv", "hardware", "cashier"]
    }
  ];

  var GREET = ["السلام", "اهلا", "هاي", "هلا", "مرحبا", "صباح", "مساء", "هاي", "hi", "hello", "ازيك", "عامل ايه"];
  var THANKS = ["شكرا", "مشكور", "تسلم", "جزاك", "thanks", "thank"];

  /* ---------- تطبيع النص العربي ---------- */
  function norm(s) {
    if (!s) return "";
    s = String(s);
    s = s.replace(/[\u0617-\u061A\u064B-\u0652\u0670\u06D6-\u06ED]/g, ""); // تشكيل
    s = s.replace(/\u0640/g, "");                                        // تطويل
    s = s.replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه");
    s = s.replace(/[^\w\u0600-\u06FF0-9]+/g, " ");
    s = s.replace(/\s+/g, " ").trim().toLowerCase();
    return s;
  }

  /* ---------- المطابقة ---------- */
  function match(raw) {
    var qn = norm(raw);
    if (!qn) return null;
    var tokens = qn.split(" ");

    if (qn.length <= 24) {
      for (var g = 0; g < GREET.length; g++) {
        if (tokens.indexOf(norm(GREET[g])) >= 0) return { id: "greet" };
      }
      for (var t = 0; t < THANKS.length; t++) {
        if (tokens.indexOf(norm(THANKS[t])) >= 0) return { id: "thanks" };
      }
    }

    var best = null, bestScore = 0;
    KB.forEach(function (entry) {
      var s = 0;
      entry.keys.forEach(function (k) {
        var nk = norm(k);
        if (!nk) return;
        if (nk.indexOf(" ") >= 0) { if (qn.indexOf(nk) >= 0) s += 2.4; }
        else if (tokens.indexOf(nk) >= 0) s += 1.6;
        else if (nk.length >= 4 && qn.indexOf(nk) >= 0) s += 0.9;
      });
      if (norm(entry.q) === qn) s += 3;
      if (s > bestScore) { bestScore = s; best = entry; }
    });
    return bestScore > 0 ? best : null;
  }

  function byId(id) {
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i];
    return null;
  }

  /* ---------- عناصر الواجهة ---------- */
  var wrap = document.getElementById("chatWidget");
  if (!wrap) return;
  var btn = document.getElementById("chatBtn");
  var panel = document.getElementById("chatPanel");
  var logEl = document.getElementById("chatLog");
  var form = document.getElementById("chatForm");
  var input = document.getElementById("chatInput");
  var closeBtn = document.getElementById("chatClose");
  var isOpen = false;
  var lastFocus = null;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function scrollEnd() { logEl.scrollTop = logEl.scrollHeight; }

  function botMsg(entry) {
    var m = el("div", "chatw-msg bot");
    var html = entry.a.replace(/\n/g, "<br>");
    if (entry.link) {
      html += '<br><a href="' + entry.link[0] + '">' + entry.link[1] + " ←</a>";
    }
    m.innerHTML = html;

    if (entry.follow && entry.follow.length) {
      var chips = el("div", "chatw-chips");
      entry.follow.forEach(function (id) {
        var f = byId(id);
        if (!f) return;
        var c = el("button", "chatw-chip", f.q);
        c.type = "button";
        c.addEventListener("click", function () { ask(f.q); });
        chips.appendChild(c);
      });
      m.appendChild(chips);
    }
    logEl.appendChild(m);
    scrollEnd();
  }

  function fallbackMsg() {
    var m = el("div", "chatw-msg bot");
    m.innerHTML = "مش متأكد من دي — تحب أكلمك بواحد من الفريق؟";
    var acts = el("div", "chatw-acts");
    var wa = el("a", "chatw-act wa",
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.2-.9s-3.5-3.4-3.6-3.6c-.1-.2-.9-1.3-.9-2.4s.6-1.7.8-1.9c.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.2 1.6 1.9 1.1.9 1.4.9 1.6 1 .2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.1.1.6-.1 1.2Z"/></svg>' +
      "واتساب 0554 635 042");
    wa.href = "https://wa.me/" + WA + "?text=" + WA_TEXT;
    wa.target = "_blank";
    wa.rel = "noopener";
    var tel = el("a", "chatw-act tel",
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>' +
      "اتصال");
    tel.href = "tel:+966554635042";
    acts.appendChild(wa);
    acts.appendChild(tel);
    m.appendChild(acts);
    logEl.appendChild(m);
    scrollEnd();
  }

  function reply(raw) {
    var hit = match(raw);
    if (!hit) { fallbackMsg(); return; }
    if (hit.id === "greet") {
      var m = el("div", "chatw-msg bot");
      m.innerHTML = "أهلاً وسهلاً 👋 أسألني عن الأنظمة، الباقات، الفاتورة الإلكترونية، أو التركيب.";
      logEl.appendChild(m);
      scrollEnd();
      return;
    }
    if (hit.id === "thanks") {
      var t = el("div", "chatw-msg bot");
      t.innerHTML = "العفو — تحت أمرك في أي وقت. لو حبيت كلّمنا على واتساب 0554 635 042.";
      logEl.appendChild(t);
      scrollEnd();
      return;
    }
    botMsg(hit);
  }

  function ask(text) {
    var q = String(text || "").trim();
    if (!q) return;
    var me = el("div", "chatw-msg me");
    me.textContent = q;
    logEl.appendChild(me);
    scrollEnd();
    var typing = el("div", "chatw-msg bot chatw-typing", "<span></span><span></span><span></span>");
    logEl.appendChild(typing);
    scrollEnd();
    setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      reply(q);
    }, 420);
  }

  /* ---------- الترحيب + الأزرار السريعة ---------- */
  var welcome = el("div", "chatw-msg bot");
  welcome.innerHTML = "أهلاً 👋 أنا مساعد السهم سوفت. أسألني عن الأنظمة، الباقات، الفاتورة الإلكترونية، أو التركيب.";
  logEl.appendChild(welcome);

  var quick = el("div", "chatw-chips");
  ["plans", "einv", "local", "cashier", "contact"].forEach(function (id) {
    var f = byId(id);
    if (!f) return;
    var c = el("button", "chatw-chip", f.q);
    c.type = "button";
    c.addEventListener("click", function () { ask(f.q); });
    quick.appendChild(c);
  });
  logEl.appendChild(quick);

  /* ---------- الفتح والإغلاق ---------- */
  function openChat() {
    if (isOpen) return;
    isOpen = true;
    hideTeaser();
    lastFocus = document.activeElement;
    wrap.setAttribute("data-open", "true");
    panel.setAttribute("data-open", "true");
    panel.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "إغلاق المحادثة");
    setTimeout(function () { if (input) input.focus(); }, 60);
  }

  function closeChat() {
    if (!isOpen) return;
    isOpen = false;
    wrap.setAttribute("data-open", "false");
    panel.setAttribute("data-open", "false");
    panel.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "مساعد السهم سوفت — افتح المحادثة");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- التيزر: لا يفتح قبل أن يقرأ الزائر الصفحة ----------
     القاعدة: لا يظهر تلقائيًا إلا بعد 9 ثوانٍ بلا تمرير، ويُلغى نهائيًا في الجلسة
     عند أول تمرير. ولا يفتح تلقائيًا على صفحة أول شاشة فيها جدول.
     النقطة على الزر تبقى، والتيزر يفتح بالمرور أو التركيز على الزر. */
  var teaser = document.getElementById("chatTeaser");
  var teaserClose = document.getElementById("chatTeaserClose");
  var TEASER_DELAY = 9000;
  var NO_AUTO_TEASER = ["pricing.html", "compare-qoyod.html", "compare.html"];

  function pageName() {
    var p = location.pathname.split("/").pop();
    return p || "index.html";
  }

  function hideTeaser() {
    if (!teaser) return;
    teaser.setAttribute("data-show", "false");
  }

  function showTeaser(pop) {
    if (!teaser || isOpen) return;
    teaser.setAttribute("data-show", "true");
    if (pop) {
      wrap.setAttribute("data-pop", "true");
      setTimeout(function () { wrap.setAttribute("data-pop", "false"); }, 700);
    }
  }

  if (teaser) {
    var dismissed = false;
    try { dismissed = sessionStorage.getItem("alsahm-chat-teaser") === "dismissed"; } catch (e) {}
    var autoAllowed = !dismissed && window.innerWidth > 767 && NO_AUTO_TEASER.indexOf(pageName()) < 0;
    var teaserTimer = null;

    if (autoAllowed && window.scrollY < 40) {
      teaserTimer = setTimeout(function () {
        teaserTimer = null;
        if (isOpen || teaser.getAttribute("data-show") === "true") return;
        if (window.scrollY >= 40) return;
        if (document.querySelector('.mega[data-open="true"]')) return;
        showTeaser(true);
      }, TEASER_DELAY);
    }

    if (teaserClose) {
      teaserClose.addEventListener("click", function () {
        hideTeaser();
        try { sessionStorage.setItem("alsahm-chat-teaser", "dismissed"); } catch (e) {}
      });
    }
    Array.prototype.forEach.call(teaser.querySelectorAll("[data-chat-q]"), function (b) {
      b.addEventListener("click", function () {
        hideTeaser();
        openChat();
        ask(b.getAttribute("data-chat-q"));
      });
    });

    // المرور على الزر أو التركيز عليه: الزائر طلب الدعوة بنفسه
    btn.addEventListener("pointerenter", function () { showTeaser(false); });
    btn.addEventListener("focus", function () { showTeaser(false); });
  }

  document.addEventListener("alsahm:menu", function (e) {
    if (e.detail && e.detail.open) hideTeaser();
  });

  // التمرير يعني أن الزائر بدأ يقرأ: يُلغى الظهور التلقائي للجلسة كلها
  window.addEventListener("scroll", function () {
    if (window.scrollY < 40) return;
    if (teaserTimer) { clearTimeout(teaserTimer); teaserTimer = null; }
    if (teaser && teaser.getAttribute("data-show") === "true") hideTeaser();
    try { sessionStorage.setItem("alsahm-chat-teaser", "dismissed"); } catch (e) {}
  }, { passive: true });

  btn.addEventListener("click", function () { if (isOpen) closeChat(); else openChat(); });
  if (closeBtn) closeBtn.addEventListener("click", closeChat);

  document.addEventListener("keydown", function (e) {
    if (!isOpen) return;
    if (e.key === "Escape") { closeChat(); return; }
    if (e.key === "Tab") {
      var items = panel.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value;
      input.value = "";
      ask(v);
    });
  }
})();
