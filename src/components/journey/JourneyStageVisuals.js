/**
 * Architectural, precision-drawn educational SVG diagrams for each of the
 * six Hair Restoration Journey phases. Explicitly labeled as educational
 * illustrations — never clinical photography or guaranteed outcomes.
 */

export function JourneyStageDiagram({ stageIndex }) {
  switch (stageIndex) {
    case 0:
      // 01: Hairline Proportion Mapping & Safe Donor Zone Assessment
      return (
        <svg
          viewBox="0 0 560 360"
          fill="none"
          role="img"
          aria-label="Educational diagram of hairline proportion mapping and safe donor zone evaluation"
          className="h-full w-full"
        >
          {/* Architectural drafting grid */}
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
            <line x1="80" y1="24" x2="80" y2="336" />
            <line x1="180" y1="24" x2="180" y2="336" />
            <line x1="280" y1="16" x2="280" y2="344" strokeDasharray="4 5" stroke="rgba(255,255,255,0.14)" />
            <line x1="380" y1="24" x2="380" y2="336" />
            <line x1="480" y1="24" x2="480" y2="336" />
            <line x1="40" y1="115" x2="520" y2="115" />
            <line x1="40" y1="190" x2="520" y2="190" />
            <line x1="40" y1="265" x2="520" y2="265" />
          </g>

          {/* Cranial proportion contour */}
          <path
            d="M168 302 C164 214 158 88 280 58 C402 88 396 214 392 302"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.75"
          />
          <path
            d="M188 294 C185 218 182 110 280 82 C378 110 375 218 372 294"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Planned conservative hairline curve */}
          <path
            d="M188 154 C224 122 336 122 372 154"
            stroke="#E30A17"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="7 5"
          />
          <circle cx="188" cy="154" r="5.5" fill="#E30A17" />
          <circle cx="188" cy="154" r="11" stroke="#E30A17" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="280" cy="133" r="5.5" fill="#E30A17" />
          <circle cx="280" cy="133" r="11" stroke="#E30A17" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="372" cy="154" r="5.5" fill="#E30A17" />
          <circle cx="372" cy="154" r="11" stroke="#E30A17" strokeOpacity="0.35" strokeWidth="1.2" />

          {/* Safe donor zone evaluation arc */}
          <path
            d="M192 246 C234 274 326 274 368 246"
            stroke="#D4A937"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M204 232 C240 255 320 255 356 232"
            stroke="#D4A937"
            strokeOpacity="0.38"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Measurement ticks & callouts */}
          <line x1="280" y1="62" x2="280" y2="124" stroke="#E30A17" strokeOpacity="0.6" strokeWidth="1.2" />
          <text x="280" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" letterSpacing="2">
            FACIAL PROPORTION &amp; HAIRLINE DESIGN
          </text>
          <text x="280" y="314" textAnchor="middle" fill="#D4A937" fontSize="10" fontWeight="700" letterSpacing="1.8">
            SAFE DONOR DENSITY &amp; RESERVE MAPPING
          </text>
          <text x="86" y="158" fill="rgba(255,255,255,0.55)" fontSize="9" fontWeight="600" letterSpacing="1.2">
            TEMPLE POINT
          </text>
          <text x="412" y="158" fill="rgba(255,255,255,0.55)" fontSize="9" fontWeight="600" letterSpacing="1.2">
            SYMMETRY AXIS
          </text>
        </svg>
      );

    case 1:
      // 02: Sterile Preparation & Comfort Protocol
      return (
        <svg
          viewBox="0 0 560 360"
          fill="none"
          role="img"
          aria-label="Educational diagram of informed consent, sterile preparation and local anaesthesia protocol"
          className="h-full w-full"
        >
          {/* Concentric clinical readiness rings */}
          <circle cx="280" cy="180" r="134" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <circle cx="280" cy="180" r="102" stroke="rgba(255,255,255,0.16)" strokeWidth="1.25" strokeDasharray="3 5" />
          <circle cx="280" cy="180" r="68" stroke="#E30A17" strokeWidth="2" strokeDasharray="10 6" />
          <circle cx="280" cy="180" r="42" fill="rgba(227,10,23,0.12)" stroke="rgba(227,10,23,0.45)" strokeWidth="1.2" />

          {/* Clean architectural medical emblem */}
          <rect x="272" y="156" width="16" height="48" rx="3" fill="#E30A17" />
          <rect x="256" y="172" width="48" height="16" rx="3" fill="#E30A17" />

          {/* Three protocol vectors */}
          <line x1="184" y1="92" x2="232" y2="132" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <line x1="376" y1="92" x2="328" y2="132" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <line x1="280" y1="248" x2="280" y2="294" stroke="#D4A937" strokeOpacity="0.7" strokeWidth="1.2" />

          <circle cx="184" cy="92" r="4.5" fill="#FFFFFF" />
          <circle cx="376" cy="92" r="4.5" fill="#FFFFFF" />
          <circle cx="280" cy="294" r="4.5" fill="#D4A937" />

          <g fontSize="10" fontWeight="700" letterSpacing="1.6">
            <text x="58" y="80" fill="#FFFFFF">01 · INFORMED CONSENT</text>
            <text x="58" y="96" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="500" letterSpacing="0.8">
              Markings &amp; scope confirmed
            </text>

            <text x="392" y="80" fill="#FFFFFF">02 · STERILE PREP</text>
            <text x="392" y="96" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="500" letterSpacing="0.8">
              Scalp cleansing &amp; hygiene
            </text>

            <text x="280" y="320" textAnchor="middle" fill="#D4A937">
              03 · LOCAL ANAESTHESIA COMFORT PROTOCOL
            </text>
          </g>
        </svg>
      );

    case 2:
      // 03: Spaced Follicular Unit Extraction Matrix
      return (
        <svg
          viewBox="0 0 560 360"
          fill="none"
          role="img"
          aria-label="Educational diagram of spaced follicular unit extraction preserving donor density"
          className="h-full w-full"
        >
          {/* Donor boundary frame */}
          <rect
            x="76"
            y="54"
            width="408"
            height="234"
            rx="16"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />

          {/* Spaced extraction follicular matrix */}
          {[96, 146, 196, 246].map((y, rIdx) =>
            [118, 172, 226, 280, 334, 388, 442].map((x, cIdx) => {
              const extracted = (rIdx + cIdx) % 3 === 0;
              return (
                <g key={`${x}-${y}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={extracted ? 11 : 6.5}
                    fill={
                      extracted
                        ? "rgba(227,10,23,0.18)"
                        : "rgba(255,255,255,0.12)"
                    }
                    stroke={
                      extracted ? "#E30A17" : "rgba(255,255,255,0.42)"
                    }
                    strokeWidth={extracted ? "1.8" : "1.2"}
                  />
                  {extracted ? (
                    <circle cx={x} cy={y} r="3" fill="#E30A17" />
                  ) : (
                    <circle cx={x} cy={y} r="1.8" fill="rgba(255,255,255,0.55)" />
                  )}
                </g>
              );
            })
          )}

          {/* Legend & caption */}
          <circle cx="148" cy="322" r="5" fill="rgba(227,10,23,0.25)" stroke="#E30A17" strokeWidth="1.5" />
          <text x="162" y="326" fill="#FFFFFF" fontSize="9.5" fontWeight="700" letterSpacing="1.3">
            SPACED UNIT HARVESTED
          </text>
          <circle cx="348" cy="322" r="4.5" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
          <text x="362" y="326" fill="rgba(255,255,255,0.65)" fontSize="9.5" fontWeight="600" letterSpacing="1.3">
            PRESERVED SURROUNDING HAIR
          </text>
          <text x="280" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" letterSpacing="2">
            DONOR ZONE · BALANCED DISTRIBUTION
          </text>
        </svg>
      );

    case 3:
      // 04: Directional Recipient Channel Angle & Graft Implantation
      return (
        <svg
          viewBox="0 0 560 360"
          fill="none"
          role="img"
          aria-label="Educational diagram of directional recipient channel creation and graft placement angle"
          className="h-full w-full"
        >
          {/* Angle guide arcs */}
          <path d="M70 250 Q280 206 490 250" stroke="rgba(255,255,255,0.42)" strokeWidth="2" />
          <path d="M70 264 Q280 220 490 264" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Directional graft channels */}
          {[126, 178, 230, 282, 334, 386].map((x, idx) => {
            const curveLift = idx === 2 || idx === 3 ? 16 : idx === 1 || idx === 4 ? 10 : 0;
            const y0 = 242 - curveLift;
            const isFront = idx < 2;
            return (
              <g key={x}>
                {/* Reference perpendicular dotted guide */}
                <line
                  x1={x}
                  y1={y0}
                  x2={x}
                  y2={y0 - 46}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                {/* Natural growth-angle shaft */}
                <line
                  x1={x}
                  y1={y0}
                  x2={x + 42}
                  y2={y0 - 102}
                  stroke={isFront ? "#D4A937" : "#E30A17"}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx={x} cy={y0} r="5.5" fill="#111113" stroke="#FFFFFF" strokeWidth="2" />
              </g>
            );
          })}

          <text x="280" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" letterSpacing="2">
            RECIPIENT CHANNEL ANGLE, DEPTH &amp; DIRECTION
          </text>
          <text x="165" y="308" textAnchor="middle" fill="#D4A937" fontSize="9.5" fontWeight="700" letterSpacing="1.4">
            SINGLE-HAIR LEADING EDGE
          </text>
          <text x="366" y="308" textAnchor="middle" fill="#E30A17" fontSize="9.5" fontWeight="700" letterSpacing="1.4">
            MULTI-HAIR DENSITY ZONE
          </text>
        </svg>
      );

    case 4:
      // 05: Structured Recovery & Optional Adjunctive Care
      return (
        <svg
          viewBox="0 0 560 360"
          fill="none"
          role="img"
          aria-label="Educational diagram of structured post-procedure aftercare checkpoints and optional adjunctive support"
          className="h-full w-full"
        >
          {/* Baseline rail */}
          <line x1="72" y1="178" x2="488" y2="178" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          <line x1="72" y1="178" x2="352" y2="178" stroke="#E30A17" strokeWidth="2.8" />

          {[
            { x: 84, step: "01", top: "EARLY", bottom: "HEALING", accent: "#E30A17" },
            { x: 214, step: "02", top: "SCALP", bottom: "WASH CARE", accent: "#E30A17" },
            { x: 344, step: "03", top: "CLINIC", bottom: "CHECK-INS", accent: "#E30A17" },
            { x: 474, step: "04", top: "OPTIONAL", bottom: "ADJUNCTS", accent: "#D4A937" },
          ].map((node) => (
            <g key={node.step}>
              <circle cx={node.x} cy="178" r="18" fill="#111113" stroke={node.accent} strokeWidth="2.2" />
              <text
                x={node.x}
                y="182"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="800"
              >
                {node.step}
              </text>
              <text
                x={node.x}
                y="136"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.4"
              >
                {node.top}
              </text>
              <text
                x={node.x}
                y="222"
                textAnchor="middle"
                fill="rgba(255,255,255,0.65)"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="1.2"
              >
                {node.bottom}
              </text>
            </g>
          ))}

          <text x="280" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" letterSpacing="2">
            STRUCTURED AFTERCARE &amp; CLINICAL FOLLOW-UP
          </text>
          <text x="280" y="302" textAnchor="middle" fill="#D4A937" fontSize="9.5" fontWeight="700" letterSpacing="1.4">
            PRP OPTIONAL · ONLY WHERE CLINICALLY APPLICABLE
          </text>
        </svg>
      );

    default:
      // 06: Illustrative Gradual Growth Progression
      return (
        <svg
          viewBox="0 0 560 360"
          fill="none"
          role="img"
          aria-label="Educational illustrative curve showing gradual hair growth progression with variable individual outcomes"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="journeyGrowthFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E30A17" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E30A17" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <line x1="64" y1="266" x2="496" y2="266" />
            <line x1="64" y1="202" x2="496" y2="202" strokeDasharray="4 4" />
            <line x1="64" y1="138" x2="496" y2="138" strokeDasharray="4 4" />
            <line x1="64" y1="78" x2="496" y2="78" strokeDasharray="4 4" />
          </g>

          {/* Subtle gradient area under illustrative curve */}
          <path
            d="M74 260 C152 256 212 222 282 174 C352 126 416 102 486 92 L486 266 L74 266 Z"
            fill="url(#journeyGrowthFill)"
          />
          <path
            d="M74 260 C152 256 212 222 282 174 C352 126 416 102 486 92"
            stroke="#E30A17"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {[
            { x: 74, y: 260, label: "WEEKS 1–8", sub: "Healing & Shedding" },
            { x: 282, y: 174, label: "MONTHS 3–6", sub: "Early Growth" },
            { x: 486, y: 92, label: "10–18 MONTHS", sub: "Maturation" },
          ].map((pt, idx) => (
            <g key={pt.label}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={idx === 2 ? 7 : 5.5}
                fill={idx === 0 ? "#FFFFFF" : "#E30A17"}
                stroke="#111113"
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y="292"
                textAnchor={idx === 0 ? "start" : idx === 2 ? "end" : "middle"}
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="1.2"
              >
                {pt.label}
              </text>
              <text
                x={pt.x}
                y="308"
                textAnchor={idx === 0 ? "start" : idx === 2 ? "end" : "middle"}
                fill="rgba(255,255,255,0.55)"
                fontSize="9"
              >
                {pt.sub}
              </text>
            </g>
          ))}

          <text x="280" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" letterSpacing="2">
            ILLUSTRATIVE BIOLOGICAL GROWTH PROGRESSION
          </text>
          <text x="280" y="338" textAnchor="middle" fill="#D4A937" fontSize="9.5" fontWeight="600" letterSpacing="1.3">
            EDUCATIONAL ONLY · INDIVIDUAL OUTCOMES &amp; TIMELINES VARY
          </text>
        </svg>
      );
  }
}
