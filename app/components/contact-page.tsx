"use client";

import { Postage } from "./postage";
import "./contact.css";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { profile } from "@/app/lib/content";
import { messages } from "@/app/lib/i18n";
import {
  contactFields,
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/app/lib/contact";
import { usePreferences } from "./preferences-provider";
import { ArrowOutIcon } from "./icons";
import { SiteHeader } from "./site-header";

const emptyForm: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Hebron",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return <time dir="ltr">{time || "--:--"}</time>;
}

export function ContactPage() {
  const { locale } = usePreferences();
  const copy = messages[locale].contact;
  const [values, setValues] = useState<ContactValues>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<
    "copied" | "draftCopied" | "failed" | "opened" | null
  >(null);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(
      () => setStatus(null),
      status === "opened" || status === "failed" ? 8000 : 3000,
    );
    return () => window.clearTimeout(timer);
  }, [status]);
  const body = [
    values.message.trim(),
    [values.name.trim(), values.email.trim()].filter(Boolean).join(" · "),
  ]
    .filter(Boolean)
    .join("\n\n");
  const draft = [values.subject.trim(), body].filter(Boolean).join("\n\n");

  async function copyText(text: string, kind: "copied" | "draftCopied") {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(kind);
    } catch {
      setStatus("failed");
    }
  }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setStatus(null);
    const first = contactFields.find((field) => nextErrors[field]);
    if (first) {
      (event.currentTarget.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    setStatus("opened");
    window.location.href =
      "mailto:" +
      profile.email +
      "?subject=" +
      encodeURIComponent(values.subject.trim()) +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <>
      <SiteHeader />
      <main className="correspondence" id="top">
        <section className="address page-enter">
          <Link href="/#work" className="return-work">
            <span aria-hidden="true">←</span> {copy.home}
          </Link>
          <h1>
            {copy.title}
            <br />
            {copy.second.slice(0, -1)}
            <span>.</span>
          </h1>
          <p>{copy.intro}</p>
          <p>{copy.prompt}</p>
          <div className="direct" dir="ltr">
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <button
              type="button"
              onClick={() => copyText(profile.email, "copied")}
              aria-label={copy.copyEmail}
              title={copy.copyEmail}
            >
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                {status === "copied" ? (
                  <path d="M3 12l6 6L21 5" />
                ) : (
                  <>
                    <rect x="8" y="8" width="13" height="13" rx="2" />
                    <path d="M15 5V3H3V15H5" />
                  </>
                )}
              </svg>
            </button>
          </div>
          <div className="contact-social">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowOutIcon size={16} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowOutIcon size={16} />
            </a>
          </div>
          <div className="local-time">
            {copy.local} <LocalTime />
          </div>
        </section>
        <form
          className="letter page-enter page-enter-follow"
          noValidate
          onSubmit={handleSubmit}
          aria-label={copy.formTitle}
          aria-describedby="contact-notice"
        >
          <header>
            <div>
              <small>{copy.to}</small>
              <strong>{profile.name}</strong>
              <span dir="ltr">{profile.email}</span>
            </div>
            <Postage />
          </header>
          <div className="letter-body">
            {contactFields.map((field) => {
              const props = {
                id: `contact-${field}`,
                name: field,
                required: true,
                value: values[field],
                maxLength: contactLimits[field],
                placeholder: copy.placeholders[field],
                "aria-invalid": Boolean(errors[field]),
                "aria-describedby": errors[field]
                  ? `contact-${field}-error`
                  : undefined,
                onChange: (
                  event: React.ChangeEvent<
                    HTMLInputElement | HTMLTextAreaElement
                  >,
                ) => {
                  setValues((current) => ({
                    ...current,
                    [field]: event.target.value,
                  }));
                  setErrors((current) => ({ ...current, [field]: undefined }));
                  setStatus(null);
                },
              };
              return (
                <div
                  className={`contact-field contact-field-${field}`}
                  key={field}
                >
                  <label htmlFor={props.id}>{copy.fields[field]}</label>
                  {field === "message" ? (
                    <textarea {...props} rows={4} dir="auto" />
                  ) : (
                    <input
                      {...props}
                      type={field === "email" ? "email" : "text"}
                      autoComplete={
                        field === "name"
                          ? "name"
                          : field === "email"
                            ? "email"
                            : undefined
                      }
                      dir={field === "email" ? "ltr" : "auto"}
                    />
                  )}
                  {errors[field] && (
                    <p className="contact-error" id={`contact-${field}-error`}>
                      {copy.errors[errors[field]]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="letter-actions">
            <button type="submit">
              {copy.send}
              <ArrowOutIcon size={18} />
            </button>
            <button
              type="button"
              disabled={!draft}
              onClick={() => copyText(draft, "draftCopied")}
            >
              {copy.copy}
            </button>
          </div>
          <p id="contact-notice">{copy.notice}</p>
        </form>
        <div className="copy-status" role="status">
          {status && copy[status]}
        </div>
      </main>
    </>
  );
}
