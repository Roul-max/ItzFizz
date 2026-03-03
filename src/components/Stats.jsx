import React from 'react';

const statsData = [
  { value: '98%', label: 'Client Satisfaction' },
  { value: '120+', label: 'Projects Delivered' },
  { value: '4x', label: 'Growth Rate' },
  { value: '24/7', label: 'Dedicated Support' },
];

export default function Stats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full max-w-5xl mx-auto px-4">
      {statsData.map((stat, index) => (
        <div 
          key={index} 
          className="flex flex-col items-center justify-center group cursor-default"
        >
          <span className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight transition-all duration-500 transform group-hover:scale-110 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#4facfe] group-hover:to-[#00f2fe] group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            {stat.value}
          </span>
          <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium opacity-80 group-hover:opacity-100 transition-opacity duration-300 text-center">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
