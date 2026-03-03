import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const NAV_LINKS = [
  { label: 'Home', target: '#home' },
  { label: 'Features', target: '#features' },
];

export default function Header() {
  const headerRef = useRef(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        onEnter: () => {
          if (headerRef.current) {
            headerRef.current.classList.add('bg-[#0f0f0f]/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-6', 'shadow-lg', 'shadow-black/50');
            headerRef.current.classList.remove('bg-transparent', 'border-transparent', 'py-4');
          }
        },
        onLeaveBack: () => {
          if (headerRef.current) {
            headerRef.current.classList.remove('bg-[#0f0f0f]/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-6', 'shadow-lg', 'shadow-black/50');
            headerRef.current.classList.add('bg-transparent', 'border-transparent', 'py-4');
          }
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollTo = (target) => {
    setIsMobileOpen(false);
    gsap.to(window, { duration: 1.2, scrollTo: target, ease: 'expo.out' });
  };

  return (
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent border-b border-transparent py-4 px-6 md:px-12 flex justify-between items-center"
    >
      <div 
        className="text-xl font-bold tracking-widest cursor-pointer text-white hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] transition-all duration-300" 
        onClick={() => scrollTo('#home')}
      >
        ITZFIZZ
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-8">
        {NAV_LINKS.map(({ label, target }) => (
          <button 
            key={target}
            onClick={() => scrollTo(target)} 
            className="text-sm uppercase tracking-wider text-gray-300 hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] transition-all duration-300"
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Mobile Nav Toggle */}
      <button 
        className="md:hidden text-white p-2 hover:text-cyan-400 transition-colors"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label="Toggle menu"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Nav Menu */}
      {isMobileOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0f0f0f]/95 backdrop-blur-xl border-b border-white/10 py-6 flex flex-col items-center gap-6 md:hidden shadow-2xl">
          {NAV_LINKS.map(({ label, target }) => (
            <button 
              key={target}
              onClick={() => scrollTo(target)} 
              className="text-sm uppercase tracking-wider text-gray-300 hover:text-white transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
