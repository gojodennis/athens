import React from 'react';
import WireframePlaceholder from './WireframePlaceholder';
import { Disc, ListFilter } from 'lucide-react';

export default function IndexTable() {
  const tableItems = [
    { id: '01', title: 'CATALOG ENTRY TITLE A', category: 'CATEGORICAL INDEX', date: 'SECTION 01' },
    { id: '02', title: 'CATALOG ENTRY TITLE B', category: 'SPECIFICATION LAB', date: 'SECTION 02' },
    { id: '03', title: 'CATALOG ENTRY TITLE C', category: 'ARCHIVAL RECORD', date: 'SECTION 03' },
    { id: '04', title: 'CATALOG ENTRY TITLE D', category: 'DESIGN SYSTEM TOKEN', date: 'SECTION 04' },
    { id: '05', title: 'CATALOG ENTRY TITLE E', category: 'EDITORIAL FEATURE', date: 'SECTION 05' },
    { id: '06', title: 'CATALOG ENTRY TITLE F', category: 'PROGRAM DIRECTORY', date: 'SECTION 06' },
    { id: '07', title: 'CATALOG ENTRY TITLE G', category: 'EXHIBIT SUMMARY', date: 'SECTION 07' },
  ];

  return (
    <section id="index-table" className="layout-section index-table-section">
      <div className="section-label-tag">
        <span>03. INDEX DIRECTORY & CIRCULAR VISUALIZERS</span>
      </div>

      <div className="table-layout-grid">
        {/* Left Side: Numbered Dotted Leader Table */}
        <div className="table-container-card">
          <div className="table-header-row">
            <span className="font-mono text-bold"><ListFilter size={14} /> DIRECTORY INDEX</span>
            <span className="font-mono text-muted">07 ITEMS RECORDED</span>
          </div>

          <div className="dotted-table-list">
            {tableItems.map((item) => (
              <div className="dotted-row" key={item.id}>
                <span className="row-id">{item.id}</span>
                <span className="row-title">{item.title}</span>
                <span className="row-dots"></span>
                <span className="row-category">{item.category}</span>
                <span className="row-tag">{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Circular Disc Visualizer Cards */}
        <div className="disc-visualizer-card">
          <div className="disc-header font-mono">
            <Disc size={14} className="accent-blue" />
            <span>DISC GRAPHIC PLACEHOLDERS</span>
          </div>

          <div className="disc-graphics-row">
            <div className="disc-circle-wrapper">
              <svg viewBox="0 0 100 100" className="disc-svg">
                <circle cx="50" cy="50" r="46" fill="none" stroke="#D8D6CC" strokeWidth="2" />
                <circle cx="50" cy="50" r="34" fill="none" stroke="#D8D6CC" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="50" cy="50" r="22" fill="none" stroke="#0040C8" strokeWidth="2" />
                <circle cx="50" cy="50" r="8" fill="#0040C8" />
              </svg>
              <span className="disc-label">DISC ALPHA</span>
            </div>

            <div className="disc-circle-wrapper">
              <svg viewBox="0 0 100 100" className="disc-svg">
                <circle cx="50" cy="50" r="46" fill="none" stroke="#0040C8" strokeWidth="2" strokeDasharray="6 4" />
                <circle cx="50" cy="50" r="30" fill="none" stroke="#D8D6CC" strokeWidth="2" />
                <circle cx="50" cy="50" r="14" fill="#0040C8" />
              </svg>
              <span className="disc-label">DISC BETA</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .table-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-md);
        }

        @media (min-width: 960px) {
          .table-layout-grid {
            grid-template-columns: 1.8fr 1fr;
          }
        }

        .table-container-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 1.5rem;
          box-shadow: var(--shadow-subtle);
        }

        .table-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-subtle);
          margin-bottom: 1rem;
          font-size: 0.8rem;
        }

        .dotted-table-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .dotted-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
        }

        .row-id {
          font-family: var(--font-mono);
          font-weight: 700;
          color: var(--bg-accent-blue);
          width: 24px;
        }

        .row-title {
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
        }

        .row-dots {
          flex: 1;
          border-bottom: 1.5px dotted var(--border-color);
          min-width: 20px;
          height: 1px;
          align-self: flex-end;
          margin-bottom: 4px;
        }

        .row-category {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
          white-space: nowrap;
        }

        .row-tag {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          background-color: var(--bg-alabaster);
          padding: 0.2rem 0.5rem;
          border-radius: 2px;
          border: 1px solid var(--border-subtle);
          white-space: nowrap;
        }

        .disc-visualizer-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .disc-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .disc-graphics-row {
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 1.5rem 0;
          gap: 1rem;
        }

        .disc-circle-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          width: 110px;
        }

        .disc-svg {
          width: 100px;
          height: 100px;
          transition: transform 0.3s ease;
        }

        .disc-circle-wrapper:hover .disc-svg {
          transform: rotate(45deg);
        }

        .disc-label {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
}
