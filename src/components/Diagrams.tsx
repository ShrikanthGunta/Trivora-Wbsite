export function ConsultingModelDiagram() {
  return (
    <figure className="diagram-frame">
      <svg
        viewBox="0 0 580 280"
        role="img"
        aria-labelledby="consulting-model-title consulting-model-desc"
        style={{ width: '100%', height: 'auto' }}
      >
        <title id="consulting-model-title">
          Lean Direct Consulting Model Comparison
        </title>
        <desc id="consulting-model-desc">
          Architectural comparison showing how Trivora connects experienced IT consultants directly
          with end clients under lean fixed-fee governance, removing unnecessary intermediary layers.
        </desc>

        {/* Top Track: Conventional Multi-Layer Model */}
        <text
          x="16"
          y="28"
          fill="#98A2B3"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="1.2"
        >
          CONVENTIONAL MULTI-LAYER MODEL
        </text>
        <rect
          x="16"
          y="40"
          width="116"
          height="46"
          fill="#181D26"
          stroke="#2E3746"
          strokeWidth="1"
        />
        <text x="74" y="67" textAnchor="middle" fill="#B5BDC9" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
          End Client
        </text>

        <line x1="132" y1="63" x2="162" y2="63" stroke="#3E4859" strokeWidth="1" strokeDasharray="3 3" />

        <rect
          x="162"
          y="40"
          width="116"
          height="46"
          fill="#181D26"
          stroke="#2E3746"
          strokeWidth="1"
        />
        <text x="220" y="67" textAnchor="middle" fill="#8C96A6" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
          Layer 1 Margin
        </text>

        <line x1="278" y1="63" x2="308" y2="63" stroke="#3E4859" strokeWidth="1" strokeDasharray="3 3" />

        <rect
          x="308"
          y="40"
          width="116"
          height="46"
          fill="#181D26"
          stroke="#2E3746"
          strokeWidth="1"
        />
        <text x="366" y="67" textAnchor="middle" fill="#8C96A6" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
          Layer 2 Vendor
        </text>

        <line x1="424" y1="63" x2="454" y2="63" stroke="#3E4859" strokeWidth="1" strokeDasharray="3 3" />

        <rect
          x="454"
          y="40"
          width="110"
          height="46"
          fill="#181D26"
          stroke="#2E3746"
          strokeWidth="1"
        />
        <text x="509" y="67" textAnchor="middle" fill="#B5BDC9" fontSize="11" fontFamily="IBM Plex Sans, sans-serif">
          IT Consultant
        </text>

        {/* Divider */}
        <line x1="16" y1="118" x2="564" y2="118" stroke="#2C3442" strokeWidth="1" />

        {/* Bottom Track: Trivora Lean Direct Model */}
        <text
          x="16"
          y="148"
          fill="#74ACFF"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="1.2"
        >
          TRIVORA LEAN DIRECT MODEL
        </text>

        <rect
          x="16"
          y="162"
          width="150"
          height="64"
          fill="#1D2533"
          stroke="#74ACFF"
          strokeWidth="1.25"
        />
        <text x="91" y="190" textAnchor="middle" fill="#F4F3EE" fontSize="12" fontWeight="500" fontFamily="IBM Plex Sans, sans-serif">
          Enterprise Client
        </text>
        <text x="91" y="208" textAnchor="middle" fill="#B5BDC9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Fixed-Fee / Direct Scope
        </text>

        <line x1="166" y1="194" x2="214" y2="194" stroke="#74ACFF" strokeWidth="1.25" />
        <polygon points="214,190 222,194 214,198" fill="#74ACFF" />

        <rect
          x="222"
          y="162"
          width="138"
          height="64"
          fill="#0A1F44"
          stroke="#74ACFF"
          strokeWidth="1.25"
        />
        <text x="291" y="190" textAnchor="middle" fill="#F4F3EE" fontSize="12" fontWeight="500" fontFamily="IBM Plex Sans, sans-serif">
          Trivora Delivery
        </text>
        <text x="291" y="208" textAnchor="middle" fill="#74ACFF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Lean Governance
        </text>

        <line x1="360" y1="194" x2="408" y2="194" stroke="#74ACFF" strokeWidth="1.25" />
        <polygon points="408,190 416,194 408,198" fill="#74ACFF" />

        <rect
          x="416"
          y="162"
          width="148"
          height="64"
          fill="#1D2533"
          stroke="#74ACFF"
          strokeWidth="1.25"
        />
        <text x="490" y="190" textAnchor="middle" fill="#F4F3EE" fontSize="12" fontWeight="500" fontFamily="IBM Plex Sans, sans-serif">
          Senior Consultants
        </text>
        <text x="490" y="208" textAnchor="middle" fill="#B5BDC9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          ERP · Supply Chain · IT
        </text>

        {/* Bottom outcome bar */}
        <rect x="16" y="242" width="548" height="24" fill="#181D26" stroke="#2C3442" strokeWidth="1" />
        <text x="290" y="258" textAnchor="middle" fill="#B5BDC9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          REDUCED OVERHEAD  ·  BUDGET PREDICTABILITY  ·  DIRECT TECHNICAL ACCOUNTABILITY
        </text>
      </svg>
      <figcaption className="diagram-caption">
        FIG 01 — Trivora removes intermediary overhead to align seasoned specialists directly with client objectives.
      </figcaption>
    </figure>
  );
}

export function TransformationFlowDiagram() {
  const stages = [
    { num: '01', title: 'Assess & Scope', sub: 'Ecosystem & cost audit' },
    { num: '02', title: 'Architect & Align', sub: 'New-age ERP & roadmap' },
    { num: '03', title: 'Implement & Bridge', sub: 'Deploy & modernize stack' },
    { num: '04', title: 'Sustain & Upskill', sub: '24/7 support & training' },
  ];

  return (
    <figure className="diagram-frame-light">
      <svg
        viewBox="0 0 680 156"
        role="img"
        aria-labelledby="transformation-flow-title transformation-flow-desc"
        style={{ width: '100%', height: 'auto' }}
      >
        <title id="transformation-flow-title">
          Enterprise Technology &amp; Capability Delivery Sequence
        </title>
        <desc id="transformation-flow-desc">
          Four-stage delivery flow: 01 Assess and Scope, 02 Architect and Align, 03 Implement and
          Bridge, and 04 Sustain and Upskill through 24/7 support and corporate training.
        </desc>

        {stages.map((stage, idx) => {
          const x = 8 + idx * 170;
          return (
            <g key={stage.num}>
              <rect
                x={x}
                y="18"
                width="152"
                height="112"
                fill="#F7F6F2"
                stroke="#B4AFA2"
                strokeWidth="1"
              />
              <rect x={x} y="18" width="152" height="3" fill="#0F52BA" />
              <text
                x={x + 14}
                y="46"
                fill="#0F52BA"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="500"
              >
                {stage.num}
              </text>
              <text
                x={x + 14}
                y="74"
                fill="#14181F"
                fontSize="13"
                fontFamily="IBM Plex Sans, sans-serif"
                fontWeight="500"
              >
                {stage.title}
              </text>
              <text
                x={x + 14}
                y="98"
                fill="#434B56"
                fontSize="11"
                fontFamily="IBM Plex Sans, sans-serif"
              >
                {stage.sub}
              </text>
              {idx < stages.length - 1 && (
                <g>
                  <line
                    x1={x + 152}
                    y1="74"
                    x2={x + 166}
                    y2="74"
                    stroke="#0F52BA"
                    strokeWidth="1.25"
                  />
                  <polygon
                    points={`${x + 164},70 ${x + 170},74 ${x + 164},78`}
                    fill="#0F52BA"
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="diagram-caption">
        FIG 02 — End-to-end delivery lifecycle connecting advisory, ERP/software implementation, 24/7 support, and team training.
      </figcaption>
    </figure>
  );
}
