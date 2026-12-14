import { capabilityGroups, profile, projects } from "./content";

export type Locale = "en" | "ar";

export const messages = {
  en: {
    contact: {
      home: "Back to work", title: "Drop me", second: "a line.", formTitle: "Write to Dana",
      intro: "I’m Dana, a software engineer in Palestine. If you’re hiring, tell me what I’d be building and who would use it.",
      prompt: "Just here for the code? I’m happy to talk about anything from Evenza’s ticket scanner to the last unit of quota in QuotaCore.",
      local: "My time in Palestine", to: "To", notice: "Review and send your draft in your email app.",
      fields: { name: "From", email: "Reply to", subject: "Subject", message: "Message" },
      placeholders: {name:"Your name", email:"you@example.com", subject:"A role, a project, or a question", message:"What are you working on?"},
      errors: { required: "Please fill in this field.", email: "Enter a valid email address.", tooLong: "Please shorten this field." },
      send:"Open email app", copy:"Copy draft", copyEmail:"Copy email address", copied:"Email copied", draftCopied:"Draft copied", failed:"Couldn’t copy automatically. Select the text to copy it manually.", opened:"If your email app didn’t open, copy the draft and email me directly.",
    },
    nav: { work: "Projects", capabilities: "Stack", about: "About", contact: "Contact" },
    hero: {
      status: "Available for software engineering opportunities",
      eyebrow: "Software Engineer / Full-stack developer",
      title: "I engineer digital products that stay clear as they scale.",
      body: profile.introduction,
      primary: "Explore selected work",
      secondary: "View résumé",
      detail: "Based in Palestine · Working across product, web, and applied AI",
    },
    work: { title: "Selected work", intro: "Scan a ticket, race two requests or review a line of code. Each project opens with a working example.", contribution: "Engineering focus", live: "Live product", source: "Source code", more: "More projects", fewer: "Show fewer projects" },
    capabilities: { title: "Technical stack", intro: "Open a layer to see how I use these tools and the decisions behind them." },
    about: {
      label: "About me", title: "I’m Dana Hmeed", body: profile.about,
      detail: "I like the questions that come up after a feature works once. What if someone clicks twice? What if the connection drops halfway through? Those details shape how I design both the interface and the code behind it.",
      link: "Explore my GitHub",
    },
    footer: { availability: "Have a role or product worth discussing?", title: "Let’s build something dependable.", email: "Email Dana", built: "Designed and engineered with Next.js" },
    projects,
    capabilityGroups,
  },
  ar: {
    contact: {
      home: "العودة للمشاريع", title: "احكِ لي", second: "عن فكرتك.", formTitle: "اكتب إلى دانا",
      intro: "أنا دانا، مهندسة برمجيات من فلسطين. إذا كان فريقك يبحث عن مهندسة، يهمّني أن أعرف ماذا سنبني معًا ولمن.",
      prompt: "عندك سؤال عن الشيفرة؟ يسعدني أن نحكي عن طريقة فحص التذاكر في Evenza أو ما يحدث عند التنافس على آخر وحدة في QuotaCore.",
      local: "توقيتي في فلسطين", to: "إلى", notice: "راجع المسوّدة وأرسلها من تطبيق بريدك.",
      fields: { name: "من", email: "بريد الردّ", subject: "الموضوع", message: "الرسالة" },
      placeholders:{name:"اسمك",email:"you@example.com",subject:"فرصة عمل، مشروع، أو سؤال",message:"ما الذي تعمل عليه؟"},
      errors: { required: "يرجى تعبئة هذا الحقل.", email: "أدخل عنوان بريد إلكتروني صالحاً.", tooLong: "يرجى اختصار محتوى هذا الحقل." },
      send:"فتح تطبيق البريد", copy:"نسخ المسوّدة", copyEmail:"نسخ عنوان البريد", copied:"نُسخ العنوان", draftCopied:"نُسخت المسوّدة", failed:"تعذّر النسخ التلقائي. حدّد النص وانسخه يدويًا.", opened:"إذا لم يفتح تطبيق البريد، انسخ المسوّدة وراسلني مباشرة.",
    },
    nav: { work: "المشاريع", capabilities: "التقنيات", about: "عني", contact: "تواصل" },
    hero: {
      status: "متاحة لفرص هندسة البرمجيات",
      eyebrow: "مهندسة برمجيات / مطورة Full-stack",
      title: "أطوّر منتجات رقمية واضحة وقابلة للتوسع.",
      body: "أصمم وأطوّر منتجات ويب موثوقة، من الواجهات المكتوبة بأنواع دقيقة إلى الأنظمة الغنية بالبيانات وتدفقات العمل المدعومة بالذكاء الاصطناعي.",
      primary: "استكشف المشاريع المختارة",
      secondary: "عرض السيرة الذاتية",
      detail: "من فلسطين · أعمل على المنتجات والويب والذكاء الاصطناعي التطبيقي",
    },
    work: { title: "مشاريع مختارة", intro: "امسح تذكرة، أو أرسل طلبين متزامنين، أو راجع سطرًا برمجيًا. يبدأ كل مشروع بتجربة تفاعلية.", contribution: "التركيز الهندسي", live: "عرض المشروع", source: "الشيفرة المصدرية", more: "المزيد من المشاريع", fewer: "عرض مشاريع أقل" },
    capabilities: { title: "المهارات التقنية", intro: "افتح أيّ مجال لتتعرّف على طريقة استخدامي للأدوات والقرارات التي أتّخذها أثناء التطوير." },
    about: {
      label: "عنّي", title: "أنا دانا",
      body: "أنا مهندسة برمجيات من فلسطين. خلال العامين الماضيين عملت في تطوير الواجهات والتطبيقات المتكاملة، وتابعت بناء المزايا من أوّل شاشة حتى قاعدة البيانات.",
      detail: "تشدّني الأسئلة التي تظهر بعد نجاح التجربة الأولى. ماذا لو ضغط المستخدم على الزرّ مرتين؟ ماذا لو انقطع الاتصال في منتصف العملية؟ هذه التفاصيل تؤثّر في تصميم الواجهة وفي الشيفرة التي تعمل خلفها.",
      link: "تصفّح أعمالي على GitHub",
    },
    footer: { availability: "لديك فرصة أو منتج يستحق النقاش؟", title: "لنبنِ نظاماً يمكن الاعتماد عليه.", email: "راسل دانا", built: "تم التصميم والتطوير باستخدام Next.js" },
    projects: [
      { ...projects[0], category: "منصة متكاملة لإدارة الفعاليات", summary: "منصة واحدة تتيح للمنظمين والحضور والإداريين إدارة دورة حياة الفعالية كاملة.", detail: "تربط لوحات التحكم المبنية حسب الأدوار بين اكتشاف الفعاليات والدفع والتحكم في الوصول وتسجيل الحضور ضمن سير عمل موحد.", image: { ...projects[0].image, alt: "واجهة منصة إيفينزا لإدارة الفعاليات" } },
      { ...projects[1], category: "خدمة قياس الاستخدام وإدارة الحصص", summary: "خدمة خلفية تقيس الاستخدام وتفرض الحصة المشتركة للحساب إلى جانب الحدود الفردية لكل مستخدم.", detail: "تحافظ معاملات PostgreSQL وأقفال الصفوف على دقة فحص الحصص مع الطلبات المتزامنة. تمنع إعادة المحاولة الآمنة احتساب الاستخدام مرتين، مع عزل الحسابات والخطط المخصصة واختبارات الحمل للتحقق من صحة النتائج.", image: { ...projects[1].image, alt: "كوتا كور: الحصة المشتركة للحساب وحدود الاستخدام الفردية" } },
      { ...projects[2], category: "مراجعة الشيفرة بشكل تعاوني", summary: "بيئة مركزة تتيح للمطورين مراجعة الشيفرة معاً في الوقت الفعلي.", detail: "تُنظم نقاشات المراجعة والتغذية الراجعة المباشرة داخل واجهة هادئة وواضحة تحافظ على سرعة النقاش التقني.", image: { ...projects[2].image, alt: "واجهة كريتيك لمراجعة الشيفرة بشكل تعاوني" } },
      { ...projects[3], category: "الذكاء الاصطناعي وأدوات التطوير", summary: "وكيل برمجة يعمل من سطر الأوامر باستخدام Python ونموذج لغوي لفحص الملفات وتحليل الشيفرة وتشغيل أدوات تطوير محددة مسبقاً.", detail: "بُني ضمن مشروع AI Agent من Boot.dev، ويشمل استدعاء الدوال وعمليات نظام الملفات وحلقة تنفيذ تكرارية وحدود أمان للوصول إلى الأدوات، مع هندسة التعليمات وإعداد API عبر متغيرات البيئة لدعم تحليل الشيفرة آلياً.", image: { ...projects[3].image, alt: "صورة مؤقتة لوكيل البرمجة: فحص الملفات والتحليل بنموذج لغوي وأدوات محددة مسبقاً" } },
      { ...projects[4], category: "مجمّع مدونات RSS عبر سطر الأوامر", summary: "مجمّع RSS بلغة TypeScript يعمل من الطرفية ويستخدم PostgreSQL لتسجيل المستخدمين وتسجيل الدخول وإدارة اشتراكات الخلاصات.", detail: "بُني ضمن مشروع Gator من Boot.dev. يستخدم Drizzle ORM وترحيلات قاعدة البيانات لإدارة المستخدمين والخلاصات واشتراكات متعدد إلى متعدد عبر feed_follows. تتيح الأوامر غير المتزامنة إضافة الخلاصات ومتابعتها وإلغاء متابعتها وجلب محتوى RSS وتحليله وحفظ المنشورات لتصفحها من الطرفية.", image: { ...projects[4].image, alt: "صورة مؤقتة لمشروع Gator: خلاصات RSS والاشتراكات والتخزين في PostgreSQL" } },
      { ...projects[5], category: "تطبيق مكتبي لإدارة العيادات", summary: "تطبيق Java يوحّد العمليات اليومية للعيادة الطبية.", detail: "يجمع تسجيل المرضى والمواعيد وإدارة الأطباء والسجلات الطبية ضمن سير عمل مكتبي متسق وواضح.", image: { ...projects[5].image, alt: "واجهة تطبيق ميدي ديسك لإدارة العيادة" } },
      { ...projects[6], category: "تعلم الآلة وتحليل البيانات", summary: "مسار تحليلي لاكتشاف أنماط ترك الموظفين وتصنيف مستوى المخاطر.", detail: "يجمع التحليل الاستكشافي والتجميع وموازنة الفئات وعدة نماذج تعلم خاضع للإشراف ضمن سير عمل قابل لإعادة الإنتاج.", image: { ...projects[6].image, alt: "رسوم تحليل بيانات ترك الموظفين" } },
    ],
    capabilityGroups: [
      { ...capabilityGroups[0], title: "واجهات المستخدم", description: "أبني مكوّنات قابلة لإعادة الاستخدام وأصمّم حالاتها المختلفة. إذا تعذّر إرسال نموذج، أُبقي المسوّدة وأوضّح الخطأ وأنقل التركيز إلى أوّل حقل يحتاج إلى تعديل." },
      { ...capabilityGroups[1], title: "الخوادم وواجهات البرمجة", description: "أحدّد ما يمكن للطلب تغييره، ومن يحقّ له إرساله، وماذا يحدث عند تكراره. يمكن للطلب المتكرّر بالمعرّف نفسه أن يعيد القرار السابق من دون احتساب الاستهلاك مرّتين." },
      { ...capabilityGroups[2], title: "قواعد البيانات", description: "أصمّم العلاقات بين البيانات وأحدّد التغييرات التي يجب تنفيذها معًا. عندما يتنافس طلبان على الرصيد نفسه، أستخدم معاملة وقفلًا على الصف للحفاظ على دقّة العدّادات." },
      { ...capabilityGroups[3], title: "البيانات والذكاء الاصطناعي", description: "أستخدم Python لاستكشاف البيانات ومقارنة النماذج. عندما تكون إحدى النتائج نادرة، أقارن دقّة التنبؤ الإيجابي والاسترجاع لأعرف الحالات التي يفوّتها النموذج وعدد الإنذارات الخاطئة." },
    ],
  },
} as const;

export type Messages = (typeof messages)[Locale];
