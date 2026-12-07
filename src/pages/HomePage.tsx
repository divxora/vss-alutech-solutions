import React from 'react';
import { Hero } from '../components/Hero';
import { LiquidCapabilities } from '../components/LiquidCapabilities';
import { StatsPanel } from '../components/StatsPanel';
import { ProcessRoadmap } from '../components/ProcessRoadmap';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { GeoLifecycleGuide } from '../components/GeoLifecycleGuide';
import { PageRoute } from '../types/navigation';

interface HomePageProps {
  onNavigate: (page: PageRoute, targetSection?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="page-home">
      {/* Editorial Hero matching reference screenshot */}
      <Hero
        onNavigate={onNavigate}
        onOpenConsultation={(service) => onNavigate('contact', service)}
      />

      {/* Direct & Simple Liquid-Effect Capabilities Showcase */}
      <LiquidCapabilities onNavigate={onNavigate} />

      {/* Verified Stats Panel */}
      <StatsPanel />

      {/* Execution Roadmap */}
      <ProcessRoadmap />

      {/* Featured Projects & Sectors */}
      <FeaturedProjects />

      {/* Answer-First GEO Technical Summary & Parameter Matrix */}
      <GeoLifecycleGuide onNavigate={onNavigate} />

      {/* Direct Contact Banner */}
      <section className="home-cta-banner">
        <div className="container">
          <div className="cta-banner-card">
            <div className="cta-banner-text">
              <span className="section-tag" style={{ color: 'var(--color-orange)' }}>READY TO OPTIMIZE?</span>
              <h2 className="cta-banner-title">Consult with Our Extrusion Engineers</h2>
              <p className="cta-banner-desc">
                From Greenfield feasibility studies to recovery troubleshooting and die sourcing — discuss your plant requirements with our specialists.
              </p>
            </div>
            <div className="cta-banner-actions">
              <button
                type="button"
                className="btn-architectural-dark"
                onClick={() => onNavigate('contact')}
              >
                <span>Request Technical Consultation</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-arrow-icon" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <button
                type="button"
                className="btn-architectural-outline"
                onClick={() => onNavigate('about')}
              >
                <span>About Our Firm</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
