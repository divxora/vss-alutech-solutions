import React from 'react';
import { PageRoute } from '../types/navigation';
import { getAssetUrl } from '../utils/asset';

interface AboutPageProps {
  onNavigate: (page: PageRoute, targetSection?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="page-about">
      {/* Page Header */}
      <section className="page-hero-header">
        <div className="container">
          <span className="section-tag">ENGINEERING CONSULTANCY &bull; EST. OPERATIONS</span>
          <h1 className="page-main-title">About VSS Alutech Solutions</h1>
          <p className="page-lead-narrative">
            We are a premier aluminium extrusion engineering consultancy and operational partner, delivering turnkey machinery sourcing, furnace thermal optimization, die toolroom networks, and skilled industrial manpower across India.
          </p>
        </div>
      </section>

      {/* Main Story & Values Grid */}
      <section className="about-content-section">
        <div className="container">
          <div className="about-story-grid">
            {/* Left Story Column */}
            <div className="about-text-column">
              <span className="about-kicker">WHO WE ARE</span>
              <h2 className="about-section-heading">
                Transforming Extrusion Operations with Technical Rigor
              </h2>
              <p className="about-paragraph">
                Headquartered in Tamkuhiraj, Kushinagar, Uttar Pradesh, <strong>VSS Alutech Solutions</strong> operates as an independent technical services provider, engineering coordinator, and plant management ally for aluminium extrusion enterprises throughout India.
              </p>
              <p className="about-paragraph">
                The aluminium extrusion sector demands exacting metallurgical precision, hydraulic consistency, and thermal equilibrium. Too often, plant owners face misaligned presses, erratic thermal profiles in billet heaters, premature die failures, and high scrap rates. VSS Alutech was founded to bridge this operational gap with end-to-end engineering authority.
              </p>

              <div className="about-quote-box">
                <blockquote>
                  "We do not merely supply advice; we work side-by-side on the plant floor to optimize recovery ratios, stabilize press hydraulics, and train operational crews to world-class standards."
                </blockquote>
              </div>

              <div className="about-key-points">
                <div className="key-point-item">
                  <span className="key-point-icon">&bull;</span>
                  <div>
                    <strong>Independent Engineering Integrity:</strong> We are an independent consultancy and sourcing coordinator. We evaluate machinery, furnaces, and tooling purely on technical merit and commercial viability.
                  </div>
                </div>
                <div className="key-point-item">
                  <span className="key-point-icon">&bull;</span>
                  <div>
                    <strong>Thermal &amp; Recovery Mastery:</strong> Our furnace and plant maintenance engineers focus on reducing fuel consumption and raising extrusion recovery percentages.
                  </div>
                </div>
                <div className="key-point-item">
                  <span className="key-point-icon">&bull;</span>
                  <div>
                    <strong>Vetted Toolroom &amp; Die Ecosystem:</strong> Through our established network of independent tool rooms, we ensure rapid trial coordination, correct bearing design, and dependable nitriding schedules.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="about-image-column">
              <div className="about-frame-wrapper">
                <div className="about-main-image-frame">
                  <img
                    src={getAssetUrl('assets/images/hero-extrusion-press.jpg')}
                    alt="Heavy hydraulic aluminium extrusion press line advised by VSS Alutech Solutions"
                    className="about-image"
                    loading="lazy"
                  />
                </div>
                <div className="about-frame-offset-box" aria-hidden="true"></div>
              </div>

              <div className="about-office-card">
                <span className="office-tag">REGISTERED OPERATIONS OFFICE</span>
                <h3 className="office-location">Tamkuhiraj, Kushinagar</h3>
                <p className="office-address">Uttar Pradesh &mdash; 274407, India</p>
                <div className="office-contact-links">
                  <a href="tel:+919517098011" className="office-link">+91 9517098011</a>
                  <a href="mailto:vssalutechsolutions@gmail.com" className="office-link">vssalutechsolutions@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          <div className="about-quick-facts" aria-label="VSS Alutech Operational Summary">
            <div className="quick-fact-cell">
              <span className="qf-label">OPERATING MODEL</span>
              <span className="qf-value">Independent Consultancy &amp; Sourcing Liaison</span>
            </div>
            <div className="quick-fact-cell">
              <span className="qf-label">PRESS CAPACITY</span>
              <span className="qf-value">500T to 10,000T Extrusion Lines</span>
            </div>
            <div className="quick-fact-cell">
              <span className="qf-label">ALLOY COVERAGE</span>
              <span className="qf-value">6063, 6060, 6005A, 6061, 6082 &amp; 7000 Series</span>
            </div>
            <div className="quick-fact-cell">
              <span className="qf-label">PAN-INDIA DEPLOYMENT</span>
              <span className="qf-value">10 Major Industrial Hubs Nationwide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Backbone & Leadership — Elite Pan-India Extrusion Network */}
      <section className="about-leadership-section" id="leadership-network" aria-labelledby="leadershipNetworkHeading">
        <div className="container">
          {/* Top Split: Narrative + Dark Obsidian Liquid Glass Leadership Quote Card */}
          <div className="leadership-intro-grid">
            <div className="leadership-intro-copy">
              <span className="about-kicker">OUR BACKBONE &amp; LEADERSHIP</span>
              <h2 id="leadershipNetworkHeading" className="about-section-heading">
                Powered by an Elite Pan-India Extrusion Leadership Network
              </h2>
              <p className="about-paragraph">
                Behind <strong>VSS Alutech Solutions</strong> stands one of India&rsquo;s most experienced, deeply connected, and technically accomplished teams in the aluminium extrusion industry. We are not merely an external advisory firm&mdash;we are backed by a formidable collective of industry veterans, plant heads, chief metallurgists, hydraulic specialists, and senior management professionals who have held, and continue to hold, top leadership positions across India&rsquo;s premier aluminium extrusion corporations.
              </p>
              <p className="about-paragraph">
                From greenfield project execution to high-speed press line optimization, our collective knowledge covers every single millimeter and micro-process of the aluminium extrusion lifecycle. Whether it is a critical hydraulic valve calibration, billet homogenization metallurgy, complex hollow-die bearing correction, or multi-shift plant turnaround, there is no aspect of extrusion manufacturing beyond our team&rsquo;s direct, hands-on command.
              </p>
            </div>

            <div className="leadership-quote-glass">
              <div className="leadership-quote-top">
                <span className="leadership-tier-badge">BOARDROOM TO SHOP-FLOOR AUTHORITY</span>
                <div className="leadership-roles-grid" aria-label="Leadership tiers">
                  <div className="leadership-role-cell">
                    <span className="role-code">01</span>
                    <span className="role-name">Plant Heads &amp; VP Ops</span>
                  </div>
                  <div className="leadership-role-cell">
                    <span className="role-code">02</span>
                    <span className="role-name">General Managers &amp; CTOs</span>
                  </div>
                  <div className="leadership-role-cell">
                    <span className="role-code">03</span>
                    <span className="role-name">Chief Metallurgists</span>
                  </div>
                  <div className="leadership-role-cell">
                    <span className="role-code">04</span>
                    <span className="role-name">Hydraulic &amp; Toolroom Heads</span>
                  </div>
                </div>
              </div>

              <blockquote className="leadership-blockquote">
                &ldquo;Our strength lies in our people. Across every top operational and management tier in India&rsquo;s aluminium extrusion sector, VSS Alutech is backed by decision-makers and floor-level masters who have built, scaled, and stabilized some of the country&rsquo;s most productive plants.&rdquo;
              </blockquote>

              <div className="leadership-quote-metrics">
                <div className="lq-metric">
                  <span className="lq-value">500T &ndash; 10,000T</span>
                  <span className="lq-label">Press Line Experience</span>
                </div>
                <div className="lq-metric">
                  <span className="lq-value">Day-1 SOPs</span>
                  <span className="lq-label">Zero Trial-and-Error</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Strategic Management Advantage Cards */}
          <div className="leadership-subhead-block">
            <span className="about-kicker">MANAGEMENT DEPTH</span>
            <h3 className="leadership-subheading">Why Our Team &amp; Management Depth Sets VSS Alutech Apart</h3>
          </div>

          <div className="leadership-pillars-grid">
            <article className="leadership-pillar-card">
              <div className="lp-card-head">
                <span className="lp-index">01</span>
                <span className="lp-tag">EXECUTIVE GOVERNANCE</span>
              </div>
              <h4 className="lp-title">Leadership Across Every Top Industry Tier</h4>
              <p className="lp-desc">
                Our core advisory and execution network comprises former and active Plant Heads, Vice Presidents of Operations, General Managers, Chief Technical Officers, and Maintenance Heads from India&rsquo;s leading extrusion enterprises&mdash;giving clients immediate access to boardroom-level strategic vision combined with shop-floor execution discipline.
              </p>
            </article>

            <article className="leadership-pillar-card">
              <div className="lp-card-head">
                <span className="lp-index">02</span>
                <span className="lp-tag">FIELD PROVEN</span>
              </div>
              <h4 className="lp-title">Decades of Cumulative Hands-On Experience</h4>
              <p className="lp-desc">
                Every recommendation we make is battle-tested in high-output Indian manufacturing environments. Our specialists have personally overseen the commissioning, scaling, and daily production of presses ranging from 500T to 10,000T, managing thousands of metric tons of monthly architectural, industrial, solar, and automotive output.
              </p>
            </article>

            <article className="leadership-pillar-card">
              <div className="lp-card-head">
                <span className="lp-index">03</span>
                <span className="lp-tag">COST PROTECTION</span>
              </div>
              <h4 className="lp-title">Zero Trial-and-Error Execution</h4>
              <p className="lp-desc">
                Plant owners often lose crores of rupees to prolonged die trials, high scrap percentages, unplanned hydraulic breakdowns, and excessive fuel consumption. With VSS Alutech&rsquo;s leadership team behind your plant, you bypass costly guesswork and implement proven Standard Operating Procedures (SOPs) from Day 1.
              </p>
            </article>

            <article className="leadership-pillar-card">
              <div className="lp-card-head">
                <span className="lp-index">04</span>
                <span className="lp-tag">CAPABILITY TRANSFER</span>
              </div>
              <h4 className="lp-title">Mentorship &amp; Workforce Upskilling</h4>
              <p className="lp-desc">
                Beyond solving immediate technical breakdowns, our senior leaders train and mentor your internal operators, shift in-charges, die correctors, and maintenance engineers&mdash;building long-term self-sufficiency and operational discipline inside your facility.
              </p>
            </article>
          </div>

          {/* 360-Degree Mastery Over Every Small Detail of Extrusion */}
          <div className="leadership-micro-panel">
            <div className="leadership-subhead-block">
              <span className="about-kicker">360&deg; OPERATIONAL COMMAND</span>
              <h3 className="leadership-subheading">360-Degree Mastery Over Every Small Detail of Extrusion</h3>
              <p className="about-paragraph" style={{ maxWidth: '760px', marginBottom: 0 }}>
                We believe true engineering excellence lives in the finest operational details. Our team possesses granular, end-to-end mastery over every stage of the plant:
              </p>
            </div>

            <div className="micro-process-grid">
              <article className="micro-process-card">
                <div className="micro-card-top">
                  <span className="micro-num">01</span>
                  <span className="micro-scope">METALLURGY</span>
                </div>
                <h4 className="micro-title">Casting &amp; Billet Metallurgy</h4>
                <p className="micro-desc">
                  Alloy composition control (6063, 6061, 6082, 6005, 7000 series), DC casting parameters, grain refinement, ultrasonic testing, and precision homogenization cycles to prevent surface defects and tearing.
                </p>
              </article>

              <article className="micro-process-card">
                <div className="micro-card-top">
                  <span className="micro-num">02</span>
                  <span className="micro-scope">THERMAL</span>
                </div>
                <h4 className="micro-title">Thermal &amp; Heating Precision</h4>
                <p className="micro-desc">
                  Multi-zone gas and induction billet furnace tuning, thermal taper profiling, log hot-shear synchronization, and die preheat oven management to eliminate blistering, speed-cracking, and uneven metal flow.
                </p>
              </article>

              <article className="micro-process-card">
                <div className="micro-card-top">
                  <span className="micro-num">03</span>
                  <span className="micro-scope">HYDRAULICS &amp; PLC</span>
                </div>
                <h4 className="micro-title">Press Hydraulics, Mechanics &amp; PLC Automation</h4>
                <p className="micro-desc">
                  Main ram alignment, container sealing pressure, dummy block clearance, proportional valve diagnostics, pump efficiency audits, and dead-cycle time reduction to maximize strokes per hour.
                </p>
              </article>

              <article className="micro-process-card">
                <div className="micro-card-top">
                  <span className="micro-num">04</span>
                  <span className="micro-scope">TOOLROOM SCIENCE</span>
                </div>
                <h4 className="micro-title">Die Design, Correction &amp; Toolroom Science</h4>
                <p className="micro-desc">
                  Flow simulation analysis, porthole and mandrel deflection control, precision bearing length adjustments, caustic die cleaning protocols, and controlled gas-nitriding schedules that multiply die life and eliminate trial delays.
                </p>
              </article>

              <article className="micro-process-card">
                <div className="micro-card-top">
                  <span className="micro-num">05</span>
                  <span className="micro-scope">RUNOUT &amp; QUENCH</span>
                </div>
                <h4 className="micro-title">Downstream Handling &amp; Quenching</h4>
                <p className="micro-desc">
                  Puller tension synchronization, laminar water/air-mist quenching rates for T5/T6 mechanical properties, stretcher straightening accuracy, and finish-saw cut optimization.
                </p>
              </article>

              <article className="micro-process-card">
                <div className="micro-card-top">
                  <span className="micro-num">06</span>
                  <span className="micro-scope">FINISHING &amp; QA</span>
                </div>
                <h4 className="micro-title">Ageing Ovens &amp; Surface Finishing</h4>
                <p className="micro-desc">
                  Thermal uniformity mapping in ageing furnaces, hardness verification (Webster/Brinell), and surface preparation readiness for anodizing and powder coating lines.
                </p>
              </article>
            </div>
          </div>

          {/* Pan-India Network Dark Liquid Glass Banner */}
          <div className="pan-india-network-card">
            <div className="pan-india-content">
              <span className="leadership-tier-badge">RAPID DEPLOYMENT NETWORK</span>
              <h3 className="pan-india-title">Unmatched Pan-India Industry Network &amp; Troubleshooting Speed</h3>
              <p className="pan-india-desc">
                Because our management professionals and senior engineers are positioned across India&rsquo;s major industrial hubs, we diagnose bottlenecks faster, source vetted components reliably, and deploy specialized manpower anywhere in the country without delay.
              </p>
            </div>

            <div className="pan-india-hubs-grid" aria-label="Active Indian Industrial Regions">
              <span className="hub-glass-cell">Maharashtra</span>
              <span className="hub-glass-cell">Gujarat</span>
              <span className="hub-glass-cell">Uttar Pradesh</span>
              <span className="hub-glass-cell">Bihar</span>
              <span className="hub-glass-cell">Delhi NCR</span>
              <span className="hub-glass-cell">Tamil Nadu</span>
              <span className="hub-glass-cell">Karnataka</span>
              <span className="hub-glass-cell">Odisha</span>
              <span className="hub-glass-cell">Daman &amp; Diu</span>
              <span className="hub-glass-cell">West Bengal</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Excellence */}
      <section className="about-pillars-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">CORE COMMITMENTS</span>
            <h2 className="section-title">The VSS Engineering Standard</h2>
          </div>

          <div className="about-commitments-grid">
            <div className="commitment-card">
              <span className="commitment-number">01</span>
              <h3 className="commitment-title">Turnkey Plant Architecture</h3>
              <p className="commitment-desc">
                From initial site layout and civil foundation planning to hydraulic pump room setup and electrical sub-station sizing, we ensure zero commissioning delays.
              </p>
            </div>

            <div className="commitment-card">
              <span className="commitment-number">02</span>
              <h3 className="commitment-title">Thermal Energy Audits</h3>
              <p className="commitment-desc">
                Furnace efficiency directly dictates operational EBITDA. We inspect burner air-fuel ratios, thermocouple calibration, and insulation linings to cut specific energy consumption.
              </p>
            </div>

            <div className="commitment-card">
              <span className="commitment-number">03</span>
              <h3 className="commitment-title">Die Management Network</h3>
              <p className="commitment-desc">
                Minimizing trial iterations and eliminating profile surface tearing through computer-modeled flow dynamics, nitriding management, and on-site die correction expertise.
              </p>
            </div>

            <div className="commitment-card">
              <span className="commitment-number">04</span>
              <h3 className="commitment-title">Industrial Manpower Supply</h3>
              <p className="commitment-desc">
                Deploying certified, seasoned plant managers, extrusion technicians, maintenance fitters, and operators capable of operating 24/7 continuous production shifts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta-section">
        <div className="container text-center">
          <span className="section-tag">COLLABORATE WITH EXPERTS</span>
          <h2 className="section-title">Partner with VSS Alutech for Your Next Plant Milestone</h2>
          <p className="section-subtitle">
            Whether establishing a new greenfield facility or upgrading existing press lines, let our engineering specialists evaluate your requirements.
          </p>
          <div style={{ marginTop: '32px' }}>
            <button
              type="button"
              className="btn-architectural-dark"
              onClick={() => onNavigate('contact')}
            >
              <span>Schedule a Technical Consultation</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-arrow-icon" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
