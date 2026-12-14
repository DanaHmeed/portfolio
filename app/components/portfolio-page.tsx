"use client";

import { ApplicationStack } from "./application-stack";

import { profile } from "@/app/lib/content";
import { EngineeringProfile } from "./engineering-profile";
import { messages } from "@/app/lib/i18n";
import { usePreferences } from "./preferences-provider";
import { ArrowOutIcon } from "./icons";
import { Chapter, WorkIndex } from "./work/chapter";
import { Evenza } from "./evenza";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PortfolioPage() {
  const { locale } = usePreferences();
  const copy = messages[locale];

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
        <ApplicationStack />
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

      <EngineeringProfile />
      <SiteFooter />
    </main>
  );
}
