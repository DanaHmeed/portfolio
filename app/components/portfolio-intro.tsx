"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type PropsWithChildren } from "react";
import { SmoothScroll } from "./smooth-scroll";
import SplashCursor from "./splash-cursor";
import "./portfolio-intro.css";

const layers = [
  ["Frontend", "الواجهة", "M-48-32H48V32H-48ZM-48-18H48M-26-18V32M-16-6H36M-16 4H14V21H-16Z"],
  ["API", "واجهة البرمجة", "M-50-12H44L32-24M50 12H-44L-32 24"],
  ["Backend", "الخادم", "M-48-30H-16V-8H-48ZM16-30H48V-8H16ZM-16 8H16V30H-16ZM-32-8V0H32V-8M0 0V8"],
  ["Database", "قاعدة البيانات", "M-44-28H44V28H-44ZM-44-10H44M-44 9H44M-20-28V28"],
];

function Opening() {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current!;
    if (document.documentElement.dataset.intro) {
      element.setAttribute("autofocus", "");
      element.showModal?.();
    }
    return () => element.close();
  }, []);

  return (
    <dialog id="portfolio-intro" ref={dialog} tabIndex={-1} aria-label="Dana Hmeed">
      <svg viewBox="-240 -200 480 400" aria-hidden="true" direction="ltr">
        <path className="axis" d="M0 0V-153M0 0V153" pathLength="1" />
        {[3,2,1,0].map(i => (
          <g key={i} style={{ "--i": i, "--y": (i-1.5)*76+"px" } as CSSProperties} className="tier">
            <path className="rim" d="M-114 0L0 43 114 0V9L0 52-114 9Z"/>
            <path className="plate" pathLength="1" d="M0-43L114 0 0 43-114 0Z"/>
            <path className="trace" transform="matrix(.75 .28 -.75 .28 0 0)" d={layers[i][2]} />
            <g transform={i%2 ? "translate(-132 0)" : "translate(132 0)"}>
              <path d={i%2 ? "M0 0H18" : "M0 0H-18"} />
              <text x={i%2 ? -6 : 6} textAnchor={i%2 ? "end" : "start"} y="5">
                <tspan lang="en">{layers[i][0]}</tspan><tspan lang="ar">{layers[i][1]}</tspan>
              </text>
            </g>
          </g>
        ))}
        <rect className="packet" x="-5" y="-5" width="10" height="10"/>
      </svg>
      <div className="signature" aria-hidden="true">
        <div dir="ltr"><span>Dana</span> <span>Hmeed</span></div>
        <div><span lang="en">Software Engineer</span><span lang="ar">مهندسة برمجيات</span></div>
      </div>
      <button type="button" data-skip="">
        <span lang="en">Skip intro</span><span lang="ar">تخطّي المقدمة</span>
      </button>
    </dialog>
  );
}

export function PortfolioIntro({ children }: PropsWithChildren) {
  const [pending, setPending] = useState(true);
  useLayoutEffect(() => {
    const done = () => setPending(false);
    if (!document.documentElement.dataset.intro) done();
    window.addEventListener("intro-end", done);
    return () => window.removeEventListener("intro-end", done);
  }, []);
  return (
    <>
      {pending && <Opening />}
      <SmoothScroll paused={pending}>{children}</SmoothScroll>
      {!pending && <SplashCursor />}
    </>
  );
}
