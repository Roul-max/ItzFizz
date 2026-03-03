import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Stats from './Stats.jsx';

gsap.registerPlugin(ScrollTrigger);

const TITLE_TEXT = "WELCOME ITZFIZZ";

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const orbRef = useRef(null);
  const glassCardRef = useRef(null);
  const statsContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial Load Animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Title Stagger
      tl.fromTo(
        '.title-char',
        { y: 60, opacity: 0, rotationX: -90, filter: 'blur(10px)' },
        { y: 0, opacity: 1, rotationX: 0, filter: 'blur(0px)', duration: 1.4, stagger: 0.04, ease: 'expo.out' }
      );

      // Stats Fade In
      tl.fromTo(
        statsContainerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.8"
      );

      // Orb & Glass Card Fade In
      tl.fromTo(
        [orbRef.current, glassCardRef.current],
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
        "-=1"
      );

      // Scroll-Driven Animation
      gsap.to(glassCardRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -150,
        scale: 1.1,
        rotationX: 5,
        rotationY: -5,
        ease: 'none',
      });

      gsap.to(orbRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: 500,
        scale: 2,
        ease: 'none',
      });

      const skewSetter = gsap.quickTo(orbRef.current, "skewY", { duration: 0.5, ease: "power3.out" });
      const scaleSetter = gsap.quickTo(orbRef.current, "scaleY", { duration: 0.5, ease: "power3.out" });

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          skewSetter(Math.min(Math.max(velocity / 500, -5), 5));
          scaleSetter(1 + Math.abs(velocity / 5000));
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pt-10 md:pt-20">
      {/* Background Elements */}
      <div 
        ref={orbRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-br from-cyan-500/10 to-indigo-600/10 blur-[100px] -z-10 will-change-transform"
        aria-hidden="true"
      ></div>

      {/* Floating Glass Card */}
      <div 
        ref={glassCardRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1000px] h-[60vh] max-h-[600px] rounded-3xl border border-white/[0.03] bg-white/[0.01] backdrop-blur-2xl -z-5 will-change-transform shadow-2xl shadow-black/50"
        style={{ transformStyle: 'preserve-3d' }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent rounded-3xl pointer-events-none"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-7xl mx-auto">
        <h1 
          ref={titleRef}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-[0.15em] md:tracking-[0.25em] uppercase mb-12 flex flex-wrap justify-center gap-x-4 md:gap-x-8"
          style={{ perspective: '1000px' }}
        >
          {TITLE_TEXT.split(' ').map((word, wordIdx) => (
            <span key={wordIdx} className="flex overflow-hidden">
              {word.split('').map((char, charIdx) => (
                <span key={charIdx} className="title-char inline-block will-change-transform">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div ref={statsContainerRef} className="w-full mt-8 md:mt-16">
          <Stats />
        </div>
      </div>
    </section>
  );
}
