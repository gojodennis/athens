import React from 'react';

export default function ColumnWelcome() {
  return (
    <section className="layout-section welcome-section">
      <div className="three-column-grid">
        {/* Left Gods Frieze */}
        <div className="frieze-side-container">
          <img 
            src="/assets/left_gods.png" 
            alt="Greek Gods Bas-Relief Left" 
            className="relief-img" 
          />
        </div>

        {/* Center Blue Pillar Container */}
        <div className="pillar-column-container">
          <div className="pillar-top-capital"></div>
          <div className="pillar-body">
            <p className="welcome-text font-mono">
              WELCOME TO WILD WEEK — ATHENS EDITION. IN A LAND ONCE HOME TO ANCIENT GODS, THEY GATHER ONCE AGAIN, A FEW DAYS TO STEP AWAY, COME TOGETHER, AND EMBRACE A DIFFERENT RHYTHM. TO FEAST, EXPLORE, AND CONNECT — GUIDED BY THE SPIRITS OF THE PAST, IN MORE WAYS THAN ONE. NO WORK, NO STRICT AGENDA, JUST A WEEK TO REMEMBER.
            </p>
            
            <button className="see-you-btn font-mono">
              SEE YOU SOON
            </button>
          </div>
          <div className="pillar-base"></div>
        </div>

        {/* Right Gods Frieze */}
        <div className="frieze-side-container">
          <img 
            src="/assets/right_gods.png" 
            alt="Greek Gods Bas-Relief Right" 
            className="relief-img" 
          />
        </div>
      </div>

      <style>{`
        .welcome-section {
          padding-top: 1rem;
        }

        .three-column-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          align-items: stretch;
        }

        @media (min-width: 900px) {
          .three-column-grid {
            grid-template-columns: 1fr 340px 1fr;
          }
        }

        .frieze-side-container {
          border: 1px solid var(--border-color);
          overflow: hidden;
          background-color: var(--bg-surface);
          display: flex;
        }

        .pillar-column-container {
          background-color: var(--bg-accent-blue);
          color: #FFFFFF;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 2.5rem 2rem;
          border-radius: 4px;
          position: relative;
          box-shadow: 0 10px 30px rgba(0, 56, 197, 0.15);
          min-height: 520px;
        }

        .pillar-top-capital {
          width: 90%;
          height: 12px;
          border-top: 3px solid rgba(255, 255, 255, 0.4);
          border-bottom: 2px solid rgba(255, 255, 255, 0.3);
          margin-bottom: 2rem;
        }

        .pillar-body {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          text-align: center;
          gap: 2.5rem;
        }

        .welcome-text {
          font-size: 0.72rem;
          line-height: 1.6;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-weight: 500;
          color: #FFFFFF;
          max-width: 280px;
        }

        .see-you-btn {
          background-color: #002BB0;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 0.75rem 2rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
          max-width: 220px;
        }

        .see-you-btn:hover {
          background-color: #FFFFFF;
          color: var(--bg-accent-blue);
        }

        .pillar-base {
          width: 90%;
          height: 12px;
          border-top: 2px solid rgba(255, 255, 255, 0.3);
          border-bottom: 3px solid rgba(255, 255, 255, 0.4);
          margin-top: 2rem;
        }
      `}</style>
    </section>
  );
}
