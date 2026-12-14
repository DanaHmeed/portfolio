import { useState } from "react";
import type { Translate } from "./stories";

export function Review({ t }: { t: Translate }) {
  const [step, set] = useState(0),
    [before, compare] = useState(false);
  const edited = step >= 2 && !before;
  return (
    <div className="review">
      <div className="editor" dir="ltr">
        <div className="ruler">
          <b>TS　format.ts</b>
          <span dir="auto">{t("Review example", "مثال مراجعة")}</span>
        </div>
        <code>
          <span>15</span>
          <i>for</i> (const [unit, ms] of units) {"{"}
        </code>
        <code>
          <span>16</span> <i>if</i> (absMs &gt;= ms) {"{"}
        </code>
        <code>
          <span>17</span> <i>return</i> new Intl.RelativeTimeFormat(
        </code>
        <code>
          <span> </span> undefined, {"{"} numeric: &apos;auto&apos; {"}"}
        </code>
        <code>
          <span>18</span> ).format(Math.round(-diffMs / ms),
        </code>
        <code>
          <span>19</span> unit
        </code>
        <code>
          <span>20</span> )
        </code>
        <code>
          <span>21</span> {"}"}
        </code>
        <code>
          <span>22</span>
          {"}"}
        </code>
        {edited && (
          <code className="removed">
            <span>−</span> return &apos;just now&apos;
          </code>
        )}
        <button
          className="focus-line"
          onClick={() => {
            set(step ? 0 : 1);
            compare(false);
          }}
          aria-expanded={step > 0}
        >
          <code>
            <span>24</span> <i>return</i>{" "}
            <b>{edited ? "formatSeconds(diffMs)" : "'just now'"}</b>
          </code>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M3 4H21V17H10L5 21V17H3Z M7 9H17M7 12H13" />
          </svg>
        </button>
        <code>
          <span>25</span>
          {"}"}
        </code>
        {edited && (
          <div className="addition">
            <code>
              <span>+</span>function formatSeconds(ms: number) {"{"}
            </code>
            <code>
              <span>+</span> return new Intl.RelativeTimeFormat()
            </code>
            <code>
              <span>+</span> .format(Math.round(-ms / 1000), &apos;second&apos;)
            </code>
            <code>
              <span>+</span>
              {"}"}
            </code>
          </div>
        )}
        <div className="compare">
          {step >= 2 && (
            <>
              <button aria-pressed={before} onClick={() => compare(true)}>
                {t("Original", "الأصل")}
              </button>
              <button aria-pressed={!before} onClick={() => compare(false)}>
                {t("Revision", "التعديل")}
              </button>
            </>
          )}
        </div>
      </div>
      <div className="thread">
        <div className="ruler">
          <b>{t("Line 24", "السطر ٢٤")}</b>
          <span>
            {step === 3
              ? t("✓ Completed", "✓ مكتملة")
              : t("In review", "قيد المراجعة")}
          </span>
        </div>
        <div aria-live="polite">
          {step === 0 ? (
            <p>
              {t(
                "What does the interface show for a comment posted 58 seconds ago? Open the highlighted line.",
                "ماذا تعرض الواجهة لتعليق نُشر قبل ٥٨ ثانية؟ افتح السطر المميّز.",
              )}
            </p>
          ) : (
            <div className="reply">
              <b>{t("Reviewer", "المراجع")}</b>
              <p>
                {t(
                  "The minute label respects the reader’s language, but “just now” always appears in English. Could we format seconds with Intl too?",
                  "تراعي الدقائق لغة القارئ، لكن عبارة «الآن» تظهر دائمًا بالإنجليزية. هل يمكن تنسيق الثواني باستخدام Intl أيضًا؟",
                )}
              </p>
            </div>
          )}
          {step >= 2 && (
            <div className="reply">
              <b>{t("Author", "الكاتب")}</b>
              <p>
                {t(
                  "The new helper formats the time difference in seconds. In English this example now reads “58 seconds ago”.",
                  "تُنسّق الدالة الجديدة الفرق بالثواني حسب لغة المتصفّح. في المتصفّح العربي يظهر المثال «قبل ٥٨ ثانية».",
                )}
              </p>
            </div>
          )}
        </div>
        <button
          className="primary"
          onClick={() => {
            set((step + 1) % 4);
            compare(false);
          }}
        >
          {
            [
              t("Read comment", "اقرأ التعليق"),
              t("Reply and revise", "ردّ وعدّل"),
              t("Complete review", "أكمل المراجعة"),
              t("Replay", "إعادة العرض"),
            ][step]
          }{" "}
          {step === 3 ? "↺" : "↗"}
        </button>
      </div>
    </div>
  );
}

export function Agent({ t }: { t: Translate }) {
  const [step, set] = useState(0);
  const steps = [
    [
      "get_files_info",
      ".",
      t("Locate the test suite", "تحديد ملف الاختبارات"),
      "pkg/    main.py    tests.py",
    ],
    [
      "get_file_content",
      "pkg/calculator.py",
      t("Read the precedence table", "قراءة جدول الأولويات"),
      '"+": 1,  "-": 1,  "*": 2,  "/": 2',
    ],
    [
      "get_file_content",
      "tests.py",
      t("Check existing coverage", "فحص الاختبارات الحالية"),
      'evaluate("3 * 4 + 5")  →  17',
    ],
    [
      "write_file",
      "tests.py",
      t("Add a case with addition first", "إضافة حالة تبدأ بالجمع"),
      '+ def test_precedence(self):\n+   result = self.calculator.evaluate(\n+       "3 + 4 * 5")\n+   self.assertEqual(result, 23)',
    ],
    [
      "run_python_file",
      "tests.py",
      t("Expected test result", "النتيجة المتوقّعة"),
      "3 + 4 * 5  →  23   ✓",
    ],
  ];
  const [tool, file, title, output] = steps[step];
  return (
    <div className="agent">
      <div className="ruler">
        <b>{t("Simulated tool calls", "محاكاة استدعاء الأدوات")}</b>
        <span dir="ltr">0{step + 1} / 05</span>
      </div>
      <h4>
        {t(
          "“Add a test that catches a broken order of operations.”",
          "«أضف اختبارًا يكشف الخطأ في أولوية العمليات.»",
        )}
      </h4>
      <div className="agent-grid" dir="ltr">
        <div className="tree">
          <b>calculator/</b>
          {["main.py", "pkg/calculator.py", "tests.py"].map((f) => (
            <div className={file === f ? "active" : ""} key={f}>
              {f}
            </div>
          ))}
        </div>
        <div className="tool" key={step} aria-live="polite">
          <strong>{tool}</strong>
          <small>{file}</small>
          <pre>{output}</pre>
        </div>
      </div>
      <div className="step-tools">
        <button
          aria-label={t("Previous tool", "الأداة السابقة")}
          disabled={!step}
          onClick={() => set(step - 1)}
        >
          ←
        </button>
        <span>{title}</span>
        <button onClick={() => set((step + 1) % 5)}>
          {step === 4 ? t("Replay", "إعادة") : t("Next tool", "الأداة التالية")}{" "}
          {step === 4 ? "↺" : "→"}
        </button>
      </div>
    </div>
  );
}
