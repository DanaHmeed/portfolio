"use client";

import { motion, useReducedMotion } from "framer-motion";

import { profile } from "@/app/lib/content";
import { motionTiming } from "@/app/lib/motion";
import { messages } from "@/app/lib/i18n";
import { usePreferences } from "./preferences-provider";
import { ArrowOutIcon } from "./icons";
import { Chapter, WorkIndex } from "./work/chapter";
import { Evenza } from "./evenza";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const technologyMarks: Readonly<Record<string, string>> = {
  React: "R",
  "Next.js": "N",
  Angular: "A",
  TypeScript: "TS",
  "Tailwind CSS": "TW",
  "Node.js": "ND",
  NestJS: "NS",
  PostgreSQL: "PG",
  MySQL: "MY",
  Prisma: "PR",
  SQL: "SQ",
  Python: "PY",
  "Scikit-learn": "SK",
  Pandas: "PD",
  Groq: "GQ",
  LLaMA: "LM",
};

export function PortfolioPage() {
  const { locale } = usePreferences();
  const copy = messages[locale];
  const reduceMotion = useReducedMotion();
  return (
    <main id="top">
      <SiteHeader />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy page-enter">
          <div className="availability">
            <span aria-hidden="true" />
            {copy.hero.status}
          </div>
          <p className="hero-eyebrow">{copy.hero.eyebrow}</p>
          <h1 id="hero-title">{copy.hero.title}</h1>
          <p className="hero-body">{copy.hero.body}</p>
          <div className="hero-actions">
            <a className="primary-link" href="#work">
              {copy.hero.primary}
              <ArrowOutIcon size={17} />
            </a>
            <a
              className="text-link"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              {copy.hero.secondary}
            </a>
          </div>
        </div>
        <div className="hero-system page-enter page-enter-follow" dir="ltr">
          <div className="system-top">
            <span>
              DH / {locale === "ar" ? "مسارات المشاريع" : "PROJECT PATHS"}
            </span>
            <span>2026</span>
          </div>
          <svg viewBox="0 0 520 390" aria-label={copy.work.title}>
            <path
              className="system-grid"
              d="M20 50H500M20 130H500M20 210H500M20 290H500M100 20V370M220 20V370M340 20V370M460 20V370"
            />
            <motion.path
              className="signal-path"
              d="M20 290H100V210H220V130H340V210H460V50H500"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.12,
                ease: motionTiming.ease,
              }}
            />
            <circle cx="460" cy="50" r="7" className="signal-node" />
            {[
              ["QuotaCore", "quotacore", 20, 290],
              ["Evenza", "evenza", 108, 210],
              ["Critiq", "critiq", 228, 130],
              ["Gator", "gator", 348, 210],
            ].map(([name, id, x, y]) => (
              <g key={id} transform={`translate(${x} ${y})`}>
              <a href={"#" + id}>
                <rect y="-55" width="108" height="65" fill="transparent" />
                <text x="4" y="-15">
                  {name} ↗
                </text>
                <circle r="5" fill="var(--ink)" />
              </a>
              </g>
            ))}
          </svg>
          <a className="system-bottom" href="#work">
            <span>{copy.work.title}</span>
            <span>01 — 07 ↓</span>
          </a>
        </div>
        <p className="hero-detail">{copy.hero.detail}</p>
      </section>

      <section className="work" id="work">
        <Reveal className="section-intro" variant="slide">
          <h2>{copy.work.title}</h2>
          <p>{copy.work.intro}</p>
        </Reveal>
        <WorkIndex projects={copy.projects} />
        <div className="project-list" id="project-list">
          {copy.projects.map((project, index) =>
            index === 0 ? (
              <Evenza key={project.slug} project={project} />
            ) : (
              <Chapter key={project.slug} project={project} index={index} />
            ),
          )}
        </div>
      </section>

      <section className="capabilities" id="capabilities">
        <Reveal className="section-intro">
          <h2>{copy.capabilities.title}</h2>
          <p>{copy.capabilities.intro}</p>
        </Reveal>
        <div className="capability-list">
          {copy.capabilityGroups.map((group, index) => (
            <div className="capability-row" key={group.title}>
              <span>0{index + 1}</span>
              <h3>{group.title}</h3>
              <div>
                <p>{group.description}</p>
                <div className="stack-work">
                  {[
                    [0, 2, 5],
                    [1, 4],
                    [3, 6],
                  ][index].map((i) => (
                    <a key={i} href={"#" + copy.projects[i].slug}>
                      <bdi>{copy.projects[i].title}</bdi> ↗
                    </a>
                  ))}
                </div>
              </div>
              <ul>
                {group.tools.map((tool, toolIndex) => (
                  <Reveal
                    as="li"
                    variant="rise"
                    delay={toolIndex * motionTiming.stagger}
                    key={tool}
                  >
                    <span className="technology-mark" aria-hidden="true">
                      {technologyMarks[tool] ?? tool.slice(0, 2).toUpperCase()}
                    </span>
                    <span>{tool}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <Reveal className="about-layout" variant="slide">
          <span className="about-mark">DH / 02</span>
          <h2>{copy.about.title}</h2>
          <div className="about-copy">
            <p>{copy.about.body}</p>
            <p>{copy.about.detail}</p>
          </div>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}
