import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

export default function FooterTicker() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container">
      {/* Horizontal Ticker Banner */}
      <div className="ticker-banner">
        <div className="ticker-track">
          <span>EDITORIAL BASE STRUCTURE • MODULAR LAYOUT FRAMEWORK • NO COPYRIGHTED CONTENT • HIGH PERFORMANCE REACT APP • </span>
          <span>EDITORIAL BASE STRUCTURE • MODULAR LAYOUT FRAMEWORK • NO COPYRIGHTED CONTENT • HIGH PERFORMANCE REACT APP • </span>
        </div>
      </div>

      {/* Footer Details */}
      <div className="footer-meta-row">
        <div className="footer-brand font-mono">
          <span className="brand-dot"></span>
          <span>ATHENS EDITORIAL BASE FRAMEWORK</span>
        </div>

        <div className="footer-links font-mono">
          <a href="#hero">OVERVIEW</a>
          <a href="#index-table">INDEX</a>
          <a href="#schedule">SCHEDULE</a>
          <a href="#faq">FAQ</a>
        </div>

        <button className="back-top-btn font-mono" onClick={scrollToTop} aria-label="Back to top">
          BACK TO TOP <ArrowUp size={14} />
        </button>
      </div>

      <style>{`
        .footer-container {
          width: 100%;
          margin-top: var(--space-lg);
          padding-top: var(--space-md);
          border-top: 2px solid var(--text-primary);
        }

        .ticker-banner {
          background-color: var(--text-primary);
          color: var(--bg-alabaster);
          overflow: hidden;
          padding: 0.6rem 0;
          white-space: nowrap;
          border-radius: 2px;
          margin-bottom: var(--space-md);
        }

        .ticker-track {
          display: inline-block;
          animation: ticker 30s linear infinite;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
        }

        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .footer-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          padding: 0.5rem 0;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .brand-dot {
          width: 8px;
          height: 8px;
          background-color: var(--bg-accent-blue);
          border-radius: 50%;
        }

        .footer-links {
          display: flex;
          gap: 1.25rem;
          font-size: 0.75rem;
        }

        .footer-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 600;
          transition: color 0.15s ease;
        }

        .footer-links a:hover {
          color: var(--bg-accent-blue);
        }

        .back-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: transparent;
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.8rem;
          font-size: 0.7rem;
          font-weight: 700;
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all 0.2s ease;
        }

        .back-top-btn:hover {
          background-color: var(--bg-accent-blue);
          color: #FFFFFF;
          border-color: var(--bg-accent-blue);
        }
      `}</style>
    </footer>
  );
}
