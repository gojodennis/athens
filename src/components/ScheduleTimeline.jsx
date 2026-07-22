import React from 'react';

export default function ScheduleTimeline() {
  const scheduleData = [
    {
      dayNum: 'DAY 1',
      dayName: 'THURSDAY',
      date: 'MAR 26TH',
      events: [
        {
          time: 'BEFORE LUNCH',
          tag: 'Fun Fun Fun',
          desc: "If you arrive early or are already in Athens, let's use #wild-week to arrange breakfast and lunch. It's arrival day for most of the team, so things will be a bit more spontaneous."
        },
        {
          time: 'FULL DAY',
          tag: 'Arrival',
          desc: "Safe travels! Submit travel costs via Productive (Wild Weeks / 2026/03 Athens / Transportation). Channel your inner ancient Greek: be wise, be responsible, share your ride. Public transport tickets await you at the hotel."
        },
        {
          time: 'FROM 03:00 PM',
          tag: 'Hotel Checkin',
          desc: "Check-in at The Hotel Titania. FYI: Breakfast is included."
        },
        {
          time: 'IN BETWEEN',
          tag: 'Exciting',
          desc: "For many of you, this is the first time in ages, or even ever, that we're meeting. So take your time. Grab a drink at the hotel bar, go for a walk, show off your latest magic trick. We'll meet for dinner at 8."
        },
        {
          time: '08:00 PM',
          tag: 'Dinner',
          desc: "Since we're around 30 people, we've taken over the whole One Burger. The ancient greeks god might not have had burgers, but we're pretty sure they would've approved. So go big on drinks and burgers and enjoy this one-of-a-kind spot!"
        }
      ]
    },
    {
      dayNum: 'DAY 2',
      dayName: 'FRIDAY',
      date: 'MAR 27TH',
      events: [
        {
          time: '09:00 AM',
          tag: 'Breakfast',
          desc: 'Breakfast is the most important meal of the day. Enjoy what the hotel has to offer, but make sure to check out some of the great bakeries nearby. "Quality of thought depends on quality of coffee." — Aristotle'
        },
        {
          time: '10:00 AM',
          tag: 'Team Activities',
          desc: 'Your team leads have something very special planned. It\'s a surprise, so we\'re just as clueless as you are. "I know that I know nothing." Pretty sure an old Greek philosopher said that.'
        },
        {
          time: '08:00 PM',
          tag: 'Dinner',
          desc: "Whether your leads took you to a taverna for drinks or tried to educate you in a museum, we're pretty sure you'll be hungry again. Luckily, we've got a big table (or maybe a few small ones) waiting for us at 8pm at Ergon House."
        }
      ]
    },
    {
      dayNum: 'DAY 3',
      dayName: 'SATURDAY',
      date: 'MAR 28TH',
      events: [
        {
          time: '08:30 AM',
          tag: 'Breakfast',
          desc: "Breakfast again? At least you know what to get by now. Or try something new. Either way, don't take too long, we've got things to do."
        },
        {
          time: 'FROM 10:00 AM',
          tag: 'Sightseeing',
          desc: "Because we only like lines of code, we got you tickets to skip the line at the Acropolis. Be there between 10 and 11am. Use the rest of the day to explore. There are sooo many very old, old, and newer things to see. Enjoy Athens and have fun with your colleagues."
        },
        {
          time: '08:00 PM',
          tag: 'Dinner',
          desc: "Some of us are already back home, so use #wild-week to arrange dinner with your colleagues. Pretty sure the Italians are missing Pizza already?"
        }
      ]
    }
  ];

  return (
    <section className="layout-section schedule-section" id="schedule">
      <div className="schedule-main-grid">
        {/* Left Schedule Days Column */}
        <div className="schedule-days-container">
          {scheduleData.map((day, idx) => (
            <div key={idx} className="day-block">
              {/* Day Header Row */}
              <div className="day-header-row font-mono">
                <span className="day-num">{day.dayNum}</span>
                <h3 className="day-name">{day.dayName}</h3>
                <span className="day-date">{day.date}</span>
              </div>

              {/* Event Cards */}
              <div className="events-list">
                {day.events.map((evt, eIdx) => (
                  <div key={eIdx} className="event-card">
                    <div className="event-meta-col font-mono">
                      <span className="event-time">{evt.time}</span>
                      <span className="event-tag">{evt.tag}</span>
                    </div>
                    <div className="event-body-col font-sans">
                      <p>{evt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right Tall Marble Relief Sculpture */}
        <div className="schedule-relief-container">
          <img 
            src="/assets/schedule_relief.png" 
            alt="Tall Greek Marble Sculpture Relief" 
            className="relief-img" 
          />
        </div>
      </div>

      <style>{`
        .schedule-section {
          padding-top: 1rem;
        }

        .schedule-main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 960px) {
          .schedule-main-grid {
            grid-template-columns: 1fr 320px;
          }
        }

        .schedule-days-container {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .day-block {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 2rem;
        }

        .day-block:last-child {
          border-bottom: none;
        }

        .day-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--text-primary);
        }

        .day-num {
          font-size: 0.72rem;
          color: var(--text-secondary);
          letter-spacing: 0.08em;
        }

        .day-name {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: var(--text-blue);
          text-transform: uppercase;
        }

        .day-date {
          font-size: 0.72rem;
          color: var(--text-secondary);
          letter-spacing: 0.08em;
        }

        .events-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .event-card {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
          background-color: rgba(255, 255, 255, 0.4);
          border: 1px solid var(--border-subtle);
          padding: 1.25rem;
          border-radius: 2px;
        }

        @media (min-width: 640px) {
          .event-card {
            grid-template-columns: 180px 1fr;
          }
        }

        .event-meta-col {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .event-time {
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .event-tag {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .event-body-col p {
          font-size: 0.82rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        .schedule-relief-container {
          border: 1px solid var(--border-color);
          overflow: hidden;
          background-color: var(--bg-surface);
          display: flex;
        }
      `}</style>
    </section>
  );
}
