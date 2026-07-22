import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function AccordionFaq() {
  const [openIndices, setOpenIndices] = useState([0, 1, 2]);

  const faqs = [
    {
      q: 'HOW TO GET MY FLIGHT TICKETS?',
      a: 'All flight tickets got sent to your wild email address. If that is not the case, please get in touch with @mment. If you have any questions related to your flight, feel free to contact the airline directly.'
    },
    {
      q: 'ANY ARRIVAL INSTRUCTIONS?',
      a: 'Once you land in Athens, you have several ways to get to the hotel. You can take the Metro Line 3 (blue line), 24-hour express buses, suburban rail or share a taxi/uber ride. Everybody will get a public transport ticket after arrival at the hotel. Make sure to always carry it with you while you travel.'
    },
    {
      q: 'WHAT ABOUT PHOTOS & VIDEOS?',
      a: "Please take photos or videos with your phone or camera. We'd love for everyone to share their best shots in this Google Drive folder. Please pre-select what you upload: Keep the best moments and leave out duplicates or media where someone doesn't look great. If in doubt, just ask the person. And if you prefer not to be posted anywhere, let Matthias know — we'll respect that."
    },
    {
      q: 'ARE THERE EMERGENCY CONTACTS?',
      a: 'Yes, emergency contacts and medical helplines are listed in the event packet provided upon check-in.'
    },
    {
      q: 'DO I NEED TO BRING MY LAPTOP?',
      a: "Yes. Please bring your laptop in case there's a project related emergency."
    },
    {
      q: "WHAT'S THE WEATHER LIKE?",
      a: 'Athens in late March is mild and pleasant, with average daytime temperatures around 18°C–20°C (64°F–68°F).'
    },
    {
      q: 'HOW TO REIMBURSE ANY OF MY COSTS?',
      a: 'Submit all expense receipts via Productive under the 2026/03 Athens Transportation budget.'
    },
    {
      q: 'ANYTHING ELSE?',
      a: 'Bring your enthusiasm and get ready for an unforgettable week in Athens!'
    }
  ];

  const toggleFaq = (index) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter(i => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <section className="layout-section faq-section" id="faqs">
      <h2 className="section-header-title font-sans">FAQS</h2>

      <div className="faq-main-grid">
        {/* Left Column Marble Relief Sculpture */}
        <div className="faq-relief-container">
          <img 
            src="/assets/faq_relief.png" 
            alt="Greek Marble Relief Sculpture FAQ" 
            className="relief-img" 
          />
        </div>

        {/* Right Column Accordion Items */}
        <div className="faq-accordion-container font-mono">
          {faqs.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button 
                  className="faq-question-btn" 
                  onClick={() => toggleFaq(idx)}
                >
                  <span className="faq-q-text">{faq.q}</span>
                  <span className="faq-icon-wrapper">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="faq-answer-box font-sans">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .faq-section {
          padding-top: 1rem;
        }

        .faq-main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 860px) {
          .faq-main-grid {
            grid-template-columns: 310px 1fr;
          }
        }

        .faq-relief-container {
          border: 1px solid var(--border-color);
          overflow: hidden;
          background-color: var(--bg-surface);
          display: flex;
        }

        .faq-accordion-container {
          display: flex;
          flex-direction: column;
        }

        .faq-item {
          border-bottom: 1px solid var(--border-color);
          padding: 1rem 0;
        }

        .faq-item:first-child {
          border-top: 1px solid var(--border-color);
        }

        .faq-question-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: none;
          border: none;
          text-align: left;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--bg-accent-blue);
          cursor: pointer;
          padding: 0.5rem 0;
        }

        .faq-icon-wrapper {
          color: var(--bg-accent-blue);
          display: flex;
          align-items: center;
        }

        .faq-answer-box {
          padding: 0.5rem 0 0.75rem 0;
        }

        .faq-answer-box p {
          font-size: 0.8rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
}
