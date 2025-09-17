import React from 'react';
import Section from './Section';
import Timeline from './Timeline';
import { education } from '../constants/portfolioData';

const Education: React.FC = () => {
  return (
    <Section id="education" title="My Education">
      <Timeline items={education} />
    </Section>
  );
};

export default Education;