import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const featuresData = [
  {
    title: 'Precision Engineering',
    description: 'We build scalable architectures designed to withstand the test of time, ensuring your product remains robust and reliable.',
    icon: '01'
  },
  {
    title: 'Immersive Design',
    description: 'Our interfaces are crafted with meticulous attention to detail, blending aesthetics with intuitive user experiences.',
    icon: '02'
  },
  {
    title: 'Rapid Acceleration',
    description: 'Optimize your growth trajectory with high-performance solutions that deliver measurable results at lightning speed.',
    icon: '03'
  }
];

export default function Features() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 100, opacity: 0, rotationX: 15, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          scale: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="relative w-full min-h-screen py-32 px-4 flex flex-col items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-sm text-cyan-400 font-semibold tracking-[0.2em] uppercase mb-4">What We Do</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Elevating digital <br className="hidden md:block" /> experiences.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ perspective: '1000px' }}>
          {featuresData.map((feature, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              <div className="text-6xl font-black text-white/[0.05] mb-8 group-hover:text-white/[0.1] transition-colors duration-500">
                {feature.icon}
              </div>
              
              <h4 className="text-2xl font-semibold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                {feature.title}
              </h4>
              
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
