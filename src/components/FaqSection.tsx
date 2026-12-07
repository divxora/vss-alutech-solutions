import React, { useState } from 'react';

const FAQS = [
  {
    id: 1,
    question: 'How does VSS Alutech coordinate with independent tool rooms for aluminium extrusion dies?',
    answer:
      'Clients share 2D DWG/DXF drawings, 3D STEP files, alloy grades, and press tonnage specifications with us. VSS Alutech matches profile geometry with vetted independent certified tool rooms equipped with CNC wire EDM and vacuum nitriding, managing flow simulation review, bearing land checks, caustic die cleaning SOPs, trial inspection reports, and controlled gas-nitriding schedules.',
  },
  {
    id: 2,
    question: 'What extrusion press tonnage (500T to 10,000T) is recommended for architectural, solar, and automotive profiles?',
    answer:
      'For 6063 architectural windows and curtain walls, 5-inch (127 mm) 1,100 UST or 7-inch (178 mm) 1,800 UST presses are standard. High-volume solar PV mounting frames commonly run 7-inch to 8-inch (1,800–2,500 UST) multi-cavity lines, while heavy structural, rail, and EV battery enclosures in 6061, 6082, or 7000 series utilize 2,500T to 10,000T presses. Use our interactive Press Sizing Estimator or consult our engineers for alloy-adjusted tonnage calculations.',
  },
  {
    id: 3,
    question: 'What is covered in hydraulic troubleshooting and plant recovery audits?',
    answer:
      'Plant audits inspect main ram alignment, container sealing pressure, dummy block clearance, proportional hydraulic valves, pump efficiency, dead-cycle timing, surface tearing, die lines, blisters, and quench distortion. We conduct on-site diagnostics and implement Day-1 Standard Operating Procedures (SOPs) to stabilize production, reduce scrap, and improve overall metal recovery.',
  },
  {
    id: 4,
    question: 'How do gas and induction billet furnaces with thermal taper heating improve extrusion output?',
    answer:
      'Multi-zone gas billet heaters with integrated hot log shears and single-log induction heaters apply controlled thermal taper along the billet length to maintain near-isothermal exit temperatures. Paired with high-convection ageing ovens holding +/- 3°C uniformity, they prevent blistering, speed-cracking, and uneven T5/T6 mechanical hardness.',
  },
  {
    id: 5,
    question: 'How does VSS Alutech help plants reduce scrap and improve extrusion recovery?',
    answer:
      'Recovery improvement targets every controllable loss across the press line: optimizing butt thickness, billet length matching via hot log shear, minimizing dead-cycle idle time, tightening stretcher clamping and finish-saw cut allowances, and correcting die bearing balance so profiles pass first-time dimensional inspection.',
  },
  {
    id: 6,
    question: 'Which aluminium alloy series and billet metallurgical checks are supported?',
    answer:
      'VSS Alutech supports AA 6063, 6060, 6005A, 6061, 6082, and high-strength 7000 series alloys, advising on DC casting parameters, grain refinement, ultrasonic billet testing, and homogenization cycles prior to extrusion.',
  },
  {
    id: 7,
    question: 'How are downstream quenching, stretching, and anodizing or powder-coating readiness managed?',
    answer:
      'Our engineers balance puller tension synchronization, laminar water or air-mist quench rates for T5/T6 temper properties, stretcher straightening tolerances, and ageing cycle verification (Webster and Brinell hardness) so extruded surfaces finish cleanly without streaking in anodizing and powder coating lines.',
  },
  {
    id: 8,
    question: 'How are skilled extrusion manpower and plant leadership arranged across India?',
    answer:
      'Industrial staffing is arranged on contract, project, or shift basis across Plant Heads, shift in-charges, press operators, die correctors, and maintenance fitters. Candidates undergo practical verification of their extrusion plant background and receive ongoing operational mentorship from senior industry leaders.',
  },
  {
    id: 9,
    question: 'Which industrial regions in India does VSS Alutech Solutions serve?',
    answer:
      'Headquartered in Tamkuhiraj, Kushinagar, Uttar Pradesh - 274407, VSS Alutech operates strictly as an independent engineering consultancy and sourcing coordinator across India, with rapid engineer and manpower deployment in Maharashtra, Gujarat, Uttar Pradesh, Bihar, Delhi NCR, Tamil Nadu, Karnataka, Odisha, Daman & Diu, and West Bengal.',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="faq-section bg-light-alt" id="faq">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">COMMON INQUIRIES &bull; DIRECT ENGINEERING ANSWERS</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Direct, practical answers covering 500T&ndash;10,000T press sizing, billet metallurgy, thermal taper furnaces, die nitriding, plant recovery audits, and pan-India manpower placement.
          </p>
        </div>

        <div className="faq-accordion" id="faqAccordion">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className={`faq-item ${isOpen ? 'active' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  id={`faqBtn${faq.id}`}
                  aria-controls={`faqAns${faq.id}`}
                >
                  <span>{faq.question}</span>
                  <span className="faq-chevron" aria-hidden="true">+</span>
                </button>
                <div
                  className="faq-answer"
                  id={`faqAns${faq.id}`}
                  aria-labelledby={`faqBtn${faq.id}`}
                  aria-hidden={!isOpen}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
