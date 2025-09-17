import React, { useState, useEffect } from 'react';
import { personalInfo } from '../constants/portfolioData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const SocialIcon = ({ 
  href, 
  children, 
  label,
  index 
}: { 
  href: string; 
  children: React.ReactNode;
  label: string;
  index: number;
}) => {
  const { ref, animationClasses, style } = useScrollAnimation<HTMLAnchorElement>({
    delay: 800 + (index * 200),
    animationType: 'fadeInUp',
    duration: 600
  });

  return (
    <a
      ref={ref}
      style={style}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`w-12 h-12 rounded-full border-2 border-cyan-400 text-cyan-400 flex items-center justify-center
                 transition-all duration-300 hover:bg-cyan-400 hover:text-slate-900 hover:shadow-[0_0_25px_rgba(6,182,212,0.8)]
                 transform hover:scale-110 hover:-translate-y-1 focus-visible group ${animationClasses}`}
    >
      <span className="transition-transform duration-300 group-hover:scale-110">
        {children}
      </span>
    </a>
  );
};

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isVisible) return;
    
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, isVisible]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="animate-pulse text-cyan-400">|</span>
    </span>
  );
};

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const roleParts = personalInfo.role.split('|');
  const mainRole = roleParts[0]?.trim() || "QA Professional";

  // Animation hooks for different elements
  const { ref: greetingRef, animationClasses: greetingClasses, style: greetingStyle } = useScrollAnimation<HTMLHeadingElement>({
    animationType: 'fadeInLeft',
    delay: 200
  });
  
  const { ref: nameRef, animationClasses: nameClasses, style: nameStyle } = useScrollAnimation<HTMLHeadingElement>({
    animationType: 'fadeInUp',
    delay: 400
  });
  
  const { ref: roleRef, animationClasses: roleClasses, style: roleStyle } = useScrollAnimation<HTMLHeadingElement>({
    animationType: 'fadeInUp',
    delay: 600
  });
  
  const { ref: taglineRef, animationClasses: taglineClasses, style: taglineStyle } = useScrollAnimation<HTMLParagraphElement>({
    animationType: 'fadeInUp',
    delay: 800
  });
  
  const { ref: buttonRef, animationClasses: buttonClasses, style: buttonStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInUp',
    delay: 1200
  });
  
  const { ref: imageRef, animationClasses: imageClasses, style: imageStyle } = useScrollAnimation<HTMLDivElement>({
    animationType: 'fadeInRight',
    delay: 600
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const socialLinks = [
    {
      href: personalInfo.linkedin,
      label: 'LinkedIn Profile',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      href: personalInfo.github,
      label: 'GitHub Profile',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    }
  ];

  const downloadLink = "https://drive.google.com/file/d/1SXkehGSbpC6kXnl1j5VMR-kAPg_BYgFY/view?usp=sharing";

  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-16 px-4 lg:py-24 lg:px-8 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" 
               style={{
                 backgroundImage: `radial-gradient(circle at 2px 2px, rgba(6, 182, 212, 0.3) 1px, transparent 0)`,
                 backgroundSize: '50px 50px'
               }} />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-float opacity-60" />
        <div className="absolute top-40 right-32 w-3 h-3 bg-purple-400 rounded-full animate-float opacity-40" 
             style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-yellow-400 rounded-full animate-float opacity-50" 
             style={{ animationDelay: '3s' }} />
        
        {/* Large Background Circles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 
                        rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-500/10 
                        rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        <div 
          className="absolute w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-float"
          style={{
            left: `${mousePosition.x * 0.02}%`,
            top: `${mousePosition.y * 0.02}%`,
            transform: 'translate(-50%, -50%)'
          }}
        />
        <div 
          className="absolute w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-float"
          style={{
            right: `${mousePosition.x * 0.01}%`,
            bottom: `${mousePosition.y * 0.01}%`,
            animationDelay: '2s'
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="space-y-4 lg:space-y-6">
              <h3 
                ref={greetingRef}
                style={greetingStyle}
                className={`text-lg md:text-xl text-slate-300 font-medium flex items-center justify-center lg:justify-start gap-3 ${greetingClasses}`}
              >
                <div className="w-12 h-px bg-gradient-to-r from-cyan-400 to-transparent" />
                <span>Hello, I'm</span>
              </h3>
              
              <h1 
                ref={nameRef}
                style={nameStyle}
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight ${nameClasses}`}
              >
                <span className="block">{personalInfo.name.split(' ')[0]}</span>
                <span className="block gradient-text">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
              </h1>
              
              <h2 
                ref={roleRef}
                style={roleStyle}
                className={`text-xl md:text-2xl lg:text-3xl font-bold text-white ${roleClasses}`}
              >
                And I'm a{' '}
                <span className="text-cyan-400">
                  <TypewriterText text={mainRole} delay={1000} />
                </span>
              </h2>
            </div>
            
            {/* Enhanced Description with Stats */}
            <div 
              ref={taglineRef}
              style={taglineStyle}
              className={`space-y-4 lg:space-y-6 ${taglineClasses}`}
            >
              <p className="text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {personalInfo.tagline}
              </p>
              
              {/* Key Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-6 pt-2 lg:pt-4">
                <div className="flex items-center gap-2 text-cyan-400">
                  <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <span className="font-semibold">3+ Years</span>
                </div>
                
                <div className="flex items-center gap-2 text-green-400">
                  <div className="w-8 h-8 rounded-full bg-green-400/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="font-semibold">230+ Tests</span>
                </div>
                
                <div className="flex items-center gap-2 text-purple-400">
                  <div className="w-8 h-8 rounded-full bg-purple-400/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="font-semibold">90% Accuracy</span>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-2">
              <span className="text-slate-400 text-sm font-medium">Connect:</span>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <SocialIcon 
                    key={social.href}
                    href={social.href}
                    label={social.label}
                    index={index}
                  >
                    {social.icon}
                  </SocialIcon>
                ))}
              </div>
            </div>
            
            {/* Enhanced CTA Buttons */}
            <div 
              ref={buttonRef}
              style={buttonStyle}
              className={`flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4 ${buttonClasses}`}
            >
              <a
                href={downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold 
                           py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 
                           hover:shadow-xl hover:shadow-cyan-400/25 focus-visible"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download CV
                  <div className="w-2 h-2 bg-white/30 rounded-full animate-ping" />
                </span>
              </a>
              
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group border-2 border-cyan-400 text-cyan-400 font-bold py-4 px-8 rounded-xl 
                           transition-all duration-300 transform hover:scale-105 hover:bg-cyan-400 
                           hover:text-slate-900 focus-visible"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Let's Talk
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
          
          {/* Enhanced Image Section */}
          <div className="flex justify-center lg:justify-end relative mt-8 lg:mt-0">
            <div 
              ref={imageRef}
              style={imageStyle}
              className={`relative group ${imageClasses}`}
            >
              <div className="w-80 h-80 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px] relative">
                {/* Animated Border with Enhanced Glow */}
                <div className="absolute inset-0 hexagon-glow opacity-75 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 hexagon-clip bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 
                                  animate-spin" style={{ animation: 'spin 8s linear infinite' }} />
                </div>
                
                {/* Main Image Container */}
                <div className="relative w-full h-full hexagon-clip bg-gradient-to-br from-slate-800 to-slate-900 
                                p-2 hover-lift group-hover:scale-105 transition-all duration-700">
                  <div className="relative w-full h-full hexagon-clip overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800">
                    <img
                      src="profile-image.jpg"
                      alt={`${personalInfo.name} - ${mainRole}`}
                      className="w-full h-full object-cover object-center hexagon-clip transition-all duration-700 
                                 group-hover:scale-110 group-hover:brightness-110"
                      loading="eager"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face&auto=format&q=80";
                      }}
                    />
                    
                    {/* Professional Badge */}
                    <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-slate-900/90 to-slate-800/90 
                                    backdrop-blur-sm rounded-xl p-4 transform translate-y-full group-hover:translate-y-0 
                                    transition-transform duration-500 border border-cyan-400/30">
                      <div className="text-white text-lg font-bold">{personalInfo.name}</div>
                      <div className="text-cyan-400 text-sm font-medium">{mainRole}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs text-slate-300">Available for opportunities</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 
                                rounded-2xl animate-float opacity-90 flex items-center justify-center 
                                shadow-xl shadow-cyan-400/30 rotate-12" 
                     style={{ animationDelay: '0.5s' }}>
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 
                                rounded-xl animate-float opacity-90 flex items-center justify-center 
                                shadow-xl shadow-purple-400/30 -rotate-12" 
                     style={{ animationDelay: '1.5s' }}>
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-slate-400 text-sm font-medium animate-pulse">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center relative overflow-hidden">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-bounce" />
          <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-ping" />
        </div>
      </div>
    </section>
  );
};

export default Hero;