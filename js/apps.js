window.RAWAQ={
  version:1,
  categories:[
    {id:'staff',name:'أدوات المعلم والإدارة',hint:'خدمات يومية تُسهّل العمل المدرسي',tone:'from-brand-500 to-brand-800'},
    {id:'facilities',name:'المرافق والحجوزات',hint:'حجز المختبرات ومركز مصادر التعلّم',tone:'from-teal-500 to-cyan-800'},
    {id:'learn',name:'للطلاب والتعلّم',hint:'أدوات تعليمية تدعم الطالب',tone:'from-sky-500 to-indigo-700'},
    {id:'media',name:'الأنشطة والإثراء',hint:'إعلام مدرسي ومعرفة عامة',tone:'from-amber-500 to-orange-700'}
  ],
  schools:[
    {
      id:'balaj',
      name:'مدرسة بلج بن عقبة الفراهيدي للبنين (7-9)',
      stage:'',
      principal:'د. سالم بن سيف المعمري',
      apps:[
      {
        "id": "ihtiyat",
        "name": "اِحْتِيَاط",
        "desc": "توزيع حصص الاحتياط عند غياب المعلمين وطباعة كشف الاحتياط اليومي.",
        "url": "https://balaj-ihtiyat.netlify.app/",
        "cat": "staff",
        "aud": "للإدارة والمعلمين",
        "icon": "swap",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "khuruj",
        "name": "خُرُوج",
        "desc": "تنظيم خروج الطلاب أثناء الدوام: طلب ولي الأمر، موافقة الإدارة، وتسجيل التسليم والعودة.",
        "url": "https://balaj-khuruj.netlify.app/",
        "cat": "staff",
        "aud": "للإدارة وأولياء الأمور",
        "icon": "door",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "riyadah",
        "name": "رِيَاضَة",
        "desc": "متابعة الزي الرياضي للطلاب في حصص التربية البدنية.",
        "url": "https://riyadah-pe-6000.web.app/",
        "cat": "staff",
        "aud": "للإدارة ومعلمي التربية البدنية",
        "icon": "shirt",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "timetable",
        "name": "الجدول المدرسي",
        "desc": "عرض جداول الفصول والمعلمين ومتابعة الغياب والاحتياط، مع إمكانية الطباعة.",
        "url": "https://balaj-school-a.netlify.app/",
        "cat": "staff",
        "aud": "للإدارة والمعلمين",
        "icon": "calendar",
        "status": "available",
        "tag": "",
        "by": "يونس البريكي"
      },
      {
        "id": "zaer",
        "name": "زائر بلج",
        "desc": "البحث عن الطالب باسمه أو برقم هاتف ولي أمره، وعرض صفه ومواده ومعلم كل مادة، مع بطاقة للطالب يمكن طباعتها.",
        "url": "https://zaer-balaj.netlify.app/",
        "cat": "staff",
        "aud": "للإدارة والمعلمين",
        "icon": "visitor",
        "status": "available",
        "tag": "",
        "by": "يونس البريكي"
      },
      {
        "id": "jisr",
        "name": "جِسْر",
        "desc": "حجز مختبرات الحاسوب لحصص التعلّم عن بُعد.",
        "url": "https://balaj-labs.netlify.app/",
        "cat": "facilities",
        "aud": "للإدارة والمعلمين",
        "icon": "monitor",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "manhal",
        "name": "مَنْهَل",
        "desc": "حجز حصص التعلّم الذاتي والفعاليات في مركز مصادر التعلّم.",
        "url": "https://balaj-lrc.netlify.app/",
        "cat": "facilities",
        "aud": "للإدارة والمعلمين",
        "icon": "book",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "mukhtabar",
        "name": "مُخْتَبَر",
        "desc": "حجز مختبر العلوم للحصص العملية.",
        "url": "https://balaj-mukhtabar.netlify.app/",
        "cat": "facilities",
        "aud": "للإدارة والمعلمين",
        "icon": "flask",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "moallem-ai",
        "name": "معلم AI",
        "desc": "مساعد تعليمي ذكي يرافق الطالب في فهم دروسه وحل أسئلته، ويساند المعلم في إعداد المواد التعليمية.",
        "url": "",
        "cat": "learn",
        "aud": "للطلاب والمعلمين",
        "icon": "ai",
        "status": "soon",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "muhaffiz",
        "name": "مُحَفِّظُ القُرآن",
        "desc": "تسميع القرآن الكريم وحفظه مع الاستماع إلى التلاوة.",
        "url": "https://muhaffiz-alquran-balaj.web.app/",
        "cat": "learn",
        "aud": "للطلاب",
        "icon": "quran",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "calc",
        "name": "آلة حاسبة ذكية",
        "desc": "آلة حاسبة بتصميم زجاجي أنيق تعمل على الجوال والحاسوب.",
        "url": "https://smart-calc-glass-6000.web.app/",
        "cat": "learn",
        "aud": "للطلاب والمعلمين",
        "icon": "calc",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      },
      {
        "id": "ufuq",
        "name": "أُفُق",
        "desc": "مكتبة إلكترونية للاختبارات النهائية لطلبة الصفوف السابع والثامن والتاسع؛ الجداول والاختبارات بصيغة PDF في مكان واحد.",
        "url": "https://ufuq-balaj.lovable.app/",
        "cat": "learn",
        "aud": "للطلاب",
        "icon": "horizon",
        "status": "available",
        "tag": "",
        "by": "عبدالله البريكي"
      },
      {
        "id": "news",
        "name": "جريدة بلج",
        "desc": "صحيفة المدرسة الرقمية: الأخبار والمقالات والزاوية العلمية.",
        "url": "https://balajschool-news.netlify.app/",
        "cat": "media",
        "aud": "للجميع",
        "icon": "news",
        "status": "available",
        "tag": "",
        "by": "هلال آل عبد السلام"
      },
      {
        "id": "madd",
        "name": "مَدّ",
        "desc": "مواعيد المد والجزر على سواحل سلطنة عُمان.",
        "url": "https://madd-tides.netlify.app/",
        "cat": "media",
        "aud": "للجميع",
        "icon": "waves",
        "status": "available",
        "tag": "",
        "by": "يعقوب المعمري"
      }
    ]
    }
  ]
};
window.RAWAQ_ICONS={
  ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  swap:'<path d="M12 7v5l3 2"/><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v4h-4"/>',
  door:'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4"/><path d="M19 12H9"/>',
  shirt:'<path d="M9 3L3 6.5l2 4L8 9v11h8V9l3 1.5 2-4L15 3a3 3 0 0 1-6 0z"/>',
  monitor:'<path d="M3 5h18v11H3z"/><path d="M8 20h8"/><path d="M12 16v4"/>',
  book:'<path d="M12 6.5C10.5 5 8 4.5 4 4.5v13c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-13c-4 0-6.5.5-8 2z"/><path d="M12 6.5v13"/>',
  flask:'<path d="M9 3h6"/><path d="M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  quran:'<path d="M5 4h13v16H6.5A1.5 1.5 0 0 1 5 18.5z"/><path d="M5 18.5A1.5 1.5 0 0 1 6.5 17H18"/><path d="M12 7l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 9.3 11 9z"/>',
  calc:'<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 7h8v3H8z"/><path d="M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01" stroke-width="2.6"/>',
  atom:'<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>',
  bonds:'<circle cx="6.5" cy="12" r="3.5"/><circle cx="17.5" cy="12" r="3.5"/><path d="M10 12h4"/>',
  factory:'<path d="M3 20V10l5 3v-3l5 3V6h3l1 3h4v11z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  crystal:'<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18"/><path d="M9 3l3 6 3-6"/><path d="M12 9v12"/>',
  news:'<path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M18 8h2v10a2 2 0 0 1-2 2"/><path d="M8 8h7M8 12h7M8 16h4"/>',
  waves:'<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  calendar:'<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M4 10h16"/><path d="M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>',
  visitor:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  horizon:'<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 6v2.5M5.6 9.1l1.6 1.6M18.4 9.1l-1.6 1.6M2.5 13.5H5M19 13.5h2.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  arrow:'<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>'
};
