import React, { useState, useEffect } from 'react';
import DemoModal from './DemoModal';

const SustainabilityGaps: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white flex flex-col lg:flex-row items-center justify-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 bg-cyan-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 px-4 sm:px-6 lg:px-8 py-12">
        {/* Left: Title and Button */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:ml-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black leading-none tracking-tight mb-6 sm:mb-8">
            <span className="block text-white mb-2 sm:mb-3">SUSTAINABILITY</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-500 relative">
              GAPS
              <div className="mt-6 sm:mt-8 w-32 sm:w-48 lg:w-60 h-1 sm:h-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-sm mx-auto lg:mx-0"></div>
            </span>
          </h1>

          <button
            onClick={() => setIsDemoModalOpen(true)}
            className={`mt-8 px-6 sm:px-8 py-3 bg-blue-500 rounded-full flex items-center gap-2 text-base sm:text-lg font-semibold shadow-lg hover:bg-blue-600 transition-all duration-300 hover:scale-105 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '1.5s' }}
          >
            GET STARTED
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right: Sustainability Diagram */}
        <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
          {/* Central Circle with Leaf Icon */}
          <div
            className={`absolute z-10 transition-all duration-800 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-80'
            }`}
            style={{ transitionDelay: '1.5s' }}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-blue-200 ]">
              <svg className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
              </svg>
            </div>
          </div>

          {/* Circular Flow Path */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
            <defs>
              <linearGradient id="sustainabilityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
              
              <filter id="sustainabilityGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Main circular path */}
            <circle 
              cx="200" 
              cy="200" 
              r="120" 
              fill="none" 
              stroke="url(#sustainabilityGradient)" 
              strokeWidth="4"
              filter="url(#sustainabilityGlow)"
              className="sm:stroke-[6px]"
            />

            {/* Animated dashed overlay */}
            {isVisible && (
              <circle 
                cx="200" 
                cy="200" 
                r="120" 
                fill="none" 
                stroke="#22c55e" 
                strokeWidth="3"
                strokeDasharray="15 25"
                opacity="0.6"
                className="animate-spin sm:stroke-[4px]"
                style={{ 
                  animation: 'spin 8s linear infinite',
                  transformOrigin: '200px 200px'
                }}
              />
            )}

            {/* Flowing particles */}
            {isVisible && Array.from({ length: 6 }).map((_, i) => (
              <circle
                key={i}
                r="3"
                fill="#22d3ee"
                className="animate-pulse sm:r-[4]"
                style={{
                  animation: `flowParticle${i + 1} 4s ease-in-out infinite`,
                  animationDelay: `${i * 0.7}s`
                }}
              >
                <animateMotion
                  dur="4s"
                  repeatCount="indefinite"
                  begin={`${i * 0.7}s`}
                >
                  <mpath href="#circularPath" />
                </animateMotion>
              </circle>
            ))}

            {/* Hidden path for particle animation */}
            <path
              id="circularPath"
              d="M 320 200 A 120 120 0 1 1 80 200 A 120 120 0 1 1 320 200"
              fill="none"
              stroke="transparent"
            />
          </svg>

          {/* Leaf Elements with Labels */}
          <div
            className={`absolute top-[10%] right-[5%] sm:right-[10%] flex items-center gap-2 text-xs sm:text-sm md:text-base transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '2.5s' }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
              </svg>
            </div>
            <span className="max-w-[120px] sm:max-w-[150px] leading-tight">Circular economy & compliance alignment</span>
          </div>

          <div
            className={`absolute top-[45%] left-[5%] flex items-center gap-2 text-xs sm:text-sm md:text-base transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '2.8s' }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
              </svg>
            </div>
            <span className="max-w-[120px] sm:max-w-[150px] leading-tight">Green product pathways</span>
          </div>

          <div
            className={`absolute bottom-[15%] left-[5%] flex items-center gap-2 text-xs sm:text-sm md:text-base transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '3.1s' }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
              </svg>
            </div>
            <span className="max-w-[120px] sm:max-w-[150px] leading-tight">Sustainable innovation cycles</span>
          </div>

          <div
            className={`absolute bottom-[15%] right-[5%] flex items-center gap-2 text-xs sm:text-sm md:text-base transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '3.4s' }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
              </svg>
            </div>
            <span className="max-w-[120px] sm:max-w-[150px] leading-tight">ESG reporting & metrics</span>
          </div>
        </div>
      </div>

      {/* Demo Modal */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)} 
      />

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes flowParticle1 {
          0% { transform: rotate(0deg) translateX(120px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
        }
        
        @keyframes flowParticle2 {
          0% { transform: rotate(60deg) translateX(120px) rotate(-60deg); }
          100% { transform: rotate(420deg) translateX(120px) rotate(-420deg); }
        }
        
        @keyframes flowParticle3 {
          0% { transform: rotate(120deg) translateX(120px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(120px) rotate(-480deg); }
        }
        
        @keyframes flowParticle4 {
          0% { transform: rotate(180deg) translateX(120px) rotate(-180deg); }
          100% { transform: rotate(540deg) translateX(120px) rotate(-540deg); }
        }
        
        @keyframes flowParticle5 {
          0% { transform: rotate(240deg) translateX(120px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(120px) rotate(-600deg); }
        }
        
        @keyframes flowParticle6 {
          0% { transform: rotate(300deg) translateX(120px) rotate(-300deg); }
          100% { transform: rotate(660deg) translateX(120px) rotate(-660deg); }
        }
      `}</style>
    </section>
  );
};

export default SustainabilityGaps;