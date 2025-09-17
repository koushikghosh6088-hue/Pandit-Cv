import React, { useState } from 'react';
import Section from './Section';
import { projects } from '../constants/portfolioData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import type { Project } from '../types';

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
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
      className={`group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-xl p-6 
                  transition-all duration-500 ease-out transform hover:-translate-y-3 
                  hover:shadow-2xl hover:shadow-cyan-400/20 border border-slate-700 
                  hover:border-cyan-400/50 overflow-hidden ${animationClasses}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-purple-400/5 to-cyan-400/5 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 
                         transition-colors duration-300 pr-4 leading-tight">
            {project.title}
          </h3>
          {project.date && (
            <span className="text-xs font-medium text-slate-400 bg-slate-700/50 
                             px-3 py-1.5 rounded-full border border-slate-600 
                             group-hover:border-cyan-400/50 transition-colors duration-300 flex-shrink-0">
              {project.date}
            </span>
          )}
        </div>
        
        {/* Description */}
        <p className="text-slate-300 mb-6 leading-relaxed text-sm group-hover:text-slate-200 
                      transition-colors duration-300">
          {project.description}
        </p>
        
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech, i) => (
            <span 
              key={i}
              className="relative bg-slate-700/80 text-cyan-400 text-xs font-semibold 
                         px-3 py-1.5 rounded-full border border-slate-600 
                         hover:bg-cyan-400/10 hover:border-cyan-400/50 
                         transition-all duration-300 cursor-default
                         transform hover:scale-105"
              style={{
                animationDelay: `${1000 + (i * 100)}ms`
              }}
            >
              {tech}
              <div className="absolute inset-0 rounded-full bg-cyan-400/20 opacity-0 
                              group-hover:opacity-100 transition-opacity duration-300" />
            </span>
          ))}
        </div>
        
        {/* Hover Action Buttons */}
        <div className={`mt-6 flex gap-3 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
          <button className="flex-1 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 
                             py-2 px-4 rounded-lg font-medium text-sm 
                             hover:bg-cyan-400/20 hover:border-cyan-400/50 
                             transition-all duration-300 focus-visible">
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Details
            </span>
          </button>
          
          <button className="bg-slate-700/50 border border-slate-600 text-slate-300 
                             py-2 px-4 rounded-lg font-medium text-sm 
                             hover:bg-slate-600/50 hover:border-slate-500 hover:text-white 
                             transition-all duration-300 focus-visible">
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Code
            </span>
          </button>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-cyan-400/10 to-transparent 
                      rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-purple-400/10 to-transparent 
                      rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [filteredProjects, setFilteredProjects] = useState(projects);
  
  const { ref: filterRef, animationClasses: filterClasses, style: filterStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 200
  });

  // Get unique categories from projects
  const categories = ['all', ...Array.from(new Set(
    projects.flatMap(project => 
      project.techStack.map(tech => {
        if (['Python', 'C++', 'SQL'].includes(tech)) return 'Programming';
        if (['Selenium', 'PyTest', 'Cucumber'].includes(tech)) return 'Testing';
        if (['Power BI', 'SSMS', 'Snowflake', 'Oracle'].includes(tech)) return 'Data';
        return 'Other';
      })
    )
  ))];

  const handleFilter = (category: string) => {
    setFilter(category);
    if (category === 'all') {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter(project => {
        return project.techStack.some(tech => {
          if (category === 'Programming') return ['Python', 'C++', 'SQL'].includes(tech);
          if (category === 'Testing') return ['Selenium', 'PyTest', 'Cucumber'].includes(tech);
          if (category === 'Data') return ['Power BI', 'SSMS', 'Snowflake', 'Oracle'].includes(tech);
          return true;
        });
      });
      setFilteredProjects(filtered);
    }
  };

  return (
    <Section id="projects" title="Featured Projects" className="bg-slate-900/50">
      {/* Filter Buttons */}
      <div 
        ref={filterRef}
        style={filterStyle}
        className={`flex flex-wrap justify-center gap-3 mb-12 ${filterClasses}`}
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleFilter(category)}
            className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 
                        transform hover:scale-105 focus-visible ${
              filter === category
                ? 'bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/30'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-cyan-400 hover:border-cyan-400/50'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Projects Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={`${project.title}-${index}`} project={project} index={index} />
        ))}
      </div>
      
      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center">
            <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <p className="text-slate-400 text-lg">No projects found for this category.</p>
          <button 
            onClick={() => handleFilter('all')}
            className="mt-4 text-cyan-400 hover:text-cyan-300 transition-colors duration-300 font-medium"
          >
            View all projects
          </button>
        </div>
      )}
      
      {/* Call to Action */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-slate-800/50 to-slate-900/50 
                        border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
          <div className="w-12 h-12 rounded-full bg-cyan-400/10 flex items-center justify-center">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="text-left">
            <h3 className="text-white font-semibold mb-1">Interested in collaborating?</h3>
            <p className="text-slate-400 text-sm">Let's discuss your next project and bring your ideas to life.</p>
          </div>
          <a 
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary px-6 py-3 text-sm"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Projects;
