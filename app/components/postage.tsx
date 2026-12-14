/** Two-colour olive branch linocut and cancellation mark. */
export function Postage() {
  return (
    <svg className="postage" viewBox="0 0 232 145" aria-hidden="true">
      <g transform="translate(117 6) rotate(6 53 65)">
        <rect
          x="2"
          y="2"
          width="102"
          height="128"
          fill="#faf4df"
          stroke="#faf4df"
          strokeWidth="6"
          strokeDasharray="5 4"
        />
        <rect x="7" y="7" width="92" height="118" fill="#ab221b" />
        <g fill="#fff1d2">
          <text x="13" y="24" fontFamily="Georgia" fontSize="15">
            PS
          </text>
          <text x="91" y="25" textAnchor="end" fontSize="14" fontWeight="bold">
            فلسطين
          </text>
          <g transform="translate(9 26) scale(.80 .74)">
            <path d="M22 103Q56 78 77 33Q59 78 26 106Z" />
            {[
              [35, 92, -60],
              [47, 79, -51],
              [57, 66, -44],
              [67, 51, -36],
              [74, 39, 25],
              [39, 88, 112],
              [52, 74, 100],
              [64, 56, 83],
            ].map(([x, y, a]) => (
              <path
                key={x}
                transform={`translate(${x} ${y}) rotate(${a})`}
                fillRule="evenodd"
                d="M0 0Q-11 -14 0 -34Q10 -15 0 0M0 -3L1 -23L-1 -11Z"
              />
            ))}
            <ellipse
              cx="32"
              cy="69"
              rx="6"
              ry="8"
              transform="rotate(-25 32 69)"
            />
            <ellipse
              cx="69"
              cy="80"
              rx="6"
              ry="8"
              transform="rotate(35 69 80)"
            />
          </g>
          <text
            x="53"
            y="118"
            textAnchor="middle"
            fontFamily="Georgia"
            fontSize="12"
            letterSpacing="1.1"
          >
            PALESTINE
          </text>
        </g>
      </g>
      <g
        transform="rotate(-12 98 85)"
        fill="none"
        stroke="#21211f"
        strokeWidth="1.55"
        opacity=".78"
      >
        {[61, 70, 79, 88, 97].map((y) => (
          <path key={y} d={`M3 ${y} q16 -8 32 0t32 0`} />
        ))}
        <circle cx="108" cy="80" r="39" />
        <circle cx="108" cy="80" r="34" />
        <path d="M76 69H140M76 91H140" />
        <g
          fill="#21211f"
          stroke="none"
          fontSize="10"
          textAnchor="middle"
          letterSpacing="1"
          fontFamily="monospace"
        >
          <text x="108" y="64">
            DANA
          </text>
          <text x="108" y="84" fontWeight="bold">
            DH / SE
          </text>
          <text x="108" y="104">
            HMEED
          </text>
        </g>
      </g>
    </svg>
  );
}
