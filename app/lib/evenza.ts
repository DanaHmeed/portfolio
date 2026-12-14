export const stages = [
  "discover",
  "reserved",
  "paid",
  "admitted",
  "duplicate",
] as const;
export type Stage = (typeof stages)[number];

export const story = {
  en: {
    type: "Full-stack · Graduation project",
    intro:
      "Evenza connects event discovery, ticket sales and check-in. Follow one ticket from checkout to the door.",
    explore: "Explore build",
    demo: "Local demo",
    perspective: "View as",
    roles: ["Attendee", "Organizer", "Administrator"],
    steps: ["Discover", "Checkout", "Ticket", "Entry", "Rescan"],
    status: ["Preview", "Reserved", "Paid", "Checked in", "Already used"],
    actions: [
      "Select ticket",
      "Simulate payment",
      "Scan ticket",
      "Scan again",
      "Start over",
    ],
    title: [
      "One seat left",
      "Payment pending",
      "Ready at the door",
      "Entry recorded",
      "Second scan rejected",
    ],
    descriptions: [
      [
        "Signal Summit has one place left. Select a ticket to open checkout.",
        "Publishing the event makes its date, price and capacity available to visitors.",
        "Administrators can review orders across events. This visitor hasn’t placed one yet.",
      ],
      [
        "Your ticket is reserved. The organizer still needs proof of payment before you can enter.",
        "A pending registration doesn’t count toward approved capacity. Another visitor can still start checkout.",
        "The order links this attendee to Signal Summit. Payment is still pending.",
      ],
      [
        "The payment cleared. Show the QR code to the organizer for admission.",
        "The last registration is approved. Scan the ticket to verify payment and record attendance.",
        "The order is paid. An administrator can also validate the ticket at the door.",
      ],
      [
        "You’re checked in. What happens if someone presents a copy of your code?",
        "The scan marked the ticket as used and checked in the registration. Try the same code again.",
        "The validation record includes the time and the ID of the person who scanned the ticket.",
      ],
      [
        "This ticket has already been used. The original check-in still stands.",
        "The scanner found a previous check-in and refused entry without recording a second visit.",
        "The order stays paid. A second scan doesn’t change the original validation record.",
      ],
    ],
    admission: "General admission",
    date: "18 Sep 2026",
    place: "Jerusalem",
    depth: "Inside Evenza",
    caption: "Evenza’s public homepage",
    source: "View code",
    notes: [
      [
        "Who can scan a ticket?",
        "Clerk identifies the visitor. The Next.js validation route compares their user ID with the event owner’s ID. Administrators can validate across events. Organizers can scan only for their own events.",
      ],
      [
        "When is a seat taken?",
        "The purchase route counts approved registrations against capacity. Pending checkouts don’t count, so starting checkout doesn’t guarantee the last seat.",
      ],
      [
        "What confirms payment?",
        "The Stripe webhook verifies the signature and skips orders already marked paid. A Prisma transaction in PostgreSQL updates the order and ticket, approves registration and creates a notification.",
      ],
      [
        "What does the QR code prove?",
        "The code identifies a ticket. The server checks payment, approval and prior use before writing the ticket and registration together. Those checks precede the transaction, so this example covers consecutive scans only.",
      ],
      [
        "What if the event fills up?",
        "The separate registration route can add visitors to a numbered waitlist when the organizer enables it. A cancellation starts the notification process for the next person in line.",
      ],
      [
        "Where do event images go?",
        "The dashboard’s banner uploader sends the image to Cloudinary and uses the returned URL for the event.",
      ],
      [
        "How does the assistant help?",
        "The chat route sends a description of Evenza and the conversation to Groq to answer questions about registration, tickets and navigation.",
      ],
    ],
  },
  ar: {
    type: "تطوير متكامل · مشروع تخرّج",
    intro:
      "تجمع إيفينزا بين اكتشاف الفعاليات وبيع التذاكر وتسجيل الحضور. تتبّع رحلة تذكرة واحدة من الحجز حتى بوابة الدخول.",
    explore: "التنفيذ",
    demo: "محاكاة محلية",
    perspective: "عرض من منظور",
    roles: ["الحاضر", "المنظّم", "المسؤول"],
    steps: ["الاكتشاف", "الحجز", "التذكرة", "الدخول", "إعادة المسح"],
    status: ["معاينة", "محجوزة", "مدفوعة", "تم الدخول", "مستخدمة"],
    actions: [
      "اختر التذكرة",
      "محاكاة الدفع",
      "امسح التذكرة",
      "امسح مجددًا",
      "ابدأ من جديد",
    ],
    title: [
      "بقي مقعد واحد",
      "بانتظار الدفع",
      "التذكرة جاهزة",
      "تم تسجيل الحضور",
      "رُفض الدخول مجددًا",
    ],
    descriptions: [
      [
        "بقي مقعد واحد في مؤتمر Signal Summit. اختر التذكرة للانتقال إلى الدفع.",
        "عند نشر الفعالية، يمكن للزوّار الاطّلاع على موعدها وسعر التذكرة وعدد المقاعد.",
        "يمكن للمسؤول مراجعة طلبات جميع الفعاليات. لم يُنشئ هذا الزائر طلبًا بعد.",
      ],
      [
        "تذكرتك محجوزة. يجب تأكيد الدفع قبل السماح لك بالدخول.",
        "لا يدخل الحجز المعلّق ضمن عدد التسجيلات المعتمدة. ما زال بإمكان زائر آخر بدء الدفع.",
        "يربط الطلب بين الحاضر والمؤتمر. لم يتأكد الدفع بعد.",
      ],
      [
        "تأكّد الدفع. أبرز رمز التذكرة للمنظّم عند المدخل.",
        "اعتُمد التسجيل الأخير. امسح التذكرة للتحقّق من الدفع وتسجيل الحضور.",
        "تم دفع قيمة الطلب. يمكن للمسؤول أيضًا التحقّق من التذكرة عند المدخل.",
      ],
      [
        "سُجّل حضورك. ماذا يحدث لو حاول شخص آخر استخدام نسخة من الرمز؟",
        "أصبحت التذكرة مستخدمة وسُجّل الحضور. جرّب مسح الرمز نفسه مرة أخرى.",
        "يحفظ النظام وقت التحقّق ومعرّف الشخص الذي مسح التذكرة.",
      ],
      [
        "استُخدمت هذه التذكرة من قبل. بقي تسجيل حضورك الأول كما هو.",
        "اكتشف النظام أن التذكرة مستخدمة فرفض الدخول من دون تسجيل زيارة ثانية.",
        "يبقى الطلب مدفوعًا ولا تتغيّر بيانات التحقّق الأصليّة.",
      ],
    ],
    admission: "دخول عام",
    date: "١٨ سبتمبر ٢٠٢٦",
    place: "القدس",
    depth: "داخل إيفينزا",
    caption: "الصفحة الرئيسية لإيفينزا",
    source: "عرض الشيفرة",
    notes: [
      [
        "من يحق له مسح التذكرة؟",
        "تحدّد Clerk هوية المستخدم. يقارن مسار التحقّق في Next.js معرّفه بمعرّف صاحب الفعالية. يستطيع المسؤول التحقّق من تذاكر جميع الفعاليات، بينما يقتصر دور المنظّم على فعالياته.",
      ],
      [
        "متى يُحتسب المقعد؟",
        "يقارن مسار الشراء عدد التسجيلات المعتمدة بسعة الفعالية. لا تُحتسب الطلبات المعلّقة، لذا لا يضمن بدء الدفع حجز المقعد الأخير.",
      ],
      [
        "كيف يتأكّد الدفع؟",
        "يتحقّق الخادم من توقيع إشعار Stripe ويتجاوز الطلبات المدفوعة سابقًا. تُحدّث معاملة واحدة عبر Prisma في PostgreSQL الطلب والتذكرة وتعتمد التسجيل وتنشئ إشعارًا.",
      ],
      [
        "ماذا يثبت رمز التذكرة؟",
        "يحدّد الرمز التذكرة. يتحقّق الخادم من الدفع واعتماد التسجيل وعدم استخدام التذكرة قبل تحديث السجلّين معًا. تسبق هذه الفحوص المعاملة، لذا يوضّح المثال عمليّتي مسح متتاليتين فقط.",
      ],
      [
        "ماذا لو اكتمل العدد؟",
        "يتيح مسار التسجيل المنفصل إضافة الزائر إلى قائمة انتظار مرقّمة إذا فعّلها المنظّم. عند إلغاء تسجيل، تبدأ عملية إشعار التالي في القائمة.",
      ],
      [
        "أين تُحفظ صور الفعاليات؟",
        "ترسل أداة رفع الصور في لوحة المنظّم صورة الغلاف إلى Cloudinary وتستخدم الرابط الذي تعيده الخدمة للفعالية.",
      ],
      [
        "كيف يساعد المساعد الذكي؟",
        "يرسل مسار المحادثة وصف المنصة والمحادثة إلى Groq للإجابة عن أسئلة التسجيل والتذاكر والتنقّل.",
      ],
    ],
  },
};

export const files = [
  "app/api/tickets/[ticketId]/validate/route.ts",
  "app/api/events/[eventId]/purchase/route.ts",
  "app/api/stripe/webhook/route.ts",
  "app/api/tickets/[ticketId]/validate/route.ts",
  "app/api/events/[eventId]/register/route.ts",
  "components/dashboard/BannerUpload.tsx",
  "app/api/chat/route.ts",
];
