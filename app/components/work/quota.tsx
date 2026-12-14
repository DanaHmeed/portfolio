import { useState } from "react";
import type { Translate } from "./stories";

type User = 0 | 1;
const limits = [4, 8];
const start = {
  counts: [3, 4],
  serial: 0,
  log: [] as { who: User; id: number; verdict: number }[],
};
// Each one-page request sees the balance committed by the preceding lock holder.
function run(state: typeof start, users: User[]) {
  const counts = [...state.counts];
  let serial = state.serial;
  const log = users.map((who) => {
    const verdict =
      counts[0] + counts[1] >= 8 ? 1 : counts[who] >= limits[who] ? 2 : 0;
    if (!verdict) counts[who]++;
    return { who, id: ++serial, verdict };
  });
  return { counts, serial, log };
}
function Roadmap({ t }: { t: Translate }) {
  const features = [
    [
      t("API key lifecycle", "إدارة مفاتيح API"),
      t(
        "Issue multiple keys per account, set expiry dates and revoke old keys independently.",
        "إصدار عدة مفاتيح للحساب وتحديد تاريخ انتهاء كل مفتاح وإلغاء المفاتيح القديمة بصورة مستقلة.",
      ),
    ],
    [
      t("Multiple quota windows", "فترات متعددة للحصة"),
      t(
        "Combine hourly, daily and monthly limits on one plan using SQL time windows and rule evaluation.",
        "جمع الحدود الساعية واليومية والشهرية في خطة واحدة باستخدام استعلامات SQL وتقييم القواعد.",
      ),
    ],
    [
      t("Usage analytics", "لوحة تحليل الاستهلاك"),
      t(
        "Extend monthly reports with a dashboard for top users, accepted and rejected requests, and percentage consumed.",
        "توسيع التقارير الشهرية بلوحة تعرض أعلى المستخدمين استهلاكًا والطلبات المقبولة والمرفوضة ونسبة الاستهلاك.",
      ),
    ],
    [
      t("Alerts and webhooks", "التنبيهات وإشعارات الويب"),
      t(
        "Notify the customer’s backend at 80% and 100% usage. Retry failed deliveries in background jobs.",
        "إشعار خادم العميل عند استهلاك ٨٠٪ و١٠٠٪ وإعادة المحاولة في الخلفية عند فشل التسليم.",
      ),
    ],
    [
      t("Rate limiting", "تحديد معدّل الطلبات"),
      t(
        "Use Redis to cap HTTP traffic separately from billable units, for example 100 requests per minute.",
        "استخدام Redis لتحديد معدّل طلبات HTTP بمعزل عن وحدات الاستهلاك، مثل ١٠٠ طلب في الدقيقة.",
      ),
    ],
  ];
  return (
    <details className="road">
      <summary>
        {t("Planned extensions", "توسّعات مخطّطة")} <bdi>05</bdi>
      </summary>
      {features.map(([title, desc], i) => (
        <div key={i}>
          <small>
            {i < 2
              ? t("High priority", "أولوية عالية")
              : t("Medium priority", "أولوية متوسطة")}
          </small>
          <b>{title}</b>
          <p>{desc}</p>
        </div>
      ))}
    </details>
  );
}
export function Quota({ t }: { t: Translate }) {
  const [q, set] = useState(start),
    [replay, retry] = useState(false);
  const users = [t("Ahmad", "أحمد"), t("Sara", "سارة")];
  const total = q.counts[0] + q.counts[1];
  const verdicts = [
    t("Accepted", "مقبول"),
    t("Account full", "نفدت حصة الحساب"),
    t("User limit", "نفدت حصة المستخدم"),
  ];
  function send(ids: User[]) {
    retry(false);
    set((s) => run(s, ids));
  }
  return (
    <>
      <div className="console-q">
        <div className="ruler">
          <b>DocuFlow</b>
          <span>
            {t("Sample month · 1 page = 1 unit", "شهر افتراضي · صفحة لكل وحدة")}
          </span>
        </div>
        <div className="circuit" dir="ltr">
          <div className="terminals">
            {users.map((name, i) => (
              <button key={i} onClick={() => send([i as User])}>
                <b>
                  {name}{" "}
                  <small>
                    {q.counts[i]}/{limits[i]}
                  </small>
                </b>
                <span dir="auto">{t("Send page", "أرسل صفحة")} ↗</span>
              </button>
            ))}
          </div>
          <svg
            viewBox="0 0 300 180"
            preserveAspectRatio="none"
            key={q.serial + String(replay)}
            aria-hidden="true"
          >
            {[0, 1].map((i) => (
              <g key={i}>
                <path
                  d={`M0 ${i ? 140 : 40} H55 Q75 ${i ? 140 : 40} 95 ${i ? 120 : 60} L125 90 H300`}
                />
                {q.log.some((row) => row.who === i) && (
                  <path
                    className="packet"
                    style={{
                      animationDelay: i && q.log.length > 1 ? ".38s" : "0s",
                    }}
                    d={`M0 ${i ? 140 : 40} H55 Q75 ${i ? 140 : 40} 95 ${i ? 120 : 60} L125 90 H300`}
                  />
                )}
              </g>
            ))}
          </svg>
          <div className="lock">
            <svg
              viewBox="0 0 30 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M7 14V9a8 8 0 0 1 16 0v5M3 14h24v17H3zM15 20v5" />
            </svg>
            <small>FOR UPDATE</small>
          </div>
          <div className="balance">
            <small>{t("Shared usage", "الاستهلاك المشترك")}</small>
            <strong>
              {total}
              <em>/8</em>
            </strong>
            <div>
              {Array.from({ length: 8 }, (_, i) => (
                <i className={i < total ? "spent" : ""} key={i} />
              ))}
            </div>
          </div>
        </div>
        <div className="decision" aria-live="polite">
          {!q.log.length
            ? t(
                "Send both pages together, or pick a user to send one page.",
                "أرسل الصفحتين معًا أو اختر مستخدمًا واحدًا أعلاه.",
              )
            : q.log.map(({ id, who, verdict }) => (
                <span key={id + String(replay)}>
                  <bdi>#{id}</bdi> {users[who]} · {verdicts[verdict]}{" "}
                  <bdi>{verdict || replay ? "+0" : "+1"}</bdi>
                </span>
              ))}
          {replay &&
            t(
              "Stored decisions. No extra units.",
              "نتائج محفوظة من دون استهلاك إضافي.",
            )}
        </div>
      </div>
      <div className="q-actions">
        <div className="controls">
          <button className="primary" onClick={() => send([0, 1])}>
            {t("Send together", "أرسل معًا")} ↗
          </button>
          <button disabled={!q.serial} onClick={() => retry(true)}>
            {t("Retry last batch", "أعد المحاولة")}
          </button>
          <button
            onClick={() => {
              set(start);
              retry(false);
            }}
          >
            {t("Reset", "إعادة ضبط")} ↺
          </button>
        </div>
        <button
          className="limit-example"
          onClick={() => {
            retry(false);
            set(run({ ...start, counts: [4, 2] }, [0, 1]));
          }}
        >
          {t("Try a full user quota", "جرّب نفاد حصة مستخدم")} ↗
        </button>
        <p>
          {q.log.some((row) => row.verdict === 2)
            ? t(
                "Ahmad has used all four pages. Sara can still use the shared balance. A rejected page costs neither user a unit.",
                "استهلك أحمد صفحاته الأربع، وما زالت سارة تستطيع استخدام الرصيد المشترك. لا تستهلك الصفحة المرفوضة أي وحدة.",
              )
            : t(
                "PostgreSQL locks the account row first, checks the request ID, then evaluates both limits. Only accepted pages advance the counters.",
                "يقفل PostgreSQL صف الحساب، ويفحص معرّف الطلب، ثم يتحقّق من الحدّين. لا تتغيّر العدّادات إلا عند قبول الصفحة.",
              )}
        </p>
        <Roadmap t={t} />
      </div>
    </>
  );
}
