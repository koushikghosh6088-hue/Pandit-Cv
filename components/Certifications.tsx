import React from 'react';
import Section from './Section';
import { certifications, achievements } from '../constants/portfolioData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import type { Certification, Achievement } from '../types';

const InfoCard: React.FC<{ item: Certification | Achievement; index: number; }> = ({ item, index }) => {
  const { ref, animationClasses, style } = useScrollAnimation<HTMLDivElement>(index * 150);
  
  const description = 'issuer' in item ? item.issuer : item.description;

  return (
    <div ref={ref} style={style} className={`bg-slate-800 p-4 rounded-lg shadow-lg text-center transition-all duration-700 ease-out ${animationClasses}`}>
      <p className="font-bold text-white">{item.name}</p>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
};


const Certifications: React.FC = () => {
  return (
    <Section id="certifications" title="Certifications & Achievements">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-semibold text-center text-slate-100 mb-6">Certifications</h3>
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <InfoCard key={index} item={cert} index={index} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-center text-slate-100 mb-6">Achievements</h3>
          <div className="space-y-4">
            {achievements.map((ach, index) => (
              <InfoCard key={index} item={ach} index={index} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Certifications;
