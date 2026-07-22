import React from 'react';
import { Volume2 } from 'lucide-react';

export default function PackingChecklist() {
  const col1 = [
    { num: 'I', item: 'Passport' },
    { num: 'II', item: 'Flight Tickets' },
    { num: 'IV', item: 'Credit Card + Some Cash (EUR)' },
    { num: 'V', item: 'Refillable Water Bottles' },
    { num: 'VI', item: 'Any Required Meds' },
    { num: 'VII', item: 'Casual Clothing' },
    { num: 'VIII', item: 'Jacket' },
  ];

  const col2 = [
    { num: 'IX', item: 'Comfortable Shoes' },
    { num: 'X', item: 'Basic Hygiene Essentials' },
    { num: 'XII', item: 'Sunscreen' },
    { num: 'XIII', item: 'Notebook & Pen' },
    { num: 'XIV', item: 'Sunglasses' },
    { num: 'XV', item: 'Laptop' },
    { num: 'XVI', item: 'Emergency Pizza' },
  ];

  return (
    <section className="layout-section packing-section">
      <h2 className="section-header-title font-sans">WHAT YOU SHOULD BRING</h2>

      <div className="packing-top-grid">
        {/* Left Luggage Sculpture */}
        <div className="luggage-container">
          <img 
            src="/assets/luggage.png" 
            alt="Stacked Luggage Greek Sculpture" 
            className="relief-img" 
          />
        </div>

        {/* Packing Items 2-Column Grid */}
        <div className="checklist-container">
          <div className="checklist-col">
            {col1.map((entry) => (
              <div key={entry.num} className="checklist-row">
                <span className="roman-num font-mono">{entry.num}</span>
                <span className="dotted-leader"></span>
                <span className="item-name font-sans">{entry.item}</span>
              </div>
            ))}
          </div>

          <div className="checklist-col">
            {col2.map((entry) => (
              <div key={entry.num} className="checklist-row">
                <span className="roman-num font-mono">{entry.num}</span>
                <span className="dotted-leader"></span>
                <span className="item-name font-sans">{entry.item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Circular Discs Bottom Row */}
      <div className="discs-bottom-grid">
        <div className="disc-placeholder-left"></div>
        
        <div className="disc-card">
          <img 
            src="/assets/meander_disc.png" 
            alt="Greek Meander Labyrinth Disc" 
            className="disc-img" 
          />
        </div>

        <div className="disc-card curated-card">
          <img 
            src="/assets/curated_disc.png" 
            alt="Curated By Anna Audio Medallion" 
            className="disc-img" 
          />
          <div className="curated-badge font-mono">
            <span>CURATED BY ANNA</span>
            <Volume2 size={12} className="sound-icon" />
          </div>
        </div>
      </div>

      <style>{`
        .packing-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .packing-top-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 860px) {
          .packing-top-grid {
            grid-template-columns: 310px 1fr;
          }
        }

        .luggage-container {
          border: 1px solid var(--border-color);
          overflow: hidden;
          background-color: var(--bg-surface);
          max-height: 480px;
        }

        .checklist-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem 3rem;
          padding: 1rem 0;
        }

        @media (min-width: 768px) {
          .checklist-container {
            grid-template-columns: 1fr 1fr;
          }
        }

        .checklist-col {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .checklist-row {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          font-size: 0.82rem;
        }

        .roman-num {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          min-width: 32px;
        }

        .dotted-leader {
          flex: 1;
          border-bottom: 1px dotted var(--border-color);
          height: 1px;
          margin: 0 0.25rem;
          opacity: 0.8;
        }

        .item-name {
          color: var(--text-primary);
          font-weight: 500;
          text-align: right;
          white-space: nowrap;
        }

        .discs-bottom-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          align-items: center;
          margin-top: 1rem;
        }

        @media (min-width: 860px) {
          .discs-bottom-grid {
            grid-template-columns: 310px 1fr 1fr;
          }
        }

        .disc-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .disc-img {
          width: 100%;
          max-width: 320px;
          height: auto;
          object-fit: contain;
          border-radius: 50%;
        }

        .curated-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .curated-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-top: 0.5rem;
          padding-left: 1rem;
        }

        .sound-icon {
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
}
