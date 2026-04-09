import React, { useState } from 'react';
import logoPhoto from '../../photos/web/logo.jpg';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 border-b border-white/8 bg-black/30 backdrop-blur-2xl">
      <div className="container-custom flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <img
            src={logoPhoto}
            alt="Chicken Bread Balls logo"
            loading="eager"
            decoding="async"
            className="w-11 h-11 rounded-full object-cover border border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
          />
          <div className="hidden sm:block leading-none">
            <span className="block font-outfit font-bold text-[0.95rem] tracking-[0.28em] uppercase text-white">Chicken Bread Balls</span>
            <span className="block mt-1 text-[0.62rem] uppercase tracking-[0.35em] text-gray-400">Crunchy and Tasty</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-inter text-[0.72rem] uppercase tracking-[0.22em] text-gray-300">
          <a href="#hero" className="transition-smooth hover:text-white">Home</a>
          <a href="#features" className="transition-smooth hover:text-white">Features</a>
          <a href="#menu" className="transition-smooth hover:text-white">Menu</a>
          <a href="#locations" className="transition-smooth hover:text-white">Locations</a>
          <a href="#loyalty" className="transition-smooth hover:text-white">Rewards</a>
        </div>

        {/* CTA Button */}
        <a href="#order" className="hidden sm:inline-block px-6 py-2.5 rounded-full border border-white/10 bg-white/90 text-black font-outfit font-semibold text-sm transition-smooth hover:bg-white">
          Order Now
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg border border-white/10 bg-white/5"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="md:hidden border-t border-white/8 mt-3 pt-4 space-y-2 container-custom pb-4 bg-black/25 backdrop-blur-2xl">
          <a href="#hero" className="block py-3 text-sm uppercase tracking-[0.18em] text-gray-300 transition-smooth hover:text-white">Home</a>
          <a href="#features" className="block py-3 text-sm uppercase tracking-[0.18em] text-gray-300 transition-smooth hover:text-white">Features</a>
          <a href="#menu" className="block py-3 text-sm uppercase tracking-[0.18em] text-gray-300 transition-smooth hover:text-white">Menu</a>
          <a href="#locations" className="block py-3 text-sm uppercase tracking-[0.18em] text-gray-300 transition-smooth hover:text-white">Locations</a>
          <a href="#loyalty" className="block py-3 text-sm uppercase tracking-[0.18em] text-gray-300 transition-smooth hover:text-white">Rewards</a>
          <a href="#order" className="w-full mt-3 px-4 py-3 rounded-full border border-white/10 bg-white/90 text-black font-outfit font-semibold text-sm inline-block text-center">
            Order Now
          </a>
        </div>
      )}
    </nav>
  );
}
