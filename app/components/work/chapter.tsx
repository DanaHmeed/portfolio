import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Project } from "../../lib/content";
import { usePreferences } from "../preferences-provider";
import { ArrowOutIcon } from "../icons";
import { stories, type Translate } from "./stories";
import { Quota } from "./quota";
import { Review, Agent } from "./code";
import { Feeds, Clinic } from "./records";
import "./work.css";
import "./visuals.css";

const Chart = dynamic(() => import("./chart"), {
  loading: () => <div className="plot-space" />,
});
const demos = {
  quotacore: Quota,
  critiq: Review,
  "ai-coding-agent": Agent,
  gator: Feeds,
  medidesk: Clinic,
  "turnover-analytics": Chart,
};
export function WorkIndex({ projects }: { projects: readonly Project[] }) {
  const { locale } = usePreferences();
  return (
    <nav
      className="work-index"
      aria-label={locale === "ar" ? "فهرس المشاريع" : "Project index"}
    >
      {projects.map((p, i) => (
        <a key={p.slug} href={"#" + p.slug}>
          <small>0{i + 1}</small>
          <bdi>{p.title}</bdi>
        </a>
      ))}
    </nav>
  );
}
export function Chapter({
  project: p,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { locale } = usePreferences();
  const t: Translate = (en, ar) => (locale === "ar" ? ar : en);
  const id = p.slug as keyof typeof demos;
  const Demo = demos[id],
    story = stories(t)[id],
    build = id + "-build";
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function sync() {
      setOpen(location.hash === "#" + build);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [build]);
  useEffect(() => {
    if (open) document.getElementById(build)?.scrollIntoView();
  }, [open, build]);
  return (
    <article id={id} className={"chapter " + id} aria-labelledby={id + "-name"}>
      <div className="composition">
        <header>
          <div className="folio">
            <span>0{index + 1}</span>
            {p.category} <bdi>{p.year}</bdi>
          </div>
          <h3 id={id + "-name"}>
            <bdi>{p.title}</bdi>
          </h3>
          {(index === 3 || index === 4) && (
            <small className="credit">
              {t("Course project", "مشروع تعليمي")} / Boot.dev
            </small>
          )}
          <p>{story.lead}</p>
          <div className="sources">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer">
                {t("Live product", "عرض المشروع")} <ArrowOutIcon size={16} />
              </a>
            )}
            <a href={p.sourceUrl} target="_blank" rel="noreferrer">
              {t("Source code", "الشيفرة المصدرية")} <ArrowOutIcon size={16} />
            </a>
            <a
              href={"#" + (open ? id : build)}
              aria-expanded={open}
              aria-controls={build}
            >
              {t("Explore build", "كيف بُني؟")} {open ? "↑" : "↓"}
            </a>
          </div>
        </header>
        <Demo t={t} />
      </div>
      <section id={build} aria-label={t("Engineering notes", "تفاصيل التنفيذ")}>
        {open && (
          <div className="notes">
            <div>
              <h4>
                {t("Inside", "داخل")} <bdi>{p.title}</bdi>
              </h4>
              {(index === 2 || index === 5) && (
                <Image
                  {...p.image}
                  alt={p.image.alt}
                  sizes="(max-width:760px) 90vw,32vw"
                />
              )}
              <p dir="ltr">{p.technologies.join(" · ")}</p>
            </div>
            <div>
              {story.notes.map(([title, body, path], i) => (
                <details key={i} open={i === 0}>
                  <summary>{title}</summary>
                  <p>{body}</p>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={
                      p.sourceUrl +
                      "/blob/" +
                      (id === "critiq" ? "development" : "main") +
                      "/" +
                      path
                    }
                  >
                    {t("View code", "عرض الشيفرة")} ↗
                  </a>
                </details>
              ))}
              <a href={"#" + id}>{p.title} ↑</a>
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
