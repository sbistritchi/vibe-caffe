/**
 * HERO SECTION - Vibe Caffe Landing
 * Design bazat pe Stitch: dark coffee beans background, Dancing Script title
 */

'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(26, 15, 10, 0.9), rgba(26, 15, 10, 0.7)), url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop')`,
      }}
    >
      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Text Content */}
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h1
              className="text-6xl md:text-7xl lg:text-8xl text-white italic leading-tight"
              style={{
                fontFamily: 'var(--font-dancing-script), cursive',
                animation: isVisible ? 'fadeInUp 1s ease-out 0.1s both' : 'none',
              }}
            >
              Vibe Caffe
            </h1>

            <p
              className="text-xl md:text-2xl text-[#d97706] font-medium"
              style={{
                fontFamily: 'var(--font-playfair), serif',
                animation: isVisible ? 'fadeInUp 1s ease-out 0.2s both' : 'none',
              }}
            >
              Simte Ritmul în Fiecare Ceașcă
            </p>

            <p
              className="text-white/70 text-sm md:text-base max-w-md leading-relaxed"
              style={{
                animation: isVisible ? 'fadeInUp 1s ease-out 0.3s both' : 'none',
              }}
            >
              La Vibe Caffe, fiecare ceașcă este o îmbinare de pasiune și precizie.
              Creată pentru plăcere pură, preparată cu dragoste și grijă. Rețetele
              noastre artizanale îți trezesc simțurile și îți luminează fiecare zi,
              ceașcă cu ceașcă.
            </p>

            <div
              style={{
                animation: isVisible ? 'fadeInUp 1s ease-out 0.4s both' : 'none',
              }}
            >
              <button
                onClick={() => scrollToSection('menu')}
                className="inline-block border-2 border-white text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wider hover:bg-white hover:text-[#1a0f0a] transition-all duration-300"
              >
                EXPLOREAZĂ
              </button>
            </div>
          </div>

          {/* Right: Coffee Cup Image */}
          <div
            className={`relative flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=800&fit=crop"
                alt="Coffee Cup"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
