import { useState } from "react";
import type { Translate } from "./stories";

export function Feeds({ t }: { t: Translate }) {
  const feeds = [
    ["Byte", t("Inside a query plan", "داخل خطة استعلام")],
    ["Field", t("Drawing with type", "الرسم بالحروف")],
    ["Loop", t("A tiny RSS reader", "قارئ RSS صغير")],
  ];
  const [reader, select] = useState(0),
    [lists, update] = useState([
      [true, false, true],
      [false, true, false],
    ]),
    [cmd, command] = useState("browse");
  const active = lists[reader];
  const [phase, advance] = useState(0);
  const pipeline = [
    [
      "npm run start agg 1m",
      t(
        "The aggregator requests an RSS document every minute in this example.",
        "في هذا المثال يجلب المجمّع مستند RSS كل دقيقة.",
      ),
    ],
    [
      "XMLParser",
      t(
        "Each item supplies the title and URL of a post.",
        "يقدّم كل عنصر عنوان المقال ورابطه.",
      ),
    ],
    [
      "posts.url",
      t(
        "PostgreSQL skips a URL already stored, even if two readers follow the feed.",
        "يتجاهل PostgreSQL الروابط المحفوظة حتى لو تابع المصدر قارئان.",
      ),
    ],
    [
      "npm run start browse",
      t(
        "The query joins posts to the current reader’s follows, newest first.",
        "يربط الاستعلام المقالات بمتابعات القارئ الحالي ويبدأ بالأحدث.",
      ),
    ],
  ];
  function toggle(i: number) {
    command(
      (active[i] ? "unfollow " : "follow ") +
        "https://" +
        feeds[i][0].toLowerCase() +
        ".example/rss",
    );
    update(
      lists.map((row, r) =>
        r === reader ? row.map((v, j) => (j === i ? !v : v)) : row,
      ),
    );
  }
  return (
    <div className="feeds">
      <div className="ruler">
        <b>{t("Sample feeds", "مصادر افتراضية")}</b>
        <span>
          {t("Reader", "القارئ")}{" "}
          {["Noor", "Ali"].map((name, i) => (
            <button
              key={name}
              aria-pressed={i === reader}
              onClick={() => {
                select(i);
                command("browse");
              }}
            >
              {t(name, ["نور", "علي"][i])}
            </button>
          ))}
        </span>
      </div>
      <div className="river" dir="ltr">
        <div>
          {feeds.map(([name], i) => (
            <button
              key={name}
              aria-pressed={active[i]}
              onClick={() => toggle(i)}
            >
              <b>{name}</b>
              <small>
                {active[i]
                  ? t("− Unfollow", "إلغاء المتابعة")
                  : t("+ Follow", "متابعة")}
              </small>
            </button>
          ))}
        </div>
        <div className="channels">
          <svg
            viewBox="0 0 240 240"
            preserveAspectRatio="none"
            key={reader}
            aria-hidden="true"
          >
            {feeds.map(([name], i) => (
              <g key={name} className={active[i] ? "flowing" : ""}>
                <path
                  d={`M0 ${40 + 80 * i} C70 ${40 + 80 * i} 58 120 120 120 C182 120 170 ${40 + 80 * i} 240 ${40 + 80 * i}`}
                />
              </g>
            ))}
          </svg>
          <svg viewBox="0 0 80 80" aria-hidden="true" className="rss-mark">
            <circle cx="40" cy="40" r="39" />
            <path
              className="rss"
              d="M21 21a38 38 0 0 1 38 38M21 37a22 22 0 0 1 22 22M21 55h7"
            />
          </svg>
        </div>
        <div className="reading" dir="auto" aria-live="polite">
          {feeds.map(([name, title], i) => (
            <div key={name}>
              {active[i] ? (
                <span>
                  <small>
                    {name} · 0{i + 1}
                  </small>
                  <b>{title}</b>
                </span>
              ) : (
                "—"
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="command">
        <code dir="ltr">npm run start {cmd}</code>
        <span>
          {t("Saved posts", "مقالات محفوظة")} 3 / {t("Visible", "ظاهرة")}{" "}
          {active.filter(Boolean).length}
        </span>
      </div>
      <div className="pipeline">
        <div>
          {[
            t("Fetch", "الجلب"),
            t("Parse", "التحليل"),
            t("Store", "الحفظ"),
            t("Browse", "التصفّح"),
          ].map((label, i) => (
            <button
              key={i}
              onClick={() => advance(i)}
              aria-pressed={phase === i}
            >
              {label}
            </button>
          ))}
        </div>
        <p key={phase} aria-live="polite">
          <code dir="ltr">{pipeline[phase][0]}</code>
          {pipeline[phase][1]}
        </p>
      </div>
    </div>
  );
}

export function Clinic({ t }: { t: Translate }) {
  const [step, set] = useState(0),
    [doctor, choose] = useState(0),
    [time, book] = useState(0);
  const doctors = [t("Dr. Lina", "د. لينا"), t("Dr. Samir", "د. سمير")],
    times = ["09:30", "11:00", "14:15"];
  const labels = [
    t("Register patient", "تسجيل المريضة"),
    t("Assign doctor", "اختيار الطبيب"),
    t("Book appointment", "حجز الموعد"),
    t("Open record", "فتح الملف"),
    t("Save visit note", "حفظ الملاحظة"),
    t("Start over", "من البداية"),
  ];
  return (
    <div className="clinic">
      <div className="folder">
        <div className="file-tab">
          {t("Patient file", "ملف المريضة")} <bdi>№ 042</bdi>
        </div>
        <div className="paper">
          <div className="ruler">
            <b>{t("Fictional record", "سجل افتراضي")}</b>
            <span dir="ltr">12 / 05 / 2025</span>
          </div>
          <h4>{t("Maya Nasser", "مايا ناصر")}</h4>
          <div className="fields" aria-live="polite">
            {[
              t("Registration", "التسجيل"),
              t("Doctor", "الطبيب"),
              t("Time", "الموعد"),
              t("Visit", "الزيارة"),
              t("Note", "الملاحظة"),
            ].map((field, i) => (
              <div key={i}>
                <small>{field}</small>
                <b key={step > i ? "done" : "pending"}>
                  {step > i
                    ? [
                        t("Registered", "مسجّلة"),
                        doctors[doctor],
                        times[time],
                        "01",
                        t("Visit documented", "وُثّقت الزيارة"),
                      ][i]
                    : "—"}
                </b>
              </div>
            ))}
          </div>
          {step === 5 && <span className="saved">✓ {t("Filed", "محفوظ")}</span>}
        </div>
      </div>
      <div className="desk">
        <small dir="ltr">0{step + 1} / 06</small>
        <p>
          {
            [
              t("Start a file at reception.", "أنشئ ملفًا في الاستقبال."),
              t("Choose a doctor for Maya.", "اختر طبيبًا لمايا."),
              t("Pick a time for the appointment.", "حدّد وقت الموعد."),
              t(
                "Open Maya’s record for her first visit.",
                "افتح ملف مايا لزيارتها الأولى.",
              ),
              t("Attach a note to this visit.", "أضف ملاحظة لهذه الزيارة."),
              t(
                "The visit and patient share one ID.",
                "ترتبط الزيارة بالمريضة عبر معرّف واحد.",
              ),
            ][step]
          }
        </p>
        {step === 1 || step === 2 ? (
          <div className="choices">
            {(step === 1 ? doctors : times).map((label, i) => (
              <button
                key={i}
                aria-pressed={(step === 1 ? doctor : time) === i}
                onClick={() => (step === 1 ? choose(i) : book(i))}
              >
                {label}
              </button>
            ))}
          </div>
        ) : null}
        <div className="controls">
          <button
            className="primary"
            onClick={() => {
              set((step + 1) % 6);
              if (step === 5) {
                choose(0);
                book(0);
              }
            }}
          >
            {labels[step]} ↗
          </button>
          {step > 0 && (
            <button onClick={() => set(step - 1)}>{t("Back", "رجوع")}</button>
          )}
        </div>
      </div>
    </div>
  );
}
