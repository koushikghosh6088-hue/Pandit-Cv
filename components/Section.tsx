import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
  const { ref: titleRef, animationClasses: titleAnimationClasses, style: titleStyle } = useScrollAnimation<HTMLHeadingElement>({
    animationType: 'fadeInUp',
    delay: 200,
    duration: 600
  });
  
  const { ref: contentRef, animationClasses: contentAnimationClasses, style: contentStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 400,
    duration: 600
  });
  
  const titleWords = title.split(' ');
  const highlightedWord = titleWords.pop();
  const mainTitle = titleWords.join(' ');

  return (
    <section id={id} className={`section-padding ${className}`}>
      <div className="container-responsive">
        <h2
          ref={titleRef}
          style={titleStyle}
          className={`text-responsive-lg font-bold text-center mb-16 text-slate-100 
                     transition-all duration-700 ease-out ${titleAnimationClasses}`}
        >
          {mainTitle}{' '}
          <span className="gradient-text relative">
            {highlightedWord}
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 
                            rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
          </span>
        </h2>
        
        <div 
          ref={contentRef}
          style={contentStyle}
          className={`transition-all duration-700 ease-out ${contentAnimationClasses}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section;
