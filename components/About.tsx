import React from 'react';
import Section from './Section';
import { personalInfo } from '../constants/portfolioData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const { ref: textRef, animationClasses: textClasses, style: textStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 200
  });
  
  const { ref: statsRef, animationClasses: statsClasses, style: statsStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 400
  });
  
  const { ref: buttonRef, animationClasses: buttonClasses, style: buttonStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 600
  });

  const stats = [
    { number: '3+', label: 'Years Experience', icon: '💼' },
    { number: '230+', label: 'Test Cases Created', icon: '🧪' },
    { number: '105+', label: 'Defects Logged', icon: '🐛' },
    { number: '90%+', label: 'Data Accuracy', icon: '📊' }
  ];

  return (
    <Section id="about" title="About Me">
      <div className="max-w-5xl mx-auto">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div 
            ref={textRef}
            style={textStyle}
            className={`space-y-6 ${textClasses}`}
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full" />
              <p className="text-lg text-slate-300 leading-relaxed pl-8">
                {personalInfo.about}
              </p>
            </div>
            
            {/* Key Highlights */}
            <div className="pl-8 space-y-3">
              <h3 className="text-xl font-semibold text-white mb-4">Key Expertise</h3>
              <div className="grid gap-3">
                {[
                  'Data Testing & ETL Validation',
                  'Power BI & Snowflake Testing',
                  'Automation with Selenium & Python',
                  'Salesforce CRM Quality Assurance'
                ].map((expertise, index) => (
                  <div 
                    key={expertise}
                    className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors duration-300"
                    style={{ animationDelay: `${800 + (index * 150)}ms` }}
                  >
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    <span>{expertise}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div 
            ref={statsRef}
            style={statsStyle}
            className={`${statsClasses}`}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="group bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl 
                             border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 
                             hover-lift text-center"
                  style={{ animationDelay: `${600 + (index * 150)}ms` }}
                >
                  <div className="text-2xl mb-2 group-hover:animate-bounce">{stat.icon}</div>
                  <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-1 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div 
          ref={buttonRef}
          style={buttonStyle}
          className={`flex flex-col sm:flex-row gap-4 justify-center mt-12 ${buttonClasses}`}
        >
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hover-glow focus-visible group"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </span>
          </a>
          
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary hover-glow focus-visible group"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              View Experience
            </span>
          </a>
        </div>
      </div>
    </Section>
  );
};

export default About;
