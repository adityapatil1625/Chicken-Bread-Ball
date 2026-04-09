import React from 'react';
import logoPhoto from '../../photos/crispy-sphere.png';
import footerPhotoA from '../../photos/Gemini_Generated_Image_634utx634utx634u.png';
import footerPhotoB from '../../photos/Gemini_Generated_Image_8nufnb8nufnb8nuf.png';
import footerPhotoC from '../../photos/Gemini_Generated_Image_925dyb925dyb925d.png';

export default function Footer() {
  return (
    <footer className="bg-darker border-t border-white/8 py-6 sm:py-8">
      <div className="container-custom space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logoPhoto}
                alt="Chicken Bread Balls"
                loading="lazy"
                decoding="async"
                className="w-10 h-10 rounded-full object-cover border border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
              />
              <div className="leading-none">
                <span className="block font-outfit font-bold text-sm tracking-[0.24em] uppercase text-white">Chicken Bread Balls</span>
                <span className="block mt-1 text-[0.62rem] uppercase tracking-[0.34em] text-gray-400">Crunchy and Tasty</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Crunchy and Tasty for the college and evening snacking community.
            </p>
            <div className="grid grid-cols-3 gap-2 max-w-[220px]">
              {[footerPhotoA, footerPhotoB, footerPhotoC].map((photo, idx) => (
                <div key={idx} className="h-14 rounded-xl overflow-hidden border border-white/8">
                  <img src={photo} alt="Chicken Bread Balls food" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-outfit font-semibold tracking-[0.2em] uppercase text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-smooth">Home</a></li>
              <li><a href="#features" className="hover:text-white transition-smooth">Features</a></li>
              <li><a href="#menu" className="hover:text-white transition-smooth">Menu</a></li>
              <li><a href="#locations" className="hover:text-white transition-smooth">Locations</a></li>
              <li><a href="#loyalty" className="hover:text-white transition-smooth">Rewards</a></li>
              <li><a href="#faq" className="hover:text-white transition-smooth">FAQ</a></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h4 className="font-outfit font-semibold tracking-[0.2em] uppercase text-sm">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span>📱</span>
                <div>
                  <p className="text-gray-300">Main: +91 98765 43210</p>
                  <p>Orders: +91 98765 43211</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span>📧</span>
                <a href="mailto:prajeetc1111@gmail.com" className="hover:text-white transition-smooth">prajeetc1111@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
                <span>💬</span>
                <p>WhatsApp: Text us anytime</p>
              </li>
            </ul>
          </div>

          {/* Hours & Info */}
          <div className="space-y-4">
            <h4 className="font-outfit font-semibold tracking-[0.2em] uppercase text-sm">Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📅 Monday - Friday</li>
              <li>11:00 AM - 11:00 PM</li>
              <li className="mt-3">📅 Saturday - Sunday</li>
              <li>10:00 AM - 12:00 AM</li>
              <li className="text-xs mt-3 text-gray-500">Closed University Holidays</li>
            </ul>
          </div>

          {/* Social & Business */}
          <div className="space-y-4">
            <h4 className="font-outfit font-semibold tracking-[0.2em] uppercase text-sm">Connect</h4>
            <div className="space-y-3">
              <div className="flex gap-3">
                <a href="https://instagram.com/chickenbballs" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-smooth" title="Instagram">
                  📷
                </a>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-smooth" title="WhatsApp">
                  💬
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-smooth" title="Twitter">
                  𝕏
                </a>
              </div>
              <div className="text-xs text-gray-500 space-y-1 mt-4">
                <p className="font-semibold text-gray-400">Business Inquiries</p>
                <a href="mailto:business@chickenbreadball.in" className="hover:text-white transition-smooth">business@chickenbreadball.in</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 pt-8 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2026 Chicken Bread Balls. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-smooth">Privacy</a>
              <a href="#" className="hover:text-white transition-smooth">Terms</a>
              <a href="#" className="hover:text-white transition-smooth">Contact</a>
            </div>
          </div>
          <p className="text-center text-[0.7rem] uppercase tracking-[0.28em] text-gray-500">
            Crafted for campus evenings
          </p>
        </div>
      </div>
    </footer>
  );
}
