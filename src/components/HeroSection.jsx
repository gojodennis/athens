import React from 'react';
import WireframePlaceholder from './WireframePlaceholder';
import { ArrowRight, Info, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="hero" className="layout-section hero-section">
      <div className="section-label-tag">
        <span>02. HERO FEATURE & ARTWORK LAYOUT</span>
      </div>

      <div className="hero-grid">
        {/* Left Side Visual Grid */}
        <div className="side-grid left-grid">
          <WireframePlaceholder label="SIDE ARTWORK 01" dimensions="300 x 200 PX" height="150px" />
          <WireframePlaceholder label="SIDE ARTWORK 02" dimensions="300 x 200 PX" height="150px" />
          <WireframePlaceholder label="SIDE ARTWORK 03" dimensions="300 x 200 PX" height="150px" />
        </div>

        {/* Center High-Contrast Featured Column (Replaces Blue Pillar) */}
        <div className="center-feature-column">
          <div className="feature-column-badge">
            <Sparkles size={14} /> FEATURED HIGHLIGHT
          </div>

          <h2 className="feature-column-heading">
            STRUCTURAL FRAMEWORK & LAYOUT ARCHITECTURE
          </h2>

          <div className="feature-divider"></div>

          <p className="feature-column-body">
            This high-impact vertical column serves as the central focal point of the layout. 
            All original graphics and copyrighted materials have been replaced with clean 
            modular placeholders ready for custom content insertion.
          </p>

          <div className="wireframe-box center-column-placeholder">
            <span className="placeholder-label">CENTER MEDIA SLOT</span>
            <span className="placeholder-dims">280 x 180 PX</span>
          </div>

          <div className="feature-column-footer">
            <a href="#schedule" className="btn-primary">
              EXPLORE PROGRAM <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Right Side Visual Grid */}
        <div className="side-grid right-grid">
          <WireframePlaceholder label="SIDE ARTWORK 04" dimensions="300 x 200 PX" height="150px" />
          <WireframePlaceholder label="SIDE ARTWORK 05" dimensions="300 x 200 PX" height="150px" />
          <WireframePlaceholder label="SIDE ARTWORK 06" dimensions="300 x 200 PX" height="150px" />
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-md);
          align-items: stretch;
        }

        @media (min-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr 340px 1fr;
          }
        }

        .side-grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        /* Center Column Styling */
        .center-feature-column {
          background-color: var(--bg-accent-blue);
          color: var(--text-on-blue);
          border-radius: var(--radius-sm);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.25rem;
          box-shadow: var(--shadow-hover);
        }

        .feature-column-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          background-color: rgba(255, 255, 255, 0.15);
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          width: fit-content;
        }

        .feature-column-heading {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .feature-divider {
          width: 40px;
          height: 3px;
          background-color: #FFFFFF;
          opacity: 0.6;
        }

        .feature-column-body {
          font-size: 0.88rem;
          line-height: 1.6;
          opacity: 0.9;
        }

        .center-column-placeholder {
          background-color: rgba(255, 255, 255, 0.12) !important;
          border: 1px dashed rgba(255, 255, 255, 0.4) !important;
          color: #FFFFFF !important;
          min-height: 120px;
        }

        .center-column-placeholder .placeholder-label,
        .center-column-placeholder .placeholder-dims {
          color: #FFFFFF !important;
        }

        .feature-column-footer {
          padding-top: 0.5rem;
        }

        .feature-column-footer .btn-primary {
          background-color: #FFFFFF;
          color: var(--bg-accent-blue);
          width: 100%;
        }

        .feature-column-footer .btn-primary:hover {
          background-color: var(--bg-alabaster);
        }
      `}</style>
    </section>
  );
}
