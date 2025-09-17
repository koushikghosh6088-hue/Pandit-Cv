import React, { useState, useEffect, useCallback } from 'react';
import { personalInfo } from '../constants/portfolioData';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    // Update scroll state
    setIsScrolled(scrollY > 50);
    
    // Update scroll progress
    const maxScroll = documentHeight - windowHeight;
    const progress = Math.min((scrollY / maxScroll) * 100, 100);
    setScrollProgress(progress);
    
    // Update active section
    const sections = navLinks.map(link => document.querySelector<HTMLElement>(link.href));
    let currentSection = '#home';
    
    sections.forEach((section, index) => {
      if (section && scrollY >= section.offsetTop - 150) {
        currentSection = navLinks[index].href;
      }
    });
    
    setActiveSection(currentSection);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div 
        className="scroll-indicator"
        style={{ width: `${scrollProgress}%` }}
      />
      
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'navbar-glass shadow-2xl shadow-cyan-400/10' 
          : 'bg-transparent'
      }`}>
        <nav className="container-responsive py-4 flex justify-between items-center">
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="text-2xl lg:text-3xl font-bold text-white hover:text-cyan-400 transition-all duration-300 transform hover:scale-105 focus-visible"
          >
            <span className="gradient-text">Portfolio</span>
            <span className="text-cyan-400 animate-pulse-custom">.</span>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative font-medium transition-all duration-300 transform hover:scale-110 focus-visible group ${
                  activeSection === link.href 
                    ? 'text-cyan-400' 
                    : 'text-slate-300 hover:text-cyan-400'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-400 transition-all duration-300 ${
                  activeSection === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            ))}
          </div>
          
          {/* Download CV Button - Desktop */}
          <div className="hidden lg:block">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm hover-glow focus-visible"
            >
              Download CV
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="lg:hidden text-white focus-visible p-2 rounded-lg transition-all duration-300 hover:bg-slate-800/50"
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
          >
            <div className="w-6 h-6 relative flex flex-col justify-center items-center">
              <span className={`bg-current h-0.5 w-6 rounded-sm transition-all duration-300 absolute ${
                isOpen ? 'rotate-45' : '-translate-y-1.5'
              }`} />
              <span className={`bg-current h-0.5 w-6 rounded-sm transition-all duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`} />
              <span className={`bg-current h-0.5 w-6 rounded-sm transition-all duration-300 absolute ${
                isOpen ? '-rotate-45' : 'translate-y-1.5'
              }`} />
            </div>
          </button>
        </nav>
        
        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
          isOpen 
            ? 'max-h-screen opacity-100 navbar-glass' 
            : 'max-h-0 opacity-0'
        }`}>
          <div className="container-responsive pb-6">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, index) => (
                <a 
                  key={link.href} 
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`text-lg font-medium transition-all duration-300 transform hover:translate-x-2 focus-visible ${
                    activeSection === link.href 
                      ? 'text-cyan-400 border-l-4 border-cyan-400 pl-4' 
                      : 'text-slate-300 hover:text-cyan-400 pl-4'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {link.label}
                </a>
              ))}
              
              {/* Mobile Download CV Button */}
              <div className="pt-4 border-t border-slate-700">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center focus-visible"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
