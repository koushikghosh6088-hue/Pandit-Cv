import React, { useState } from 'react';
import Section from './Section';
import { skills } from '../constants/portfolioData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categoryIcons: { [key: string]: React.ReactElement } = {
  Languages: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
  Automation: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 16v-2m8-8h2M4 12H2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M5.636 18.364l-1.414 1.414M12 16a4 4 0 100-8 4 4 0 000 8z" /></svg>,
  "BI & Data": <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  Platforms: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>,
  Tools: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
};

const SkillCard: React.FC<{ category: string; skillList: string[]; index: number }> = ({ category, skillList, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { ref, animationClasses, style } = useScrollAnimation<HTMLDivElement>({
    delay: index * 200,
    animationType: 'fadeInUp',
    duration: 600
  });

  return (
    <div 
      ref={ref} 
      style={style} 
      className={`group relative bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl 
                  shadow-xl border border-slate-700 hover:border-cyan-400/50 
                  transition-all duration-500 ease-out transform hover:-translate-y-3 
                  hover:shadow-2xl hover:shadow-cyan-400/20 text-center overflow-hidden ${animationClasses}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-purple-400/5 to-cyan-400/5 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Icon Container */}
      <div className="relative z-10 mb-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-slate-700/50 flex items-center justify-center 
                        group-hover:bg-cyan-400/10 transition-all duration-300 group-hover:scale-110">
          <div className="transition-transform duration-300 group-hover:rotate-12">
            {categoryIcons[category] || categoryIcons['Tools']}
          </div>
        </div>
      </div>
      
      {/* Title */}
      <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
        {category}
      </h3>
      
      {/* Skills List */}
      <div className="space-y-2">
        {skillList.map((skill, skillIndex) => (
          <span 
            key={skill}
            className={`inline-block bg-slate-700/50 text-slate-300 text-sm font-medium 
                       px-3 py-1.5 rounded-full border border-slate-600 
                       hover:bg-cyan-400/10 hover:border-cyan-400/50 hover:text-cyan-400 
                       transition-all duration-300 cursor-default mx-1 mb-2
                       transform hover:scale-105 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-80'
            }`}
            style={{
              animationDelay: `${600 + (skillIndex * 100)}ms`,
              transitionDelay: isHovered ? `${skillIndex * 50}ms` : '0ms'
            }}
          >
            {skill}
          </span>
        ))}
      </div>
      
      {/* Skill Count Badge */}
      <div className="absolute top-4 right-4 w-8 h-8 bg-cyan-400/20 rounded-full 
                      flex items-center justify-center text-cyan-400 text-sm font-bold 
                      group-hover:bg-cyan-400/30 transition-all duration-300">
        {skillList.length}
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent 
                      via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 
                      transition-opacity duration-500" />
    </div>
  );
};

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const { ref: headerRef, animationClasses: headerClasses, style: headerStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 200
  });

  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  const totalSkills = Object.values(skillsByCategory).flat().length;
  const categories = Object.keys(skillsByCategory);

  return (
    <Section id="skills" title="Technical Skills" className="bg-slate-900/30">
      {/* Stats Header */}
      <div 
        ref={headerRef}
        style={headerStyle}
        className={`text-center mb-12 ${headerClasses}`}
      >
        <div className="inline-flex items-center gap-8 p-6 rounded-xl bg-gradient-to-r 
                        from-slate-800/50 to-slate-900/50 border border-slate-700">
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">{totalSkills}</div>
            <div className="text-sm text-slate-400">Total Skills</div>
          </div>
          <div className="w-px h-12 bg-slate-700" />
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">{categories.length}</div>
            <div className="text-sm text-slate-400">Categories</div>
          </div>
          <div className="w-px h-12 bg-slate-700" />
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">3+</div>
            <div className="text-sm text-slate-400">Years Exp</div>
          </div>
        </div>
      </div>
      
      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(skillsByCategory).map(([category, skillList], index) => (
          <SkillCard 
            key={category} 
            category={category} 
            skillList={skillList} 
            index={index} 
          />
        ))}
      </div>
      
      {/* Interactive Skill Explorer */}
      <div className="mt-16 text-center">
        <div className="inline-flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 
                       transform hover:scale-105 focus-visible ${
              selectedCategory === null
                ? 'bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/30'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-cyan-400 hover:border-cyan-400/50'
            }`}
          >
            All Skills ({totalSkills})
          </button>
          
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 
                         transform hover:scale-105 focus-visible ${
                selectedCategory === category
                  ? 'bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/30'
                  : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-cyan-400 hover:border-cyan-400/50'
              }`}
            >
              {category} ({skillsByCategory[category].length})
            </button>
          ))}
        </div>
        
        {/* Selected Category Skills */}
        {selectedCategory && (
          <div className="mt-8 p-6 rounded-xl bg-slate-800/50 border border-slate-700 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">
              {selectedCategory} Skills
            </h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {skillsByCategory[selectedCategory].map((skill, index) => (
                <span 
                  key={skill}
                  className="bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-sm 
                             hover:bg-cyan-400/10 hover:text-cyan-400 transition-all duration-300 
                             cursor-default transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
};

export default Skills;
