import React from 'react';
import Section from './Section';
import Timeline from './Timeline';
import { experiences } from '../constants/portfolioData';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Career Experience">
      <Timeline items={experiences} />
    </Section>
  );
};

export default Experience;