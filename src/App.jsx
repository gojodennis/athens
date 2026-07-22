import React from 'react';
import Masthead from './components/Masthead';
import ColumnWelcome from './components/ColumnWelcome';
import PackingChecklist from './components/PackingChecklist';
import ScheduleTimeline from './components/ScheduleTimeline';
import GreekVocab from './components/GreekVocab';
import AccordionFaq from './components/AccordionFaq';
import FooterFrieze from './components/FooterFrieze';

export default function App() {
  return (
    <div className="editorial-container">
      <Masthead />
      <ColumnWelcome />
      <PackingChecklist />
      <ScheduleTimeline />
      <GreekVocab />
      <AccordionFaq />
      <FooterFrieze />
    </div>
  );
}
