import React from 'react';

export default function FooterFrieze() {
  return (
    <footer className="layout-section footer-section">
      <div className="footer-frieze-wrapper">
        <img 
          src="/assets/footer_frieze.png" 
          alt="Bottom Greek Frieze Marble Carving" 
          className="relief-img footer-frieze-img" 
        />
      </div>

      <style>{`
        .footer-section {
          padding-top: 1rem;
          padding-bottom: 2rem;
        }

        .footer-frieze-wrapper {
          width: 100%;
          border: 1px solid var(--border-color);
          overflow: hidden;
          background-color: var(--bg-surface);
          max-height: 280px;
        }

        .footer-frieze-img {
          height: 100%;
          object-position: center;
        }
      `}</style>
    </footer>
  );
}
