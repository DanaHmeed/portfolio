import Image from "next/image";
import { useEffect, useState } from "react";
import type { Project } from "../lib/content";
import { files, stages, story, type Stage } from "../lib/evenza";
import { messages } from "../lib/i18n";
import { usePreferences } from "./preferences-provider";
import { ArrowOutIcon } from "./icons";
import "./evenza.css";

function Print({ code }: { code: boolean }) {
  // Deliberately illustrative, with no ticket data.
  if (!code) return <div className="ez-bars" />;
  return (
    <svg viewBox="0 0 25 25" fill="currentColor">
      {[0, 18, 450].map((n) => (
        <path
          key={n}
          transform={`translate(${n % 25} ${Math.floor(n / 25)})`}
          fillRule="evenodd"
          d="M0 0H7V7H0Z M1 1V6H6V1Z M2 2H5V5H2Z"
        />
      ))}
      <path
        d={Array.from({ length: 625 }, (_, i) => {
          const x = i % 25,
            y = Math.floor(i / 25);
          return (x < 8 && (y < 8 || y > 16)) ||
            (x > 16 && y < 8) ||
            (i * 43 + i * i * 17 + x * y) % 97 < 48
            ? ""
            : `M${x} ${y}h1v1h-1Z`;
        }).join("")}
      />
    </svg>
  );
}

function Ticket({ stage }: { stage: Stage }) {
  const { locale } = usePreferences();
  const t = story[locale];
  const index = stages.indexOf(stage);
  return (
    <div className="ez-ticket" data-state={stage} aria-hidden="true">
      <div className="ez-poster" dir="ltr">
        <div className="ez-brand">
          <span>◩ Evenza</span>
          <span dir="auto">{t.admission}</span>
        </div>
        <b>
          Signal
          <br />
          Summit
        </b>
        <svg
          className="ez-waves"
          viewBox="0 0 400 170"
          preserveAspectRatio="none"
        >
          <circle cx="317" cy="59" r="52" fill="#ffda97" />
          {Array.from({ length: 45 }, (_, i) => (
            <path
              key={i}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6 + i * 0.026}
              d={`M-5 ${52 + i * 3.1} C 70 ${-35 + i * 6}, 118 ${175 - i * 1.4}, 220 ${85 + i * 1.9} S 332 ${136 - i * 2.8}, 406 ${19 + i * 3.9}`}
            />
          ))}
        </svg>
        <div className="ez-date">
          <span dir="auto">{t.date}</span>
          <span>19:00</span>
          <span dir="auto">{t.place}</span>
        </div>
      </div>
      <div className="ez-stub">
        <strong>{t.status[index]}</strong>
        <div className="ez-code" key={stage}>
          <Print code={index >= 2} />
        </div>
        <span dir="ltr">{index === 0 ? "USD 35.00" : "EV–02684"}</span>
        {index >= 3 && (
          <b className="ez-stamp" key={"stamp-" + stage}>
            {index === 3 ? "✓" : "×"} {t.status[index]}
          </b>
        )}
      </div>
    </div>
  );
}

export function Evenza({ project }: { project: Project }) {
  const { locale } = usePreferences();
  const t = story[locale],
    work = messages[locale].work;
  const [role, setRole] = useState(0);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => setOpen(location.hash === "#evenza-build");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (open) document.getElementById("evenza-build")?.scrollIntoView();
  }, [open]);
  return (
    <article className="ez" id="evenza" aria-labelledby="ez-name">
      <div className="ez-layout">
        <header>
          <div className="ez-meta">
            <span>01</span>
            {t.type} <span>{project.year}</span>
          </div>
          <h3 id="ez-name" dir="ltr">
            Evenza
          </h3>
          <p>{t.intro}</p>
          <div className="ez-links">
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              {work.live}
              <ArrowOutIcon size={16} />
            </a>
            <a href={project.sourceUrl} target="_blank" rel="noreferrer">
              {work.source}
              <ArrowOutIcon size={16} />
            </a>
            <a
              href={open ? "#evenza" : "#evenza-build"}
              aria-expanded={open}
              aria-controls="evenza-build"
            >
              {t.explore} {open ? "↑" : "↓"}
            </a>
          </div>
        </header>
        <div className="ez-scene">
          <div className="ez-label">
            <i />
            {t.demo} <span dir="ltr">0{step + 1} / 05</span>
          </div>
          <Ticket stage={stages[step]} />
          <span className="ez-reader">
            Signal Summit · {t.date} · 19:00 · {t.place} · USD 35
          </span>
          <div className="ez-track">
            {t.steps.map((label, i) => (
              <button
                key={i}
                aria-current={step === i ? "step" : undefined}
                onClick={() => setStep(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="ez-story">
          <div className="ez-roles" role="group" aria-label={t.perspective}>
            {t.roles.map((label, i) => (
              <button
                key={i}
                aria-pressed={role === i}
                onClick={() => setRole(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h4>{t.title[step]}</h4>
            <p>{t.descriptions[step][role]}</p>
          </div>
          <button
            className="ez-action"
            onClick={() => setStep((step + 1) % stages.length)}
          >
            {t.actions[step]}{" "}
            <span aria-hidden="true">{step === 4 ? "↻" : "→"}</span>
          </button>
        </div>
      </div>
      <section id="evenza-build" aria-label={t.depth}>
        {open && (
          <div className="ez-notes">
            <div>
              <h4>{t.depth}</h4>
              <Image
                {...project.image}
                alt={project.image.alt}
                sizes="(max-width:760px) 100vw, 38vw"
              />
              <p>{t.caption}</p>
            </div>
            <div>
              {t.notes.map(([title, body], i) => (
                <details key={i} open={i === 1}>
                  <summary>{title}</summary>
                  <p>{body}</p>
                  <a
                    href={
                      project.sourceUrl +
                      "/blob/33353fd798a105becdd3d9ccc4544110d98544ca/" +
                      files[i].split("/").map(encodeURIComponent).join("/")
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.source} ↗
                  </a>
                </details>
              ))}
              <a href="#evenza">{project.title} ↑</a>
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
