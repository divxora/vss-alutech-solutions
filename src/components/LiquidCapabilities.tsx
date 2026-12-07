import React, { useEffect, useRef } from 'react';
import { PageRoute } from '../types/navigation';

interface LiquidCapabilitiesProps {
  onNavigate: (page: PageRoute, targetSection?: string) => void;
}

interface CapabilityOption {
  index: string;
  title: string;
  summary: string;
  targetSection: string;
}

const CAPABILITY_OPTIONS: CapabilityOption[] = [
  {
    index: '01',
    title: 'Extrusion Presses',
    summary: '500T–10,000T press sizing, hydraulics & PLC lines',
    targetSection: 'press-solutions',
  },
  {
    index: '02',
    title: 'Furnace Solutions',
    summary: 'Gas & induction billet heaters, hot shears & ovens',
    targetSection: 'furnace-solutions',
  },
  {
    index: '03',
    title: 'Plant Maintenance',
    summary: 'Recovery audits, downtime reduction & plant layout',
    targetSection: 'plant-troubleshooting',
  },
  {
    index: '04',
    title: 'Dies & Toolroom',
    summary: 'Precision profile dies, trials & nitriding control',
    targetSection: 'toolroom-dies',
  },
  {
    index: '05',
    title: 'Technical Crews',
    summary: 'Certified press operators, die correctors & engineers',
    targetSection: 'manpower-supplier',
  },
];

export const LiquidCapabilities: React.FC<LiquidCapabilitiesProps> = ({ onNavigate }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--liquid-mx', `${clientX - rect.left}px`);
      el.style.setProperty('--liquid-my', `${clientY - rect.top}px`);
      el.style.setProperty('--liquid-active', '1');
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--liquid-active', '0');
  };

  return (
    <section className="liquid-capabilities-section" id="core-pillars" aria-labelledby="liquidCapabilitiesHeading">
      <div className="container">
        <div className="liquid-section-head">
          <div>
            <h2 id="liquidCapabilitiesHeading" className="liquid-section-title">
              Core Extrusion Solutions
            </h2>
            <p className="liquid-section-subtitle">
              Direct engineering support across every stage of your extrusion plant.
            </p>
          </div>
          <button
            type="button"
            className="liquid-all-link"
            onClick={() => onNavigate('solutions')}
          >
            <span>View All Solutions</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        <div
          ref={stageRef}
          className="liquid-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {/* Ambient molten-aluminium & warm-bronze fluid backdrop */}
          <div className="liquid-ambient-backdrop" aria-hidden="true">
            <span className="liquid-orb liquid-orb-1"></span>
            <span className="liquid-orb liquid-orb-2"></span>
            <span className="liquid-orb liquid-orb-3"></span>
            <span className="liquid-pointer-glow"></span>
          </div>

          <div className="liquid-options-grid">
            {CAPABILITY_OPTIONS.map((item, idx) => (
              <button
                key={item.targetSection}
                type="button"
                className={`liquid-tile ${idx >= 3 ? 'liquid-tile-wide' : ''}`}
                onClick={() => onNavigate('solutions', item.targetSection)}
              >
                {/* Rising dual-wave liquid fill on hover/focus */}
                <span className="liquid-wave-fill" aria-hidden="true">
                  <svg
                    className="liquid-wave-svg liquid-wave-back"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                  >
                    <path d="M0,48 C150,96 300,0 450,48 C600,96 750,0 900,48 C1050,96 1150,24 1200,48 L1200,120 L0,120 Z" />
                  </svg>
                  <svg
                    className="liquid-wave-svg liquid-wave-front"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                  >
                    <path d="M0,56 C180,8 340,104 540,56 C740,8 920,104 1100,56 C1150,44 1180,48 1200,56 L1200,120 L0,120 Z" />
                  </svg>
                  <span className="liquid-wave-body"></span>
                </span>

                {/* Specular glass reflection sweep */}
                <span className="liquid-glass-sheen" aria-hidden="true"></span>

                <span className="liquid-tile-inner">
                  <span className="liquid-tile-top">
                    <span className="liquid-tile-index">{item.index}</span>
                    <span className="liquid-tile-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <line x1="6" y1="18" x2="18" y2="6"></line>
                        <polyline points="8 6 18 6 18 16"></polyline>
                      </svg>
                    </span>
                  </span>

                  <span className="liquid-tile-bottom">
                    <span className="liquid-tile-title">{item.title}</span>
                    <span className="liquid-tile-summary">{item.summary}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
