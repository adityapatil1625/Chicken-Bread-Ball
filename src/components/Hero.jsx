import React from 'react';
import heroImage from '../../photos/web/hero.jpg';

export default function Hero() {
  return (
    <section id="hero" className="hero-gradient min-h-[100svh] flex items-center justify-center pt-20 pb-8 sm:pt-24 sm:pb-10 section-spacing">
      <div className="container-custom w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 animate-fadeIn lg:pr-6">
            <div className="space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-3 luxury-pill px-4 py-2 text-[0.65rem] sm:text-xs text-amber-100">
                <span className="w-6 h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent" />
                Crunchy and Tasty
              </div>
              <div className="space-y-2 max-w-2xl">
                <h1 className="font-outfit font-bold text-3xl sm:text-5xl lg:text-7xl leading-[0.95] tracking-[-0.04em] text-white">
                  Chicken Bread Balls,
                  <br />
                  <span className="text-gradient">elevated for the evening crowd.</span>
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-lg max-w-xl leading-relaxed text-gray-300">
              Golden-fried bread shells filled with spiced chicken, layered for a richer bite, and finished with a quietly luxurious campus-snacking feel.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 sm:pt-3 max-w-2xl">
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-gray-200">
                <div className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-amber-100">✓</div>
                <span>Crisp shell</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-gray-200">
                <div className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-amber-100">✓</div>
                <span>Masala filling</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-gray-200">
                <div className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-amber-100">✓</div>
                <span>Signature dips</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4">
              <a href="#locations" className="inline-block px-8 py-3 rounded-full bg-[#efe4d6] text-black font-outfit font-semibold transition-smooth hover:bg-white active:scale-95 shadow-[0_16px_40px_rgba(0,0,0,0.22)] text-center">
                Find Us Near Campus
              </a>
              <a href="#menu" className="inline-block px-8 py-3 rounded-full border border-white/12 bg-white/5 text-gray-100 font-outfit font-semibold transition-smooth hover:bg-white/10 text-center">
                View Menu
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[22rem] sm:h-[30rem] lg:h-[44rem] flex items-center justify-center">
            <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-white/8 via-transparent to-amber-200/10 blur-3xl" />
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 bg-[#0b0b0b] shadow-[0_32px_100px_rgba(0,0,0,0.45)] p-4 sm:p-5">
              <div className="absolute inset-4 rounded-[1.5rem] border border-white/8" />
              <img
                src={heroImage}
                alt="Chicken Bread Balls"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-contain object-center rounded-[1.35rem] animate-gentle-float"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-5 left-5 glass-dark px-4 py-3 rounded-2xl text-xs sm:text-sm font-outfit font-semibold tracking-[0.18em] uppercase text-amber-100">
                Crunchy and Tasty
              </div>
              <div className="absolute top-5 right-5 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-xl">
                <p className="text-[0.65rem] uppercase tracking-[0.32em] text-gray-300">Signature Snack</p>
                <p className="mt-1 text-sm text-white">Chicken Bread Balls</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-10 sm:mt-14">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-amber-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
