/* Ahmed Elrefaie — bilingual copy (EN / AR) */
(function () {
  'use strict';
  var S = {};

  S.en = {
    "skip": "Skip to content",
    "nav.work": "Work", "nav.experience": "Experience", "nav.process": "Process",
    "nav.contact": "Contact", "nav.cv": "CV",
    "hero.eyebrow": "Ahmed Elrefaie — Oracle APEX Developer, Cairo",
    "hero.title": "Systems built<br><em>row by row.</em>",
    "hero.lede": "I build enterprise systems on Oracle APEX and PL/SQL: secure screens, tuned queries and integrations that keep business data moving.",
    "stat.1": "years building", "stat.2": "years in APEX", "stat.3": "systems shipped", "stat.4": "Oracle certs",
    "hero.ctaWork": "See the work", "hero.ctaCv": "Download CV",
    "hero.dimTop": "W 420 px · 12 cols", "hero.dimSide": "H 525 px · 15 rows",
    "hero.a1": "row 04 · profile", "hero.a2": "row 09 · experience", "hero.a3": "row 13 · projects",
    "hero.caption": "Move the cursor over the grid — the cells scatter, then reassemble",
    "ticker": "SELECT * FROM ahmed WHERE status = 'available';\u00a0\u00a0ORACLE APEX\u00a0\u00a0PL/SQL\u00a0\u00a0REST APIS\u00a0\u00a0JASPER REPORTS\u00a0\u00a0ETA E-INVOICING\u00a0\u00a06+ YEARS\u00a0\u00a0CAIRO, EG",
    "work.label": "Selected work", "work.h2": "Work that <em>shipped.</em>", "work.note": "Drag the strip",
    "c1.type": "Enterprise archiving", "c1.title": "Archiving System",
    "c1.desc": "A document archiving platform that indexes, secures and speeds up retrieval of corporate records.",
    "c2.type": "Tasks & alerts", "c2.title": "TODO_TASKS",
    "c2.desc": "A task platform with real-time notifications, deadline tracking and reminders, with WhatsApp and email alerts.",
    "c3.type": "Utilities / workflow", "c3.title": "DTP for Water Companies",
    "c3.desc": "A digital transformation system for water utilities: workflow mapping, operations data and reporting.",
    "c4.type": "Workshop operations", "c4.title": "Car Care System",
    "c4.desc": "A workshop management system for vehicle maintenance workflows, with printed job reports.",
    "c5.type": "Support ticketing", "c5.title": "TTS Ticket System",
    "c5.desc": "A ticketing system to create, assign and track support tickets.",
    "c6.type": "Tax integration", "c6.title": "ETA E-Invoicing",
    "c6.desc": "Connected enterprise systems to the Egyptian Tax Authority e-invoicing platform: electronic invoice submission and tax reporting.",
    "exp.label": "Experience", "exp.title": "Where the systems <em>were built.</em>",
    "e1.d1": "Jan 2025", "e1.d2": "Present", "e1.role": "Oracle APEX Developer", "e1.place": "Cairo, Egypt",
    "e1.b1": "Built enterprise web applications with Oracle APEX and PL/SQL.",
    "e1.b2": "Automated real-time notifications and transactional alerts through Green API (WhatsApp) and SMTP.",
    "e1.b3": "Built core subsystems: Admin, ToDo Task, Evaluation, Archiving, HR and Booking.",
    "e1.b4": "Integrated systems with the Egyptian Tax Authority e-invoicing platform.",
    "e2.d1": "Sep 2024", "e2.d2": "Dec 2024", "e2.role": "Oracle APEX & Database Developer", "e2.place": "Cairo, Egypt",
    "e2.b1": "Developed secure Oracle APEX applications for core insurance operations and reporting dashboards.",
    "e2.b2": "Administered enterprise Oracle databases: security, roles, object permissions and availability.",
    "e2.b3": "Implemented an RMAN backup and recovery strategy with periodic restore testing.",
    "e2.b4": "Integrated distributed systems using secure REST APIs and database links.",
    "e3.d1": "May 2021", "e3.d2": "Oct 2023", "e3.role": "Freelance Web Developer", "e3.company": "Self-employed", "e3.place": "Egypt",
    "e3.b1": "Built and delivered web applications for clients, from the front end through back-end logic.",
    "e3.b2": "Worked across HTML, CSS and JavaScript on the front end, and server-side logic on the back end.",
    "e4.d1": "May 2020", "e4.d2": "May 2021", "e4.role": "Frontend Web Developer", "e4.place": "El Mansoura, Egypt",
    "e4.b1": "Developed responsive, cross-browser web interfaces using HTML, CSS and JavaScript.",
    "e4.b2": "Improved UI layout and user experience across web applications.",
    "side.creds": "Credentials", "side.tools": "Toolbox",
    "cred.1": "Oracle APEX Cloud Developer Certified Professional", "cred.1m": "Oracle University · May 2025",
    "cred.oci": "Oracle Cloud Infrastructure 2025 Certified Foundations Associate", "cred.ocim": "Oracle University · Sep 2025",
    "cred.2": "Oracle Cloud Infrastructure 2025 AI Foundations Associate", "cred.2m": "Oracle University · Sep 2025",
    "cred.5": "Advanced ITI Training Tracks", "cred.5m": "Software Engineering · SQL Server · C# · Entity Framework · ASP.NET MVC",
    "cred.6": "New Horizons", "cred.6m": "Java SE and Android Native Application Development",
    "cert.hint": "View",
    "cred.3": "Oracle APEX Developer Advanced Diploma", "cred.3m": "Space Code Academy · Aug 2025",
    "cred.4": "BSc Computers & Information — Computer Science", "cred.4m": "Mansoura University · 2020",
    "process.label": "How I work", "process.title": "From a business rule <em>to a running screen.</em>",
    "s1.t": "Discovery",
    "s1.d": "Read the workflow before touching the schema. Who uses the system, what they do today, where the handoffs and delays are.",
    "s2.t": "Build on Oracle APEX",
    "s2.d": "Tables and PL/SQL packages first, then role-based screens, interactive reports and dashboards — inside APEX so the team can maintain it.",
    "s3.t": "Integrate",
    "s3.d": "Connect the system to what surrounds it: the ETA e-invoicing platform, REST APIs, database links, WhatsApp and email alerts.",
    "s4.t": "Deploy & tune",
    "s4.d": "Execution plans, indexes and query tuning on the screens people actually use. RMAN backups with restore tests, then a clean handover.",
    "contact.label": "Contact", "contact.h2": "Available <em>for work.</em>",
    "spec.1": "Oracle APEX Developer · Cairo, EG", "spec.2": "6 delivered", "spec.3": "available for work", "spec.4": "6+ total · 3+ in APEX",
    "contact.lede": "Open to full-time Oracle APEX roles and contract builds, in Cairo or remote. Tell me what the system has to do and I'll tell you how I'd build it.",
    "contact.wa": "WhatsApp", "contact.cv": "Download CV",
    "foot.city": "Cairo, Egypt", "foot.top": "Back to top ↑",
    "status.available": "Available for work", "sb.cv": "Download CV",
    "clock": "CAIRO", "title": "Ahmed Elrefaie — Oracle APEX Developer"
  };

  S.ar = {
    "skip": "تخطَّ إلى المحتوى",
    "nav.work": "الأعمال", "nav.experience": "الخبرة", "nav.process": "طريقة العمل",
    "nav.contact": "تواصل", "nav.cv": "CV",
    "hero.eyebrow": "أحمد الرفاعي — مطوّر Oracle APEX، القاهرة",
    "hero.title": "أنظمة مبنية<br><em>صفّ ورا صف.</em>",
    "hero.lede": "أبني أنظمة مؤسسية على Oracle APEX وPL/SQL: شاشات آمنة، استعلامات مضبوطة، وتكاملات تُبقي بيانات العمل في حركة.",
    "stat.1": "سنوات في البناء", "stat.2": "سنوات في APEX", "stat.3": "أنظمة تم تسليمها", "stat.4": "شهادات Oracle",
    "hero.ctaWork": "شوف الأعمال", "hero.ctaCv": "تحميل الـCV",
    "hero.dimTop": "العرض 420 px · 12 عمود", "hero.dimSide": "الارتفاع 525 px · 15 صف",
    "hero.a1": "صف 04 · الملف", "hero.a2": "صف 09 · الخبرة", "hero.a3": "صف 13 · المشاريع",
    "hero.caption": "حرّك المؤشر على الشبكة — الخلايا تتطاير ثم ترجع تتجمع",
    "ticker": "SELECT * FROM ahmed WHERE status = 'available';\u00a0\u00a0Oracle APEX\u00a0\u00a0PL/SQL\u00a0\u00a0REST APIs\u00a0\u00a0Jasper Reports\u00a0\u00a0الفاتورة الإلكترونية\u00a0\u00a0+6 سنوات\u00a0\u00a0القاهرة، مصر",
    "work.label": "أعمال مختارة", "work.h2": "أعمال تم <em>تسليمها.</em>", "work.note": "اسحب الشريط",
    "c1.type": "أرشفة مؤسسية", "c1.title": "نظام الأرشفة الإلكترونية",
    "c1.desc": "منصة أرشفة مستندات تفهرس وتؤمّن وتسرّع استرجاع سجلات الشركة.",
    "c2.type": "مهام وتنبيهات", "c2.title": "نظام TODO_TASKS",
    "c2.desc": "منصة مهام بإشعارات فورية وتتبع للمواعيد النهائية وتنبيهات، مع رسائل واتساب وبريد إلكتروني.",
    "c3.type": "مرافق ودورات عمل", "c3.title": "منظومة التحول الرقمي لشركات المياه",
    "c3.desc": "نظام تحول رقمي لشركات المياه: رسم دورات العمل وبيانات التشغيل والتقارير.",
    "c4.type": "تشغيل ورش", "c4.title": "نظام Car Care",
    "c4.desc": "نظام إدارة ورشة لصيانة السيارات ودورات العمل، مع تقارير مطبوعة.",
    "c5.type": "تذاكر دعم", "c5.title": "نظام التذاكر TTS",
    "c5.desc": "نظام لإنشاء وإسناد وتتبع تذاكر الدعم الفني.",
    "c6.type": "تكامل ضريبي", "c6.title": "تكامل الفاتورة الإلكترونية ETA",
    "c6.desc": "ربط الأنظمة المؤسسية بمنصة الفاتورة الإلكترونية لمصلحة الضرائب المصرية: إرسال الفواتير والتقارير الضريبية.",
    "exp.label": "الخبرة", "exp.title": "أين بُنيت <em>الأنظمة.</em>",
    "e1.d1": "يناير 2025", "e1.d2": "حتى الآن", "e1.role": "مطوّر Oracle APEX", "e1.place": "القاهرة، مصر",
    "e1.b1": "بناء تطبيقات ويب مؤسسية بـ Oracle APEX وPL/SQL.",
    "e1.b2": "أتمتة إشعارات الأعمال والتنبيهات الفورية عبر Green API (واتساب) وSMTP.",
    "e1.b3": "بناء أنظمة فرعية أساسية: الإدارة، المهام، التقييم، الأرشفة، الموارد البشرية، الحجوزات.",
    "e1.b4": "التكامل مع منصة الفاتورة الإلكترونية لمصلحة الضرائب المصرية.",
    "e2.d1": "سبتمبر 2024", "e2.d2": "ديسمبر 2024", "e2.role": "مطوّر Oracle APEX وقواعد بيانات", "e2.place": "القاهرة، مصر",
    "e2.b1": "تطوير تطبيقات Oracle APEX آمنة لعمليات التأمين الأساسية ولوحات التقارير.",
    "e2.b2": "إدارة قواعد بيانات Oracle: الأمان والأدوار والصلاحيات ومراقبة التوافر.",
    "e2.b3": "تنفيذ استراتيجية نسخ احتياطي واسترجاع بـ RMAN مع اختبارات استرجاع دورية.",
    "e2.b4": "تكامل الأنظمة الموزعة عبر REST APIs آمنة وdatabase links.",
    "e3.d1": "مايو 2021", "e3.d2": "أكتوبر 2023", "e3.role": "مطوّر ويب حر", "e3.company": "عمل حر", "e3.place": "مصر",
    "e3.b1": "بناء وتسليم تطبيقات ويب للعملاء من الواجهة الأمامية إلى منطق الخادم.",
    "e3.b2": "العمل بـ HTML وCSS وJavaScript في الواجهة، ومنطق الخادم في الخلفية.",
    "e4.d1": "مايو 2020", "e4.d2": "مايو 2021", "e4.role": "مطوّر واجهات أمامية", "e4.place": "المنصورة، مصر",
    "e4.b1": "تطوير واجهات ويب متجاوبة ومتوافقة مع المتصفحات بـ HTML وCSS وJavaScript.",
    "e4.b2": "تحسين تخطيط الواجهات وتجربة الاستخدام عبر تطبيقات الويب.",
    "side.creds": "الشهادات", "side.tools": "الأدوات",
    "cred.1": "Oracle APEX Cloud Developer Certified Professional", "cred.1m": "Oracle University · مايو 2025",
    "cred.oci": "Oracle Cloud Infrastructure 2025 Certified Foundations Associate", "cred.ocim": "Oracle University · سبتمبر 2025",
    "cred.2": "Oracle Cloud Infrastructure 2025 AI Foundations Associate", "cred.2m": "Oracle University · سبتمبر 2025",
    "cred.5": "مسارات ITI المتقدمة", "cred.5m": "Software Engineering · SQL Server · C# · Entity Framework · ASP.NET MVC",
    "cred.6": "New Horizons", "cred.6m": "Java SE وتطوير تطبيقات Android الأصلية",
    "cert.hint": "عرض",
    "cred.3": "دبلومة Oracle APEX Developer المتقدمة", "cred.3m": "Space Code Academy · أغسطس 2025",
    "cred.4": "بكالوريوس حاسبات ومعلومات — علوم الحاسب", "cred.4m": "جامعة المنصورة · 2020",
    "process.label": "طريقة العمل", "process.title": "من قاعدة العمل <em>إلى شاشة تعمل.</em>",
    "s1.t": "الاستكشاف",
    "s1.d": "اقرأ سير العمل قبل ما تلمس قاعدة البيانات. مين بيستخدم النظام، بيعمل إيه دلوقتي، وفين التسليمات والتأخير.",
    "s2.t": "البناء على Oracle APEX",
    "s2.d": "الجداول وحزم PL/SQL أولاً، بعدها شاشات حسب الصلاحيات وتقارير تفاعلية ولوحات — جوه APEX عشان الفريق يقدر يصونه.",
    "s3.t": "التكامل",
    "s3.d": "اربط النظام بكل حاجة حواليه: منصة الفاتورة الإلكترونية، REST APIs، database links، وتنبيهات واتساب وبريد.",
    "s4.t": "النشر والضبط",
    "s4.d": "خطط التنفيذ والفهارس وضبط الاستعلامات على الشاشات اللي الناس بتستخدمها فعلاً. نسخ احتياطي RMAN مع اختبارات استرجاع، وتسليم نظيف.",
    "contact.label": "تواصل", "contact.h2": "متاح <em>للعمل.</em>",
    "spec.1": "مطوّر Oracle APEX · القاهرة، مصر", "spec.2": "6 أنظمة تم تسليمها", "spec.3": "متاح للعمل", "spec.4": "6+ إجمالاً · 3+ في APEX",
    "contact.lede": "متاح لوظائف Oracle APEX بدوام كامل ومشاريع تعاقدية، في القاهرة أو عن بُعد. قولّي النظام محتاج يعمل إيه وأنا أقولك هبنيه إزاي.",
    "contact.wa": "واتساب", "contact.cv": "تحميل الـCV",
    "foot.city": "القاهرة، مصر", "foot.top": "أعلى الصفحة ↑",
    "status.available": "متاح للعمل", "sb.cv": "تحميل الـCV",
    "clock": "القاهرة", "title": "أحمد الرفاعي — مطوّر Oracle APEX"
  };

  function apply(lang) {
    var d = S[lang] || S.en;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (d[k] != null) el.innerHTML = d[k];
    });
    var btn = document.getElementById('langBtn');
    if (btn) btn.textContent = lang === 'ar' ? 'EN' : 'العربية';
    document.title = d.title;
    window.__lang = lang;
    try { localStorage.setItem('ae-lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  window.__t = function (k) { var d = S[window.__lang || 'en']; return (d && d[k]) || (S.en[k] || ''); };

  var saved = 'en';
  try { saved = localStorage.getItem('ae-lang') || 'en'; } catch (e) {}
  apply(saved);

  var btn = document.getElementById('langBtn');
  if (btn) btn.addEventListener('click', function () {
    apply(document.documentElement.lang === 'ar' ? 'en' : 'ar');
  });
})();
