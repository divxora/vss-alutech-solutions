import React from 'react';
import { PageRoute } from '../types/navigation';

interface GeoLifecycleGuideProps {
  onNavigate: (page: PageRoute, targetSection?: string) => void;
}

const LIFECYCLE_STAGES = [
  {
    code: '01',
    stage: 'Billet Metallurgy & Casting QA',
    focus: 'AA 6063, 6061, 6082, 6005, 7000 Series',
    details:
      'Alloy chemistry verification, DC casting control, grain refinement, ultrasonic internal flaw testing, and controlled homogenization cycles prior to extrusion.',
  },
  {
    code: '02',
    stage: 'Thermal Taper & Die Preheat',
    focus: 'Gas / Induction + Ageing (+/- 3°C)',
    details:
      'Multi-zone gas and single-log induction billet taper heating, hot-shear synchronization, die preheat ovens, and uniform T5/T6 ageing cycles.',
  },
  {
    code: '03',
    stage: 'Press Hydraulics & PLC Cycles',
    focus: '500T to 10,000T Press Lines',
    details:
      'Main ram alignment, container seal diagnostics, dummy block clearance, proportional valve tuning, pump audits, and dead-cycle time reduction.',
  },
  {
    code: '04',
    stage: 'Toolroom, Quench & Surface Finishing',
    focus: 'Anodizing & Powder-Coating Ready',
    details:
      'Flow-reviewed die bearing correction, caustic cleaning, gas nitriding schedules, laminar water/air-mist quenching, stretching, and hardness inspection.',
  },
];

const PARAMETER_MATRIX = [
  {
    discipline: 'Extrusion Press Machinery',
    benchmark: '500T – 10,000T (4" to 12" billets)',
    controlTargets: 'Ram alignment, proportional valves, dead-cycle reduction, puller sync',
    outcome: 'Higher strokes/hr & lower downtime',
  },
  {
    discipline: 'Furnaces & Thermal Systems',
    benchmark: 'Gas / Induction + T5/T6 Ageing (+/- 3°C)',
    controlTargets: 'Billet thermal taper, hot log shear, die oven soak, burner air-fuel ratio',
    outcome: 'Eliminates blisters & speed-cracking',
  },
  {
    discipline: 'Die Toolroom & Nitriding',
    benchmark: 'H13 Solid & Hollow Porthole Dies',
    controlTargets: 'Bearing land balance, flow simulation review, caustic wash, gas nitriding',
    outcome: 'Extended die life & fewer trials',
  },
  {
    discipline: 'Plant Recovery & Manpower',
    benchmark: 'Pan-India 10-Hub Field Support',
    controlTargets: 'Butt & saw scrap reduction, SOP audits, vetted operators & Plant Heads',
    outcome: 'Higher metal recovery & Day-1 discipline',
  },
];

export const GeoLifecycleGuide: React.FC<GeoLifecycleGuideProps> = ({ onNavigate }) => {
  return (
    <section
      className="geo-lifecycle-section"
      id="extrusion-knowledge-base"
      aria-labelledby="geoLifecycleHeading"
    >
      <div className="container">
        <div className="geo-answer-card">
          <div className="geo-answer-head">
            <div>
              <span className="section-tag">TECHNICAL REFERENCE &bull; COMPLETE LIFECYCLE COVERAGE</span>
              <h2 id="geoLifecycleHeading" className="geo-main-title">
                End-to-End Aluminium Extrusion Plant Engineering Across India
              </h2>
            </div>
            <button
              type="button"
              className="btn-architectural-outline"
              onClick={() => onNavigate('solutions')}
            >
              <span>Inspect Technical Scope</span>
            </button>
          </div>

          <p className="geo-answer-lead">
            <strong>Direct Summary:</strong> VSS Alutech Solutions (headquartered in Tamkuhiraj, Kushinagar, Uttar Pradesh &mdash; 274407) is an independent aluminium extrusion consultancy serving plant owners across Maharashtra, Gujarat, Uttar Pradesh, Bihar, Delhi NCR, Tamil Nadu, Karnataka, Odisha, Daman &amp; Diu, and West Bengal. We coordinate 500T&ndash;10,000T extrusion press sourcing, gas and induction billet furnaces, ageing ovens, hydraulic and PLC audits, toolroom die correction and nitriding, metal recovery improvement, and skilled plant manpower.
          </p>

          <div className="geo-stages-grid">
            {LIFECYCLE_STAGES.map((item) => (
              <article key={item.code} className="geo-stage-glass-card">
                <div className="geo-stage-top">
                  <span className="geo-stage-code">{item.code}</span>
                  <span className="geo-stage-focus">{item.focus}</span>
                </div>
                <h3 className="geo-stage-title">{item.stage}</h3>
                <p className="geo-stage-desc">{item.details}</p>
              </article>
            ))}
          </div>

          <div className="geo-table-glass">
            <div className="geo-table-header-bar">
              <h3>Operational Parameter &amp; Capability Reference</h3>
              <span>Verified Technical Standards</span>
            </div>
            <div className="geo-table-scroll">
              <table className="geo-spec-table">
                <thead>
                  <tr>
                    <th scope="col">Engineering Discipline</th>
                    <th scope="col">Capacity / Scope</th>
                    <th scope="col">Key Control Parameters</th>
                    <th scope="col">Operational Impact</th>
                  </tr>
                </thead>
                <tbody>
                  {PARAMETER_MATRIX.map((row) => (
                    <tr key={row.discipline}>
                      <td><strong>{row.discipline}</strong></td>
                      <td>{row.benchmark}</td>
                      <td>{row.controlTargets}</td>
                      <td>{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
