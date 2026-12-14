"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePreferences } from "./preferences-provider";
import "./application-stack.css";

const layers = [
  ["Frontend", "الواجهة"],
  ["API", "واجهة البرمجة"],
  ["Backend", "الخادم"],
  ["Database", "قاعدة البيانات"],
];
// Dimensions are in model space. The local XY plane is the top of each solid.
function Solid({
  w,
  d,
  h,
  x = 0,
  y = 0,
  z = 0,
  kind,
  children,
}: {
  w: number;
  d: number;
  h: number;
  x?: number;
  y?: number;
  z?: number;
  kind: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={"solid " + kind}
      style={
        {
          "--w": w,
          "--d": d,
          "--h": h,
          "--x": x,
          "--y": y,
          "--z": z,
        } as CSSProperties
      }
    >
      <div className="solid-front" />
      <div className="solid-side" />
      <div className="solid-top">{children}</div>
    </div>
  );
}

function Dashboard({ ar }: { ar: boolean }) {
  const label = (en: string, arabic: string) => (ar ? arabic : en);
  return (
    <Solid w={446} d={252} h={11} kind="dashboard">
      <svg viewBox="0 0 446 252">
        <rect width="446" height="252" fill="#f6f5f1" />
        <path fill="#dededb" d="M0 0H446V29H0Z" />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={14 + i * 12}
            y="11"
            width="6"
            height="6"
            rx="3"
            fill={i ? "#898a88" : "#b30000"}
          />
        ))}
        <rect x="121" y="7" width="205" height="15" rx="4" fill="#f6f5f1" />
        <path d="M410 11h8m8 0h8m-8 5h8" stroke="#747474" strokeWidth="2" />
        <path fill="#24262a" d="M0 29H91V252H0Z" />
        <path d="M15 65V51h6V65zm9 0V44h6V65zm9 0V48h6V65z" fill="#ff5448" />
        <path d="M8 80H83V103H8Z" fill="#46494d" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(16 ${88 + i * 25})`}>
            <rect width="8" height="8" rx="1" fill={i ? "#93989e" : "#fff"} />
            <rect
              x="15"
              y="2"
              width={[42, 29, 37, 25, 40][i]}
              height="4"
              rx="2"
              fill={i ? "#85888b" : "#fff"}
            />
          </g>
        ))}
        <circle cx="21" cy="230" r="8" fill="#ddd" />
        <path d="M37 230h31" stroke="#aaa" strokeWidth="4" />
        <text x="108" y="64" fill="#16181a" fontSize="21" fontWeight="800">
          {label("Sales overview", "ملخّص المبيعات")}
        </text>
        <g className="request-button">
          <rect x="338" y="41" width="91" height="29" rx="5" fill="#b30000" />
          <text
            x="383"
            y="61"
            fill="white"
            textAnchor="middle"
            fontWeight="700"
            fontSize="14"
          >
            {label("Refresh", "تحديث")}
          </text>
        </g>
        <path d="M108 82H428" stroke="#c5c6c5" />
        <text x="109" y="115" fontSize="28" fontWeight="800" fill="#191a1c">
          $12,480
        </text>
        <g className="result-check">
          <rect x="235" y="94" width="24" height="24" rx="12" fill="#b30000" />
          <path
            d="m241 106 4 5 9-11"
            stroke="white"
            strokeWidth="3"
            fill="none"
          />
        </g>
        <path
          d="M110 143H311M110 171H311M110 199H311M110 226H311"
          stroke="#d0d0cd"
        />
        <path
          d="M111 208L143 185L172 193L205 161L233 175L259 145L279 153L309 127V226H111Z"
          fill="#b30000"
          opacity=".09"
        />
        <path
          className="sales-line"
          d="M111 208L143 185L172 193L205 161L233 175L259 145L279 153L309 127"
          pathLength="1"
          fill="none"
          stroke="#be1215"
          strokeWidth="4"
        />
        <circle cx="309" cy="127" r="5" fill="#b30000" />
        <rect x="329" y="96" width="100" height="132" rx="4" fill="#e7e6e2" />
        <path d="M341 112h59M341 121h34" stroke="#888b8f" strokeWidth="4" />
        {[31, 50, 37, 70, 54].map((h, i) => (
          <rect
            key={i}
            x={342 + i * 16}
            y={214 - h}
            width="10"
            height={h}
            fill={i === 3 ? "#bd1215" : "#41454b"}
          />
        ))}
      </svg>
    </Solid>
  );
}

function Api() {
  return (
    <Solid w={446} d={120} h={7} kind="api-plane">
      <svg viewBox="0 0 446 120">
        <path d="M16 20H430M16 99H430" stroke="#ff9a91" opacity=".6" />
        <rect x="20" y="39" width="64" height="42" rx="4" fill="#f7f3e9" />
        <g fontWeight="600" fontSize="21" fontFamily="monospace">
          <text x="33" y="67" fill="#991217">
            GET
          </text>
          <text x="99" y="67" fill="white">
            /sales
          </text>
          <text x="232" y="67" fontSize="18" fill="#fff3ed">
            {'{"total":12480}'}
          </text>
        </g>
        <path d="M197 38v44" stroke="#ffa9a9" />
        <path
          d="M209 54h14l-5-5m5 17h-14l5 5"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
    </Solid>
  );
}

function Services({ ar }: { ar: boolean }) {
  return (
    <>
      <Solid w={446} d={174} h={10} kind="service-floor">
        <svg viewBox="0 0 446 174">
          <path
            d="M8 87H23M135 87H165M281 87H311M423 87H438M81 90v60h284V90M81 80V24h284v56"
            stroke="#81848a"
            fill="none"
            strokeWidth="2"
          />
          <path
            d="M8 87H23M135 87H165M281 87H311M423 87H438"
            className="service-bus"
            stroke="#ff4540"
            strokeWidth="4"
          />
          {[152, 294].map((x) => (
            <rect
              key={x}
              x={x - 5}
              y="82"
              width="10"
              height="10"
              fill="#ff594d"
            />
          ))}
        </svg>
      </Solid>
      {[
        "M26 32l16 16 33-34",
        "M38 14L19 33l19 19m22-38 19 19-19 19M55 11L43 55",
        "M22 14h54v12H22zm0 28h54v12H22z",
      ].map((path, i) => (
        <Solid
          key={i}
          w={108}
          d={98}
          h={19}
          x={(i - 1) * 142}
          z={20}
          kind={"module module-" + i}
        >
          <svg viewBox="0 0 108 98">
            <path
              transform="translate(5 1)"
              d={path}
              stroke="currentColor"
              strokeWidth="5"
              fill="none"
            />
            <text
              x="54"
              y="83"
              textAnchor="middle"
              fill="currentColor"
              fontWeight="700"
              fontSize="14"
            >
              {
                (ar
                  ? ["تحقّق", "معالجة", "استعلام"]
                  : ["Validate", "Service", "Query"])[i]
              }
            </text>
          </svg>
        </Solid>
      ))}
    </>
  );
}

function Database() {
  return (
    <>
      <Solid w={446} d={214} h={14} kind="db-floor">
        <svg viewBox="0 0 446 214">
          <path
            d="M170 76h52v60h65M170 145h33v34h84"
            stroke="#92969c"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M170 76h52v60h65"
            stroke="#ff4b44"
            strokeWidth="4"
            fill="none"
            className="join-line"
          />
          <circle cx="222" cy="105" r="6" fill="#ff4a42" />
        </svg>
      </Solid>
      {["orders", "items"].map((name, i) => (
        <Solid
          key={name}
          w={158}
          d={142}
          h={9}
          x={i ? 111 : -111}
          y={i ? 13 : -13}
          z={10}
          kind="schema"
        >
          <svg viewBox="0 0 158 142">
            <rect width="158" height="34" fill="#34373d" />
            <path
              d="M11 10h16v14H11zm0 5h16m-10 0v9"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
            />
            <text
              x="36"
              y="23"
              fill="white"
              fontFamily="monospace"
              fontSize="17"
            >
              {name}
            </text>
            <path
              d="M0 61H158M0 88H158M0 115H158M45 34V142M101 34V142"
              stroke="#bcbfbe"
              fill="none"
            />
            {[0, 1, 2, 3].map((j) => (
              <g key={j} transform={`translate(0 ${34 + j * 27})`}>
                <rect
                  width="158"
                  height="27"
                  className={j === 1 + i ? "record" : ""}
                  fill="transparent"
                />
                <text
                  x="12"
                  y="19"
                  fontSize="15"
                  fontFamily="monospace"
                  fill="#28292c"
                >
                  {(i ? 40 : 41) + j}
                </text>
                <path d="M55 13h32m24 0h31" stroke="#65696e" strokeWidth="5" />
              </g>
            ))}
          </svg>
        </Solid>
      ))}
    </>
  );
}

export function ApplicationStack() {
  const { locale } = usePreferences(),
    ar = locale === "ar";
  const ref = useRef<HTMLDivElement>(null);
  const [active, highlight] = useState(-1);
  useEffect(() => {
    const root = ref.current!;
    const observer = new IntersectionObserver(([entry]) =>
      root.classList.toggle("paused", !entry.isIntersecting),
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="application-stack"
      dir="ltr"
      role="img"
      aria-label={
        ar
          ? "طلب تقرير المبيعات من الواجهة عبر واجهة البرمجة والخادم إلى الجداول ثم عودة النتيجة."
          : "A sales report request travels from the interface through the API and services to related database tables, then returns to update the chart."
      }
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const rect = e.currentTarget.getBoundingClientRect();
        const u = (e.clientX - rect.left) / rect.width - 0.5,
          v = (e.clientY - rect.top) / rect.height - 0.5;
        e.currentTarget.style.setProperty("--turn", u * 12 + "deg");
        e.currentTarget.style.setProperty("--tilt", v * -9 + "deg");
        highlight(
          Math.max(0, Math.min(3, Math.floor((v + u * 0.26 + 0.5) * 4))),
        );
      }}
      onPointerLeave={() => {
        highlight(-1);
        ref.current?.style.removeProperty("--turn");
        ref.current?.style.removeProperty("--tilt");
      }}
    >
      <div className="stack-camera">
        <div className="stack-world">
          {[
            <Dashboard key="ui" ar={ar} />,
            <Api key="api" />,
            <Services key="server" ar={ar} />,
            <Database key="db" />,
          ].map((part, i) => (
            <div
              key={i}
              className={
                "stack-level level-" + i + (i === active ? " nearest" : "")
              }
            >
              {part}
            </div>
          ))}
          {[-1, 1].map((side) => (
            <div
              key={side}
              className={"stack-rail " + (side === 1 ? "outbound" : "inbound")}
            >
              <i />
            </div>
          ))}
        </div>
      </div>
      {active >= 0 && (
        <span className="stack-label">{layers[active][ar ? 1 : 0]}</span>
      )}
    </div>
  );
}
