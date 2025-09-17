import React, { useState } from 'react';
import type { TimelineItem } from '../types';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface TimelineProps {
  items: TimelineItem[];
}

const TimelineEntry: React.FC<{ item: TimelineItem; index: number }> = ({ item, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isEven = index % 2 === 0;
  
  const { ref, animationClasses, style } = useScrollAnimation<HTMLDivElement>({
    delay: index * 200,
    animationType: isEven ? 'fadeInLeft' : 'fadeInRight',
    duration: 600
  });

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="relative mb-12 flex items-start">
      {/* Timeline Dot */}
      <div className="absolute left-4 md:left-1/2 top-6 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 
                      border-4 border-slate-900 -ml-3 z-10 shadow-lg shadow-cyan-400/30
                      hover:scale-125 transition-transform duration-300 cursor-pointer group"
           onClick={toggleExpand}
           role="button"
           aria-label="Toggle details"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 
                        animate-ping opacity-20 group-hover:opacity-40" />
      </div>
      
      {/* Content Card */}
      <div 
        ref={ref} 
        style={style} 
        className={`w-full group ml-10 md:ml-0 transition-all duration-700 ease-out ${animationClasses} 
                   ${isEven ? 'md:mr-auto md:pr-16 md:w-1/2' : 'md:ml-auto md:pl-16 md:w-1/2'}`}
      >
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-6 md:p-8 rounded-xl 
                        shadow-xl border border-slate-700 hover:border-cyan-400/50 
                        transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl 
                        hover:shadow-cyan-400/20 overflow-hidden">
          
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-purple-400/5 to-cyan-400/5 
                          opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Header */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full 
                               border border-cyan-400/30">
                {item.period}
              </span>
              
              {/* Expand/Collapse Button */}
              <button
                onClick={toggleExpand}
                className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 p-1 rounded-full 
                           hover:bg-slate-700/50 focus-visible"
                aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
              >
                <svg 
                  className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 
                           transition-colors duration-300">
              {item.title}
            </h3>
            
            <p className="text-md font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
              </svg>
              {item.institution}
            </p>
            
            {/* Description */}
            <div className={`transition-all duration-500 ease-out overflow-hidden ${
              isExpanded ? 'max-h-96 opacity-100' : 'max-h-20 opacity-80'
            }`}>
              {Array.isArray(item.description) ? (
                <ul className="space-y-2 text-slate-300 leading-relaxed">
                  {item.description.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 group/item hover:text-cyan-300 transition-colors duration-300">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0 
                                      group-hover/item:bg-cyan-300 transition-colors duration-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-300 leading-relaxed">{item.description}</p>
              )}
            </div>
            
            {/* Show More/Less Indicator */}
            {Array.isArray(item.description) && item.description.length > 2 && (
              <div className="mt-4 text-center">
                <button
                  onClick={toggleExpand}
                  className="text-cyan-400 hover:text-cyan-300 text-sm font-medium 
                             transition-colors duration-300 flex items-center gap-1 mx-auto"
                >
                  {isExpanded ? (
                    <>
                      <span>Show Less</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </>
                  ) : (
                    <>
                      <span>Show More</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
          
          {/* Decorative Elements */}
          <div className={`absolute top-0 w-20 h-20 bg-gradient-to-bl from-cyan-400/10 to-transparent 
                          rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            isEven ? 'right-0' : 'left-0'
          }`} />
        </div>
      </div>
    </div>
  );
};

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  const { ref: timelineRef, animationClasses: timelineClasses, style: timelineStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 200
  });

  return (
    <div 
      ref={timelineRef}
      style={timelineStyle}
      className={`relative ${timelineClasses}`}
    >
      {/* The vertical line with gradient */}
      <div className="absolute left-4 md:left-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 via-slate-600 to-slate-700 
                      rounded-full shadow-lg" 
           style={{ marginLeft: '-2px' }}
           aria-hidden="true"
      >
        {/* Animated flowing effect */}
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-cyan-400/50 to-transparent 
                        rounded-full animate-pulse" />
      </div>
      
      {/* Timeline Entries */}
      <div className="relative z-10">
        {items.map((item, index) => (
          <TimelineEntry key={`${item.title}-${index}`} item={item} index={index} />
        ))}
      </div>
      
      {/* End Cap */}
      <div className="absolute left-4 md:left-1/2 bottom-0 w-4 h-4 rounded-full bg-slate-700 
                      border-2 border-slate-600 -ml-2 shadow-lg" 
           aria-hidden="true"
      />
    </div>
  );
};

export default Timeline;
