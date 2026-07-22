import React from 'react';
import { Layers, Box, Cpu, Grid, Hexagon, Shield, Database } from 'lucide-react';

export default function CatalogGrid() {
  const catalogItems = [
    { icon: Layers, title: 'SPECIFICATION CARD 01', subtitle: 'TYPE A - STRUCTURAL', tag: 'REV 1.0' },
    { icon: Box, title: 'SPECIFICATION CARD 02', subtitle: 'TYPE B - GEOMETRIC', tag: 'REV 1.2' },
    { icon: Cpu, title: 'SPECIFICATION CARD 03', subtitle: 'TYPE C - COMPONENT', tag: 'REV 2.0' },
    { icon: Grid, title: 'SPECIFICATION CARD 04', subtitle: 'TYPE D - MATRIX', tag: 'REV 2.1' },
    { icon: Hexagon, title: 'SPECIFICATION CARD 05', subtitle: 'TYPE E - POLYGONAL', tag: 'REV 3.0' },
  ];

  return (
    <section id="specifications" className="layout-section catalog-grid-section">
      <div className="section-label-tag">
        <span>05. ARTIFACT & COMPONENT CATALOG SHOWCASE</span>
      </div>

      <div className="catalog-grid-container">
        {catalogItems.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div key={idx} className="catalog-spec-card">
              <div className="card-icon-container">
                <IconComp size={24} className="card-icon" />
              </div>
              <div className="card-details">
                <span className="card-tag font-mono">{item.tag}</span>
                <h4 className="card-title">{item.title}</h4>
                <p className="card-subtitle font-mono">{item.subtitle}</p>
              </div>
              <div className="card-placeholder-slot">
                <span className="slot-text font-mono">ASSET SLOT</span>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .catalog-grid-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: var(--space-md);
        }

        .catalog-spec-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
          box-shadow: var(--shadow-subtle);
        }

        .catalog-spec-card:hover {
          transform: translateY(-3px);
          border-color: var(--bg-accent-blue);
          box-shadow: var(--shadow-hover);
        }

        .card-icon-container {
          width: 44px;
          height: 44px;
          background-color: var(--bg-accent-light);
          color: var(--bg-accent-blue);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-tag {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--bg-accent-blue);
          background-color: var(--bg-alabaster);
          padding: 0.15rem 0.4rem;
          border-radius: 2px;
          display: inline-block;
          margin-bottom: 0.25rem;
        }

        .card-title {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .card-subtitle {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .card-placeholder-slot {
          background-color: #ECEAE3;
          border: 1px dashed #BEBBB0;
          border-radius: 2px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .slot-text {
          font-size: 0.65rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }
      `}</style>
    </section>
  );
}
