import { profile } from "../lib/content";
import { messages } from "../lib/i18n";
import { usePreferences } from "./preferences-provider";
import { ArrowOutIcon } from "./icons";
import "./engineering-profile.css";

const glyphs = [
  ["M4 7H44V41H4ZM4 17H44M17 17V41", "M9 12H12M15 12H18M22 24H38M22 30H31"],
  [
    "M4 5H44V20H4ZM4 28H44V43H4ZM10 12H19M10 35H19",
    "M34 12H39M34 35H39M24 20V28",
  ],
  [
    "M6 12V36C6 46 42 46 42 36V12M6 12C6 2 42 2 42 12S6 22 6 12Z",
    "M6 24C6 34 42 34 42 24",
  ],
  ["M5 42V29H12V42ZM20 42V20H27V42ZM35 42V12H42V42Z", "M4 20L19 9L26 12L41 3"],
];

function Stitchwork() {
  // Mirrored cross-stitches form a cypress and two borders.
  const stitches = [[], [], []] as string[][];
  for (let y = 0; y < 51; y++)
    for (let x = -26; x <= 26; x++) {
      const a = Math.abs(x);
      const edge = Math.min(y, 50 - y);
      const diamond = Math.abs((a % 10) - 5) + Math.abs(edge - 3);
      let thread = -1;
      if (edge === 0 || edge === 6 || diamond === 3) thread = 0;
      else if (diamond === 1 || diamond === 0) thread = 2;
      if (edge > 6 && a >= 23 && ((a + y) % 4 === 0 || a === 26)) thread = 1;
      if (y >= 9 && y <= 40) {
        const r = y - 9;
        const tier = Math.floor(r / 6);
        const span = 2 + tier * 2;
        const branch = (r + a) % 6;
        if (a <= 1 || (a <= span && branch < 2)) thread = 0;
        if (a === span && branch === 2) thread = 2;
        if (a >= 14 && a <= 20 && y >= 14 && y <= 37) {
          const d = Math.abs(a - 17) + Math.abs(((y - 14) % 8) - 4);
          if (d === 3 || d === 0) thread = d ? 0 : 2;
        }
      }
      if (y === 41 && a < 11) thread = 0;
      if (thread >= 0)
        stitches[thread].push(
          `M${(x + 26) * 8 + 1} ${y * 8 + 1}l6 6m-6 0l6 -6`,
        );
    }
  return (
    <svg
      className="stitchwork"
      viewBox="0 0 424 408"
      aria-hidden="true"
      strokeWidth="2.1"
      fill="none"
    >
      {stitches.map((paths, i) => (
        <path
          key={i}
          d={paths.join("")}
          stroke={["#cc2727", "var(--muted)", "var(--ink)"][i]}
        />
      ))}
    </svg>
  );
}
const motif = <Stitchwork />;

export function EngineeringProfile() {
  const { locale } = usePreferences();
  const { capabilities, capabilityGroups, about } = messages[locale];
  return (
    <>
      <section
        className="capabilities"
        id="capabilities"
        aria-labelledby="skills-heading"
      >
        <div className="section-intro">
          <h2 id="skills-heading">{capabilities.title}</h2>
          <p>{capabilities.intro}</p>
        </div>
        {capabilityGroups.map((group, i) => (
          <details key={i} className="discipline">
            <summary>
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d={glyphs[i][0]} />
                <path
                  d={glyphs[i][1]}
                  stroke="var(--skill-red)"
                  strokeWidth="3"
                />
              </svg>
              <strong>{group.title}</strong>
              <span className="tools" dir="ltr">
                {group.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </span>
              <span className="expand-skill" aria-hidden="true">
                +
              </span>
            </summary>
            <p>{group.description}</p>
          </details>
        ))}
      </section>
      <section className="about" id="about" aria-labelledby="about-title">
        <div className="biography">
          <span>{about.label}</span>
          <h2 id="about-title">
            {about.title}
            <em>.</em>
          </h2>
          <p>{about.body}</p>
          <p>{about.detail}</p>
          <a href={profile.github} target="_blank" rel="noreferrer">
            {about.link}
            <ArrowOutIcon size={17} />
          </a>
        </div>
        {motif}
      </section>
    </>
  );
}
