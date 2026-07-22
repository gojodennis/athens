import React from 'react';

export default function Masthead() {
  return (
    <header className="layout-section masthead-section">
      {/* Top Banner Title */}
      <div className="title-banner-container">
        <span className="title-text title-left">WILD</span>
        <div className="amphora-logo-wrapper">
          <img 
            src="/assets/header_amphora.png" 
            alt="WILD WEEK ATHENS 2026 Amphora Logo" 
            className="amphora-logo-img" 
          />
        </div>
        <span className="title-text title-right">WEEK</span>
      </div>

      {/* Facts & Top Relief Grid */}
      <div className="facts-grid">
        <div className="facts-card">
          <h2 className="facts-header font-sans">THE FACTS</h2>
          <div className="facts-list">
            <div className="fact-row">
              <span className="fact-key font-mono">D.</span>
              <span className="fact-val font-sans">March 26 — 29, 2026</span>
            </div>
            <div className="fact-row">
              <span className="fact-key font-mono">P.</span>
              <span className="fact-val font-sans">
                27 Mythical Creatures<br />
                <span className="fact-sub">from 11 Countries</span>
              </span>
            </div>
            <div className="fact-row">
              <span className="fact-key font-mono">H.</span>
              <span className="fact-val font-sans">
                Titania Hotel Athens<br />
                <span className="fact-sub">Panepistimiou 52</span><br />
                <span className="fact-sub">Athina 106 78</span>
              </span>
            </div>
            <div className="fact-row">
              <span className="fact-key font-mono">I.</span>
              <span className="fact-val font-sans">No Work, Only Fun</span>
            </div>
          </div>
        </div>

        <div className="top-relief-wrapper">
          <img 
            src="/assets/top_frieze.png" 
            alt="Greek Frieze Marble Relief Artwork" 
            className="relief-img top-relief-img" 
          />
        </div>
      </div>

      <style>{`
        .masthead-section {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .title-banner-container {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
        }

        .title-text {
          font-family: var(--font-title);
          font-size: clamp(3.5rem, 11vw, 11rem);
          font-weight: 900;
          color: var(--bg-accent-blue);
          line-height: 0.9;
          letter-spacing: 0.02em;
        }

        .amphora-logo-wrapper {
          flex: 0 0 auto;
          width: clamp(140px, 20vw, 240px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .amphora-logo-img {
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .facts-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 860px) {
          .facts-grid {
            grid-template-columns: 310px 1fr;
          }
        }

        .facts-card {
          background-color: var(--bg-card-facts);
          border: 1px solid var(--border-color);
          padding: 1.75rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .facts-header {
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: var(--text-secondary);
          text-align: center;
        }

        .facts-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .fact-row {
          display: grid;
          grid-template-columns: 30px 1fr;
          align-items: baseline;
          font-size: 0.82rem;
          line-height: 1.4;
        }

        .fact-key {
          color: var(--bg-accent-blue);
          font-weight: 600;
          font-size: 0.8rem;
        }

        .fact-val {
          color: var(--text-secondary);
          font-weight: 500;
        }

        .fact-sub {
          color: var(--text-secondary);
          font-size: 0.8rem;
        }

        .top-relief-wrapper {
          width: 100%;
          border: 1px solid var(--border-color);
          overflow: hidden;
          max-height: 380px;
        }

        .top-relief-img {
          height: 100%;
          object-position: center;
        }
      `}</style>
    </header>
  );
}
