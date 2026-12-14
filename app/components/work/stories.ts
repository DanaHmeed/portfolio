export type Translate = (en: string, ar: string) => string;
export function stories(t: Translate) {
  return {
    quotacore: {
      lead: t(
        "Two document scans arrive together. DocuFlow has one page left this month. Which request gets it?",
        "وصل طلبان لمسح مستندين في اللحظة نفسها. بقيت صفحة واحدة في حصة DocuFlow الشهرية. أيّهما يحصل عليها؟",
      ),
      notes: [
        [
          t("One lock order", "ترتيب ثابت للأقفال"),
          t(
            "The Express service opens a PostgreSQL transaction and locks the monthly account counter before the user counter. A competing request for that account waits, then reads the updated balance. The demo gives Ahmad the first lock.",
            "تبدأ خدمة Express معاملة في PostgreSQL وتقفل عدّاد الحساب الشهري قبل عدّاد المستخدم. ينتظر الطلب الآخر حتى يقرأ الرصيد المحدّث. في المحاكاة يحصل أحمد على القفل أولًا.",
          ),
          "src/services/consume.ts",
        ],
        [
          t("A retry has an identity", "هوية الطلب عند إعادة المحاولة"),
          t(
            "The API key determines the account. A matching request ID, user and unit count returns the stored decision with current balances. Changing the payload under that ID produces a conflict.",
            "يحدّد مفتاح API الحساب. عند تطابق معرّف الطلب والمستخدم وعدد الوحدات تُعاد النتيجة المحفوظة مع الرصيد الحالي. تغيير البيانات تحت المعرّف نفسه يؤدي إلى تعارض.",
          ),
          "tests/idempotency.test.ts",
        ],
        [
          t("Two plans, four checks", "خطتان وأربعة شروط"),
          t(
            "Account and user plans each set a per-request cap and a UTC monthly allowance. A rejection records the reason without incrementing either counter. Vitest integration tests exercise concurrent requests, isolation and custom plans.",
            "لكل خطة حد للطلب وحصة شهرية بتوقيت UTC. يُحفظ سبب الرفض من دون زيادة أي عدّاد. تغطّي اختبارات Vitest التزامن وعزل الحسابات والخطط المخصّصة.",
          ),
          "tests/concurrency.test.ts",
        ],
      ],
    },
    critiq: {
      lead: t(
        "Critiq keeps a review conversation on the line that sparked it. Try a change to its own time formatter.",
        "يربط Critiq نقاش المراجعة بالسطر الذي بدأ منه. جرّب تعديل دالة تنسيق الوقت في المشروع نفسه.",
      ),
      notes: [
        [
          t("From submission to assignment", "من الإرسال إلى الإسناد"),
          t(
            "The Next.js workspace sends review requests to Express. Assignment checks the reviewer’s role and moves the request to in-review. Completing the review changes its status again.",
            "ترسل واجهة Next.js طلبات المراجعة إلى Express. يتحقّق الخادم من دور المراجع وينقل الطلب إلى قيد المراجعة، ثم تتغيّر الحالة عند الإكمال.",
          ),
          "backend/src/controllers/request.controller.js",
        ],
        [
          t("The anchor is a line number", "رقم السطر هو نقطة الربط"),
          t(
            "Each PostgreSQL comment stores the request, author and line number. Comments sort by line and creation time. The API creates a notification for the request owner when another user comments. The proposed edit here is an illustrative review.",
            "يحفظ PostgreSQL مع كل تعليق الطلب والكاتب ورقم السطر. تُرتّب التعليقات حسب السطر ووقت الإنشاء. يُنشئ الخادم إشعارًا لصاحب الطلب عند تعليق مستخدم آخر. التعديل هنا مثال توضيحي.",
          ),
          "backend/src/controllers/comment.controller.js",
        ],
        [
          t("The original formatter", "الدالة الأصلية"),
          t(
            "The utility already rejects invalid dates and chooses a relative unit. This example isolates its final fallback for times under a minute.",
            "تتعامل الدالة مع التواريخ غير الصالحة وتختار وحدة زمنية نسبية. يركّز المثال على عرض الفترات الأقصر من دقيقة.",
          ),
          "frontend/src/app/utils/format.ts",
        ],
      ],
    },
    "ai-coding-agent": {
      lead: t(
        "How does a prompt become a code change? Trace a Python agent adding a regression test to a calculator.",
        "كيف يتحوّل الطلب إلى تعديل برمجي؟ تتبّع وكيل Python وهو يضيف اختبارًا للآلة الحاسبة.",
      ),
      notes: [
        [
          t("A bounded tool loop", "حلقة استدعاءات محدودة"),
          t(
            "The Python client uses the OpenAI SDK with OpenRouter. Each tool result goes back into the conversation. The loop allows up to 20 iterations.",
            "يستخدم عميل Python مكتبة OpenAI مع OpenRouter. تُضاف نتيجة كل أداة إلى المحادثة، وتتوقّف الحلقة بعد ٢٠ دورة على الأكثر.",
          ),
          "main.py",
        ],
        [
          t("What a tool can touch", "نطاق عمل الأدوات"),
          t(
            "The dispatcher supplies the working directory. The writer compares absolute paths against that directory. The trace below uses fixed examples and never runs visitor code.",
            "يحدّد موزّع الاستدعاءات مجلد العمل. تقارن أداة الكتابة المسارات المطلقة بهذا المجلد. يستخدم العرض أمثلة ثابتة ولا ينفّذ شيفرة الزائر.",
          ),
          "functions/write_file.py",
        ],
        [
          t("Check the change", "اختبار التعديل"),
          t(
            "The original suite covers arithmetic and invalid expressions. The simulated addition puts multiplication second so a left-to-right evaluator would return 35 instead of 23.",
            "تختبر المجموعة الأصلية العمليات والتعبيرات غير الصالحة. نضع الضرب ثانيًا ليُظهر الاختبار الفرق بين الحساب المتتابع الذي يعطي ٣٥ والأولوية الصحيحة التي تعطي ٢٣.",
          ),
          "calculator/tests.py",
        ],
      ],
    },
    gator: {
      lead: t(
        "Gator collects RSS posts once and builds a different reading list for each subscriber.",
        "يجمع Gator مقالات RSS ويبني لكل مشترك قائمة قراءة من المصادر التي يتابعها.",
      ),
      notes: [
        [
          t("One feed, many readers", "مصدر واحد وقرّاء متعددون"),
          t(
            "Drizzle migrations define users, feeds, posts and feed_follows in PostgreSQL. Following creates a relationship. Unfollowing removes it without deleting anyone else’s posts.",
            "تعرّف ترحيلات Drizzle جداول المستخدمين والمصادر والمقالات والمتابعات في PostgreSQL. إلغاء المتابعة يحذف الرابط ويبقي المقالات متاحة للآخرين.",
          ),
          "src/lib/db/schema.ts",
        ],
        [
          t("Fetch and parse", "الجلب والتحليل"),
          t(
            "The TypeScript aggregator fetches RSS XML on a timer. The parser extracts channel items. Inserting a post with a URL already in storage skips the duplicate.",
            "يجلب برنامج TypeScript ملفات RSS دوريًا ويستخرج العناصر من XML. يتجاهل التخزين أي مقال سبق حفظ رابطه.",
          ),
          "src/commands.ts",
        ],
        [
          t("A personal query", "استعلام خاص بالقارئ"),
          t(
            "Browse joins posts with follows, filters by the current user and sorts by publication date, with undated posts last.",
            "يربط أمر التصفّح المقالات بالمتابعات ويختار المستخدم الحالي ثم يرتّب حسب تاريخ النشر ويضع المقالات بلا تاريخ في النهاية.",
          ),
          "src/lib/db/queries/posts.ts",
        ],
      ],
    },
    medidesk: {
      lead: t(
        "Follow one fictional patient from reception to a recorded visit in a Java Swing clinic application.",
        "تتبّع رحلة مريضة افتراضية من الاستقبال إلى توثيق الزيارة في تطبيق عيادة مبني باستخدام Java Swing.",
      ),
      notes: [
        [
          t("A desktop database", "قاعدة بيانات محلية"),
          t(
            "Swing panels share a JDBC connection to a local SQLite database. The patient form collects identifying details separately from repeat visits.",
            "تستخدم لوحات Swing اتصال JDBC بقاعدة SQLite محلية. تفصل استمارة المريض بياناته الأساسية عن زياراته المتكررة.",
          ),
          "Doctor/src/clinicsadministration/Tools.java",
        ],
        [
          t("From appointment to visit", "من الموعد إلى الزيارة"),
          t(
            "The appointment table stores names, clinic, date and time. The visit record stores patient and doctor identifiers, visit number, date and notes. The folder illustrates both workflows with invented data.",
            "يخزّن جدول المواعيد الأسماء والعيادة والتاريخ والوقت. يحفظ سجل الزيارة معرّفي المريض والطبيب ورقم الزيارة والتاريخ والملاحظات. يوضّح الملف العمليتين ببيانات خيالية.",
          ),
          "Doctor/src/clinicsadministration/PatientPanel.java",
        ],
        [
          t("Doctor records", "سجلّات الأطباء"),
          t(
            "A separate doctor panel manages contact details, specialty and working period. The patient panel links a selected doctor to a patient by ID.",
            "تدير لوحة الأطباء بيانات التواصل والتخصّص وفترة العمل. تربط لوحة المرضى الطبيب المختار بالمريض عبر المعرّف.",
          ),
          "Doctor/src/clinicsadministration/DoctoresPanel.java",
        ],
      ],
    },
    "turnover-analytics": {
      lead: t(
        "Of 14,999 employee records, 3,571 show a departure. Where do those departures concentrate?",
        "من بين ١٤٬٩٩٩ سجلًا للموظفين، سُجّلت ٣٬٥٧١ مغادرة. أين تتركّز هذه الحالات؟",
      ),
      notes: [
        [
          t("Grouping departures", "تجميع حالات المغادرة"),
          t(
            "Pandas groups the observations for exploration. K-Means clusters employees who left into three groups using standardized satisfaction and evaluation scores. These associations cannot establish causes.",
            "يستكشف التحليل البيانات باستخدام Pandas. تقسّم K-Means المغادرين إلى ثلاث مجموعات بعد توحيد مقياسي الرضا والتقييم. لا تثبت هذه الارتباطات علاقة سببية.",
          ),
          "Employee_Turnover_Analytics.py",
        ],
        [
          t("Balancing training data", "موازنة بيانات التدريب"),
          t(
            "After an 80/20 split, SMOTE generated minority examples only in the training set. Oversampling came before five-fold validation, so related synthetic points could occur across folds.",
            "بعد التقسيم بنسبة ٨٠ إلى ٢٠، أنشأت SMOTE أمثلة للفئة الأقل في التدريب فقط. سبق ذلك التحقّق المتقاطع بخمس طيّات، لذا قد تتوزّع أمثلة اصطناعية مترابطة بينها.",
          ),
          "Employee_Turnover_Analytics.ipynb",
        ],
        [
          t("Reading the model scores", "قراءة نتائج النماذج"),
          t(
            "For departures, Random Forest reached 0.99 precision, 0.97 recall and 0.98 F1 in training cross-validation. Gradient Boosting scored 0.96 F1 and logistic regression 0.80. The report selects Random Forest with a test ROC AUC of 0.995.",
            "للمغادرين، بلغت دقّة التنبؤ الإيجابي للغابة العشوائية ٠٫٩٩ والاسترجاع ٠٫٩٧ ودرجة F1 مقدار ٠٫٩٨ في التحقّق المتقاطع. حقّق التعزيز التدريجي ٠٫٩٦ والانحدار اللوجستي ٠٫٨٠ في F1. اختار التقرير الغابة العشوائية بمساحة تحت منحنى ROC قدرها ٠٫٩٩٥ على الاختبار.",
          ),
          "Employee_Turnover_Analytics.py",
        ],
      ],
    },
  };
}
