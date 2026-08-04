'use client';

import { useEffect, useRef, useState } from 'react';

export default function IPhoneShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [animeLib, setAnimeLib] = useState<any>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    import('animejs').then((module: any) => setAnimeLib(module));
  }, []);

  // Mouse-move parallax tilt — kept separate from anime.js so it stays
  // buttery smooth and doesn't compete with the scroll-triggered timeline.
  useEffect(() => {
    const container = containerRef.current;
    const phone = phoneRef.current;
    if (!container || !phone) return;

    let frame: number;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        phone.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
      });
    };
    const handleMouseLeave = () => {
      phone.style.transform = 'rotateY(0deg) rotateX(0deg)';
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll-triggered entrance + choreographed screen animation
  useEffect(() => {
    if (!animeLib?.animate || hasAnimated) return;
    const { animate, stagger } = animeLib;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated) return;
          setHasAnimated(true);

          // Phone flies in
          animate('.phone-frame', {
            translateY: [120, 0],
            rotateZ: [-6, 0],
            opacity: [0, 1],
            scale: [0.85, 1],
            easing: 'out-expo',
            duration: 1400
          });

          // Idle float loop, starts once the entrance settles
          animate('.phone-float', {
            translateY: [0, -14],
            duration: 3200,
            easing: 'in-out-sine',
            direction: 'alternate',
            loop: true,
            delay: 1400
          });

          // Floating badges
          animate('.float-badge', {
            translateY: [40, 0],
            opacity: [0, 1],
            scale: [0.6, 1],
            easing: 'out-elastic(1, .7)',
            duration: 1200,
            delay: stagger(180, { start: 500 })
          });

          // Header
          animate('.screen-header', {
            opacity: [0, 1],
            translateY: [-10, 0],
            easing: 'out-quad',
            duration: 600,
            delay: 900
          });

          // Progress ring draws itself
          animate('.progress-ring', {
            strokeDashoffset: [452, 452 - 452 * 0.85],
            easing: 'out-expo',
            duration: 1600,
            delay: 1100
          });

          // Center percentage counts up
          const counter = { val: 0 };
          animate(counter, {
            val: 85,
            round: 1,
            easing: 'out-expo',
            duration: 1600,
            delay: 1100,
            onUpdate: () => {
              const el = section.querySelector('.ring-value');
              if (el) el.textContent = String(counter.val);
            }
          });

          // Stat cards
          animate('.stat-card', {
            translateY: [30, 0],
            opacity: [0, 1],
            easing: 'out-expo',
            duration: 800,
            delay: stagger(120, { start: 1300 })
          });

          // Bar chart grows
          animate('.chart-bar', {
            scaleY: [0, 1],
            opacity: [0, 1],
            easing: 'out-expo',
            duration: 900,
            delay: stagger(70, { start: 1500 })
          });

          // Notification toast pops in
          animate('.notif-toast', {
            translateY: [-60, 0],
            opacity: [0, 1],
            easing: 'out-elastic(1, .6)',
            duration: 1000,
            delay: 2100
          });

          // Looping shine sweep across the glass
          animate('.screen-shine', {
            translateX: ['-120%', '220%'],
            easing: 'in-out-sine',
            duration: 2600,
            delay: 2600,
            loop: true,
            loopDelay: 3000
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [animeLib, hasAnimated]);

  const stats = [
    { label: 'Projects', value: '12+', icon: '�' },
    { label: 'Experience', value: '5 Yrs', icon: '⚡' },
    { label: 'Skills', value: '20+', icon: '🎯' }
  ];

  const chartHeights = [50, 70, 55, 85, 65, 95, 75];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden"
    >
      {/* Ambient glow behind the phone */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-linear-to-br from-purple-600/20 via-blue-600/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div
        ref={containerRef}
        className="relative w-full max-w-md mx-auto"
        style={{ perspective: '1200px' }}
      >
        {/* Floating badges */}
        <div className="float-badge absolute -left-4 md:-left-16 top-24 opacity-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 shadow-2xl z-20">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💻</span>
            <div>
              <p className="text-lg font-bold leading-none">React</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">Frontend</p>
            </div>
          </div>
        </div>

        <div className="float-badge absolute -right-4 md:-right-16 top-56 opacity-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 shadow-2xl z-20">
          <div className="flex items-center gap-2">
            <span className="text-2xl">�</span>
            <div>
              <p className="text-lg font-bold leading-none">Node.js</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">Backend</p>
            </div>
          </div>
        </div>

        <div className="float-badge absolute -left-2 md:-left-12 bottom-40 opacity-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 shadow-2xl z-20">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☁️</span>
            <div>
              <p className="text-lg font-bold leading-none">AWS</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">Cloud</p>
            </div>
          </div>
        </div>

        {/* iPhone frame — outer div handles entrance, inner handles the idle float
            so the two anime.js timelines don't fight over the same transform */}
        <div
          className="phone-frame opacity-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            ref={phoneRef}
            className="phone-float relative mx-auto transition-transform duration-300 ease-out"
            style={{ width: '300px', transformStyle: 'preserve-3d' }}
          >
            <div className="relative rounded-[3rem] p-0.75 bg-linear-to-b from-gray-500 via-gray-700 to-gray-900 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
              <div className="rounded-[2.9rem] p-2 bg-black">
                <div
                  className="relative rounded-[2.4rem] overflow-hidden bg-black"
                  style={{ aspectRatio: '9/19.5' }}
                >
                  {/* Shine sweep */}
                  <div
                    className="screen-shine absolute top-0 left-0 w-1/3 h-full bg-linear-to-r from-transparent via-white/10 to-transparent skew-x-12 z-30 pointer-events-none"
                    style={{ transform: 'translateX(-120%)' }}
                  />

                  {/* Dynamic Island */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-30 border border-white/5" />

                  {/* Screen background */}
                  <div className="absolute inset-0 bg-linear-to-br from-gray-900 via-black to-gray-900" />

                  {/* Screen content */}
                  <div className="relative z-10 h-full flex flex-col px-5 pt-12 pb-6">
                    {/* Status bar — plain text, avoids relying on a font-dependent glyph set */}
                    <div className="flex justify-between items-center text-[11px] font-semibold mb-6 text-white/90">
                      <span>9:41</span>
                      <span className="text-white/60">●●● 5G 🔋</span>
                    </div>

                    {/* Header */}
                    <div className="screen-header opacity-0 mb-6">
                      <p className="text-gray-400 text-xs">Portfolio Dashboard</p>
                      <p className="text-white text-xl font-bold">My Work</p>
                    </div>

                    {/* Progress ring */}
                    <div className="flex justify-center mb-6">
                      <div className="relative w-32 h-32">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
                          <circle cx="80" cy="80" r="72" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
                          <circle
                            className="progress-ring"
                            cx="80"
                            cy="80"
                            r="72"
                            fill="none"
                            stroke="url(#ringGradient)"
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray="452"
                            strokeDashoffset="452"
                          />
                          <defs>
                            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#ec4899" />
                              <stop offset="50%" stopColor="#a855f7" />
                              <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="ring-value text-3xl font-bold text-white">0</span>
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider">% Complete</span>
                        </div>
                      </div>
                    </div>

                    {/* Stat cards */}
                    <div className="grid grid-cols-3 gap-2 mb-6">
                      {stats.map((stat, i) => (
                        <div key={i} className="stat-card opacity-0 bg-white/5 border border-white/10 rounded-xl p-2 text-center">
                          <p className="text-base">{stat.icon}</p>
                          <p className="text-xs font-bold text-white">{stat.value}</p>
                          <p className="text-[9px] text-gray-500 uppercase">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Mini bar chart */}
                    <div className="flex-1 flex items-end justify-between gap-2 px-1">
                      {chartHeights.map((h, i) => (
                        <div
                          key={i}
                          className="chart-bar opacity-0 flex-1 rounded-full bg-linear-to-t from-purple-500 to-blue-400 origin-bottom"
                          style={{ height: `${h}px` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Notification toast */}
                  <div className="notif-toast absolute top-14 left-3 right-3 opacity-0 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl px-4 py-3 z-40 flex items-center gap-3">
                    <span className="text-xl">✨</span>
                    <div>
                      <p className="text-white text-xs font-semibold">New project deployed!</p>
                      <p className="text-gray-400 text-[10px]">Check out the latest work in production</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Side buttons */}
            <div className="absolute -left-0.75 top-24 w-0.75 h-8 bg-gray-700 rounded-l-sm" />
            <div className="absolute -left-0.75 top-36 w-0.75 h-14 bg-gray-700 rounded-l-sm" />
            <div className="absolute -left-0.75 top-52 w-0.75 h-14 bg-gray-700 rounded-l-sm" />
            <div className="absolute -right-0.75 top-32 w-0.75 h-20 bg-gray-700 rounded-r-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}