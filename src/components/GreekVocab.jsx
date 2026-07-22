import React from 'react';
import { PlayCircle } from 'lucide-react';

const VesselIcon = ({ shape = 'amphora' }) => {
  // Electric royal blue SVG ceramic vessels
  const blue = "#0038C5";
  
  if (shape === 'bowl') {
    return (
      <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 8C4 8 8 28 24 28C40 28 44 8 44 8H4Z" fill={blue} />
        <ellipse cx="24" cy="8" rx="20" ry="3" fill="#002BB0" />
        <path d="M20 28H28V30H20V28Z" fill={blue} />
      </svg>
    );
  }
  if (shape === 'jug') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 6C12 6 28 6 28 6L26 12C32 18 30 32 20 36C10 32 8 18 14 12L12 6Z" fill={blue} />
        <path d="M26 10C32 12 34 22 28 26" stroke={blue} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (shape === 'kantharos') {
    return (
      <svg width="44" height="40" viewBox="0 0 44 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 8L16 26C16 30 28 30 28 26L30 8H14Z" fill={blue} />
        <path d="M20 30H24V36H20V30Z" fill={blue} />
        <rect x="18" y="36" width="8" height="2" fill={blue} />
        <path d="M14 10C6 8 4 22 15 24" stroke={blue} strokeWidth="3.5" fill="none" />
        <path d="M30 10C38 8 40 22 29 24" stroke={blue} strokeWidth="3.5" fill="none" />
      </svg>
    );
  }
  if (shape === 'plate') {
    return (
      <svg width="52" height="20" viewBox="0 0 52 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 6C2 6 12 16 26 16C40 16 50 6 50 6H2Z" fill={blue} />
        <ellipse cx="26" cy="6" rx="24" ry="2.5" fill="#002BB0" />
      </svg>
    );
  }
  
  // Default Amphora / Pitcher
  return (
    <svg width="36" height="48" viewBox="0 0 36 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4H24V8L28 14C34 22 30 38 18 42C6 38 2 22 8 14L12 8V4Z" fill={blue} />
      <path d="M12 4H24V6H12V4Z" fill="#002BB0" />
      <path d="M8 12C2 16 2 28 8 32" stroke={blue} strokeWidth="3" fill="none" />
      <path d="M28 12C34 16 34 28 28 32" stroke={blue} strokeWidth="3" fill="none" />
      <rect x="14" y="42" width="8" height="3" fill={blue} />
    </svg>
  );
};

export default function GreekVocab() {
  const vocabItems = [
    { eng: 'Hello', monde: 'Yassou', tim: 'Giasoú', vessel: 'bowl' },
    { eng: 'Thanks', monde: 'Efcharistó', tim: 'Eugaristó', vessel: 'plate' },
    { eng: 'Good morning', monde: 'Kaliméra', tim: 'Kaliméra', vessel: 'kantharos' },
    { eng: 'Good evening', monde: 'Kalispéra', tim: 'Kalispera', vessel: 'amphora' },
    { eng: 'Good night', monde: 'Kalinýchta', tim: 'Kalinúgta', vessel: 'bowl' },
    { eng: 'How are you?', monde: 'Ti kánete?', tim: 'Ti kánete;', vessel: 'amphora' },
    { eng: "I'm hungry", monde: 'Peináo', tim: 'Peinó', vessel: 'jug' },
    { eng: "I'm thirsty", monde: 'Dipsáo', tim: 'Dipsó', vessel: 'plate' },
    { eng: 'A beer, please', monde: 'Mia býra, parakaló', tim: 'Mia mpúra, parakaló', vessel: 'amphora' },
    { eng: 'A glass of Wine, please', monde: 'Éna potíri krasí, parakaló', tim: 'Éna potíri krasí, parakaló', vessel: 'jug' },
    { eng: 'One round of uzo, please', monde: 'Énan gýro oúzo, parakaló', tim: 'Énan gýro oúzo, parakaló', vessel: 'amphora' },
    { eng: 'Cheers', monde: 'Yamas', tim: 'Geiá mas', vessel: 'plate' },
    { eng: "I'm fine with working overtime", monde: 'Eímai mia chará me tin yperoría', tim: 'Eímai mia chará me tin yperoría', vessel: 'jug' },
    { eng: 'My man!', monde: 'O ánthrōpós mou!', tim: 'O ánthrōpós mou!', vessel: 'jug' },
    { eng: 'I love forward fridays', monde: 'Latreúo tis Paraskevés pou érchontai brostá', tim: 'Latreúo tis Paraskevés pou érchontai brostá', vessel: 'kantharos' },
    { eng: 'Wow', monde: 'Po Po', tim: 'Po po', vessel: 'bowl' },
    { eng: 'I tracked my hours', monde: 'Parakoloúthisa tis óres mou', tim: 'Parakoloúthisa tis óres mou', vessel: 'amphora' },
  ];

  return (
    <section className="layout-section vocab-section">
      {/* Legend & Audio Button Header */}
      <div className="vocab-header-bar font-mono">
        <div className="vocab-legend">
          <span className="legend-item">I = ENGLISH</span>
          <span className="legend-item">II = GREEK — WRONGLY PRONOUNCED BY MONDE</span>
          <span className="legend-item">III = GREEK — CORRECTLY PRONOUNCED BY FINANCE TIM</span>
        </div>

        <button className="finance-tim-btn font-mono">
          <PlayCircle size={14} />
          <span>Short Intro by Finance Tim</span>
        </button>
      </div>

      {/* 17 Vocabulary Items Grid */}
      <div className="vocab-grid">
        {vocabItems.map((item, idx) => (
          <div key={idx} className="vocab-card">
            <div className="vessel-icon-wrapper">
              <VesselIcon shape={item.vessel} />
            </div>

            <div className="vocab-content font-sans">
              <h4 className="eng-title">{item.eng}</h4>
              
              <div className="pronunciation-row">
                <span className="bullet-dot"></span>
                <span className="transliteration">{item.monde}</span>
              </div>

              <div className="pronunciation-row">
                <span className="bullet-dot"></span>
                <span className="greek-text">{item.tim}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .vocab-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding-top: 1rem;
        }

        .vocab-header-bar {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          justify-content: space-between;
          align-items: flex-start;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        @media (min-width: 860px) {
          .vocab-header-bar {
            flex-direction: row;
            align-items: center;
          }
        }

        .vocab-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .finance-tim-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--bg-accent-blue);
          color: #FFFFFF;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 100px;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .finance-tim-btn:hover {
          background-color: var(--bg-accent-blue-hover);
        }

        .vocab-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .vocab-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background-color: rgba(255, 255, 255, 0.4);
          border: 1px solid var(--border-subtle);
          padding: 1rem 1.25rem;
          border-radius: 2px;
        }

        .vessel-icon-wrapper {
          flex: 0 0 50px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .vocab-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .eng-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .pronunciation-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .bullet-dot {
          width: 5px;
          height: 5px;
          background-color: var(--bg-accent-blue);
          border-radius: 50%;
          display: inline-block;
          flex: 0 0 auto;
        }

        .transliteration {
          font-weight: 500;
        }

        .greek-text {
          font-weight: 500;
        }
      `}</style>
    </section>
  );
}
