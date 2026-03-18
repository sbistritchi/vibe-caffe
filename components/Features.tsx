/**
 * ATMOSPHERE SECTION - Pet Friendly + Work-Friendly + Image Grid
 * Design bazat pe Stitch: Café Modern Landing Page
 */

'use client';

import { useScrollAnimation } from '@/lib/hooks/useScrollAnimation';

export default function Features() {
  const { elementRef, isVisible } = useScrollAnimation(0.15);

  return (
    <section
      id="atmosphere"
      className="py-20 px-6 overflow-hidden"
      ref={elementRef}
      style={{ background: '#f5f0e6' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title - Dancing Script */}
        <h2
          className={`text-5xl md:text-6xl text-[#5c3a21] text-center mb-16 italic transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontFamily: 'var(--font-dancing-script), cursive' }}
        >
          Atmosferă
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Feature Cards */}
          <div className="space-y-6">
            {/* Pet Friendly Card */}
            <div
              className={`bg-[#faf8f3] rounded-2xl p-8 shadow-lg transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-[#8b4513]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V3a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m-2.154 0a48.527 48.527 0 0 0 .336 4.568.757.757 0 0 1-.755.849H2.25A.75.75 0 0 1 1.5 21V17.25a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v.075" />
                  </svg>
                </div>
                <h3
                  className="text-2xl text-[#2d1810] font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  Prietenos cu Animalele
                </h3>
                <p className="text-[#5c4033] text-sm leading-relaxed">
                  Într-o cafenea caldă și primitoare, vino cu prietenul tău blănos.
                  Primim toate animaluțele cu brațele deschise și avem recompense speciale
                  și boluri cu apă pentru companionii tăi cu patru lăbuțe.
                </p>
              </div>
            </div>

            {/* Work-Friendly Card */}
            <div
              className={`bg-[#faf8f3] rounded-2xl overflow-hidden shadow-lg transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <div className="h-48 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&h=300&fit=crop"
                  alt="Work Friendly"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3
                  className="text-2xl text-[#2d1810] font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  Spațiu de Lucru
                </h3>
                <p className="text-[#5c4033] text-sm leading-relaxed">
                  Ai nevoie de un spațiu productiv? Cafeneaua noastră oferă WiFi gratuit,
                  prize la fiecare masă și locuri confortabile perfecte pentru lucrul remote.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Image Grid */}
          <div
            className={`grid grid-cols-2 gap-4 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="rounded-2xl overflow-hidden h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop"
                alt="Cafe Interior 1"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=300&fit=crop"
                alt="Cafe Interior 2"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=400&h=300&fit=crop"
                alt="Cafe Interior 3"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop"
                alt="Cafe Interior 4"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
