import { useState } from "react";
import data from "../../lib/turnover.json";
import type { Translate } from "./stories";

// Aggregated from HR_comma_sep.csv. Each tuple is [bin, stayed, left].
// Scores use tenths, lower-inclusive. The final bin includes 1.00.
export default function Chart({ t }: { t: Translate }) {
  const [axis, change] = useState(0),
    [selected, pick] = useState(4),
    [rates, mode] = useState(false);
  const labels = [
    t("Satisfaction", "الرضا"),
    t("Evaluation", "التقييم"),
    t("Tenure (years)", "الخدمة بالسنوات"),
    t("Projects", "المشاريع"),
  ];
  const rows = [
    data.satisfaction_level,
    data.last_evaluation,
    data.time_spend_company,
    data.number_project,
  ][axis];
  const max = rates
    ? 100
    : Math.ceil(Math.max(...rows.map(([, a, b]) => a + b)) / 1000) * 1000;
  const [x, stay, left] = rows[selected];
  const range = (v: number) =>
    axis < 2
      ? (v / 10).toFixed(2) +
        "–" +
        (v === 9 ? "1.00" : ((v * 10 + 9) / 100).toFixed(2))
      : String(v);
  const percent = (a: number, b: number) =>
    ((100 * b) / (a + b)).toFixed(1) + "%";
  return (
    <div>
      <div className="graph">
        <div className="axes">
          {labels.map((label, i) => (
            <button
              aria-pressed={axis === i}
              key={i}
              onClick={() => {
                change(i);
                pick(0);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="ruler">
          <span>
            {t("■ Left", "■ غادروا")}　<i>{t("■ Stayed", "■ بقوا")}</i>
          </span>
          <button aria-pressed={rates} onClick={() => mode(!rates)}>
            {rates
              ? t("Show counts", "عرض الأعداد")
              : t("Show share (%)", "عرض النسب (%)")}{" "}
            ⇄
          </button>
        </div>
        <div className="plot" dir="ltr">
          <div className="scale">
            {[max, max / 2, 0].map((n) => (
              <span key={n}>
                {n}
                {rates ? "%" : ""}
              </span>
            ))}
          </div>
          {rows.map(([v, a, b], i) => (
            <button
              key={i}
              aria-label={
                labels[axis] +
                " " +
                range(v) +
                " · " +
                t("Left", "غادروا") +
                " " +
                b +
                " / " +
                (a + b) +
                " · " +
                percent(a, b)
              }
              aria-pressed={selected === i}
              onClick={() => pick(i)}
            >
              <i
                style={{
                  height: (rates ? (100 * a) / (a + b) : (100 * a) / max) + "%",
                }}
              />
              <b
                style={{
                  height: (rates ? (100 * b) / (a + b) : (100 * b) / max) + "%",
                }}
              />
              <small>{axis < 2 ? (v / 10).toFixed(1) : v}</small>
            </button>
          ))}
        </div>
        <div className="insight" aria-live="polite">
          <strong dir="ltr">{percent(stay, left)}</strong>
          <div>
            {labels[axis]} <bdi>{range(x)}</bdi>
            <br />
            {t("Departures", "المغادرون")}{" "}
            <bdi>
              {left} / {stay + left}
            </bdi>
          </div>
        </div>
        <p>
          {t(
            "Select a bar for exact counts. These groups describe observed departures. They cannot tell us why someone left.",
            "اختر عمودًا لمعرفة العدد الدقيق. تعرض المجموعات حالات المغادرة المسجّلة ولا تحدّد أسبابها.",
          )}
        </p>
      </div>
      <Models t={t} />
    </div>
  );
}

// Class 1 rows of the notebook's three cross-validation reports.
function Models({ t }: { t: Translate }) {
  const [metric, pick] = useState(2);
  const metrics = [
    t("Precision", "دقّة التنبؤ الإيجابي"),
    t("Recall", "الاسترجاع"),
    "F1",
  ];
  const scores = [
    [0.78, 0.82, 0.8],
    [0.98, 0.95, 0.96],
    [0.99, 0.97, 0.98],
  ];
  return (
    <details className="models">
      <summary>{t("Compare the three models", "قارن النماذج الثلاثة")}</summary>
      <div className="axes">
        {metrics.map((name, i) => (
          <button key={i} aria-pressed={i === metric} onClick={() => pick(i)}>
            {name}
          </button>
        ))}
      </div>
      <p>
        {
          [
            t(
              "Of the predicted departures, how many were correct?",
              "كم مغادرة متوقّعة تحقّقت فعلًا؟",
            ),
            t(
              "Of the actual departures, how many did the model find?",
              "كم حالة مغادرة فعلية اكتشفها النموذج؟",
            ),
            t(
              "F1 combines precision and recall. A higher score needs both.",
              "تجمع درجة F1 بين الدقّة والاسترجاع، وتحتاج إلى ارتفاعهما معًا.",
            ),
          ][metric]
        }
      </p>
      <div aria-live="polite">
        {["Logistic Regression", "Gradient Boosting", "Random Forest"].map(
          (name, i) => (
            <div className="score" key={name}>
              <bdi>{name}</bdi>
              <span>
                <i style={{ width: scores[i][metric] * 100 + "%" }} />
              </span>
              <b>{scores[i][metric].toFixed(2)}</b>
            </div>
          ),
        )}
      </div>
      <p>
        {t(
          "Departure class · five-fold validation on SMOTE-balanced training data. The test set was held out.",
          "فئة المغادرين · تحقّق متقاطع بخمس طيّات على بيانات تدريب متوازنة باستخدام SMOTE. حُفظت بيانات الاختبار منفصلة.",
        )}
      </p>
    </details>
  );
}
