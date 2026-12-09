/**
 * Brief 233 (Track D) — the "STRAIGHT ANSWERS" ribbon lockup, verbatim from the approved prototype
 * (Prototipos/Straight Answers Template/pages/*.html — identical on all four pages): the engraved
 * version above 860px, the flat one below (sa-watch.css switches them). The <text> font is set in
 * CSS (.sa-watch .lk text) because next/font serves Industry under a generated family name.
 */
export default function SaLockup() {
  return (
    <>
      <span className="lk-eng">
        <svg className="lk" style={{ width: 300 }} viewBox="0 0 1410 254" role="img" aria-label="Straight Answers">
          <defs>
            <pattern id="sahh2" width="8" height="7" patternUnits="userSpaceOnUse">
              <line x1="0" y1="3.5" x2="8" y2="3.5" stroke="#F9F3EC" strokeWidth="1.7" />
            </pattern>
            <pattern id="sahv2" width="5" height="8" patternUnits="userSpaceOnUse">
              <line x1="2.5" y1="0" x2="2.5" y2="8" stroke="#F9F3EC" strokeWidth="1.3" />
            </pattern>
          </defs>
          <polygon points="0,72 200,72 200,242 0,242 54,157" fill="#BC0E0E" stroke="#F9F3EC" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="0,72 200,72 200,242 0,242 54,157" fill="url(#sahh2)" />
          <polygon points="1410,72 1210,72 1210,242 1410,242 1356,157" fill="#BC0E0E" stroke="#F9F3EC" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="1410,72 1210,72 1210,242 1410,242 1356,157" fill="url(#sahh2)" />
          <polygon points="140,182 200,182 200,242" fill="#F9F3EC" stroke="#F9F3EC" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="1270,182 1210,182 1210,242" fill="#F9F3EC" stroke="#F9F3EC" strokeWidth="4" strokeLinejoin="round" />
          <rect x="140" y="12" width="1130" height="170" fill="#BC0E0E" stroke="#F9F3EC" strokeWidth="5" />
          <rect x="154" y="26" width="1102" height="142" fill="none" stroke="#F9F3EC" strokeWidth="2" />
          <rect x="160" y="32" width="1090" height="130" fill="none" stroke="#F9F3EC" strokeWidth="1" />
          <rect x="160" y="32" width="16" height="130" fill="url(#sahv2)" />
          <rect x="1234" y="32" width="16" height="130" fill="url(#sahv2)" />
          <rect x="176" y="151" width="1058" height="11" fill="url(#sahh2)" />
          <text x="705" y="128" textAnchor="middle" fontFamily="Industry, Arial, sans-serif" fontWeight="900" fontSize="100" letterSpacing="2" fill="#F9F3EC">
            STRAIGHT ANSWERS
          </text>
        </svg>
      </span>
      <span className="lk-flat">
        <svg className="lk" style={{ width: 240 }} viewBox="0 0 1410 254" role="img" aria-label="Straight Answers">
          <polygon points="0,72 200,72 200,242 0,242 54,157" fill="#540606" />
          <polygon points="1410,72 1210,72 1210,242 1410,242 1356,157" fill="#540606" />
          <polygon points="140,182 200,182 200,242" fill="#2a0303" />
          <polygon points="1270,182 1210,182 1210,242" fill="#2a0303" />
          <rect x="140" y="12" width="1130" height="170" fill="#F9F3EC" />
          <text x="705" y="128" textAnchor="middle" fontFamily="Industry, Arial, sans-serif" fontWeight="900" fontSize="100" letterSpacing="2" fill="#BC0E0E">
            STRAIGHT ANSWERS
          </text>
        </svg>
      </span>
    </>
  );
}
