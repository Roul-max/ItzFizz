import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-10 border-t border-white/5 bg-[#0a0a0a] text-center flex flex-col items-center justify-center gap-4">
      <div className="text-xl font-bold tracking-widest text-white/30 hover:text-white/60 transition-colors cursor-default">
        ITZFIZZ
      </div>
      <p className="text-gray-500 text-sm">
        &copy; {currentYear} All rights reserved. Crafted with precision.
      </p>
    </footer>
  );
}
