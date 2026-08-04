'use client';

import { useEffect, useState, useRef } from 'react';

export default function Portfolio() {
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Matrix rain effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle = drops[i] * fontSize > canvas.height - fontSize * 10 ? '#00FF00' : '#00AA00';
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Terminal boot sequence with projects
  useEffect(() => {
    const bootSequence = [
      '> Initializing portfolio.exe...',
      '> Loading modules... [████████████] 100%',
      '> Connecting to server... OK',
      '> ',
      '> ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '> SANJAY - MOBILE ENGINEER',
      '> iOS (Swift/SwiftUI) • Cross-Platform (Flutter)',
      '> ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '> ',
      '> Loading project database...',
      '> ',
      '> ┌─────────────────────────────────────────────────────────────┐',
      '> │ PROJECT: IME Pay                                    [iOS]   │',
      '> └─────────────────────────────────────────────────────────────┘',
      '> ',
      '> Leading Mobile Money platform offered by IME Digital Solution Ltd.',
      '> Native iOS application built with Swift',
      '> ',
      '> Features:',
      '>   • Person-to-person transfers, bank transfers',
      '>   • Payments to online and physical merchants',
      '>   • Mobile recharge and utility bill payments',
      '>     (TV, Internet, Electricity)',
      '> ',
      '> Tech Stack: Swift, UIKit, RESTful APIs',
      '> ',
      '> Status: [PUBLISHED | Merged with Khalti] ✓',
      '> ',
      '> ┌─────────────────────────────────────────────────────────────┐',
      '> │ PROJECT: JME Remittance                             [iOS]   │',
      '> └─────────────────────────────────────────────────────────────┘',
      '> ',
      '> Japan Money Express Company Limited (JME)',
      '> Government-licensed international remittance company',
      '> regulated by the Japanese Finance Bureau',
      '> Headquartered in Tokyo, Japan',
      '> ',
      '> Features:',
      '>   • Secure, fast, and reliable cross-border money transfers',
      '>   • Founded by experienced foreign entrepreneurs',
      '>   • Focus on customer trust and compliance',
      '> ',
      '> Tech Stack: Swift, UIKit, Secure Banking APIs',
      '> App Store: https://apps.apple.com/np/app/ime-remittance/id1561903311',
      '> ',
      '> Status: [PUBLISHED] ✓',
      '> ',
      '> ┌─────────────────────────────────────────────────────────────┐',
      '> │ PROJECT: Khalti                                  [Flutter]  │',
      '> └─────────────────────────────────────────────────────────────┘',
      '> ',
      '> Nepal\'s most trusted digital wallet - merger of Khalti and IME Pay',
      '> Cross-platform application built with Flutter',
      '> Combines IME\'s trusted remittance legacy with Khalti\'s',
      '> digital innovation for a seamless and powerful experience',
      '> ',
      '> Features:',
      '>   • Secure, inclusive, and user-friendly payment experience',
      '>   • Simplifies everyday transactions',
      '>   • Supports modern digital lifestyle',
      '>   • Single codebase for iOS and Android',
      '> ',
      '> Tech Stack: Flutter, Dart, Firebase, REST APIs',
      '> App Store: https://apps.apple.com/np/app/khalti/id1263400741',
      '> Play Store: https://play.google.com/store/apps/details?id=com.khalti',
      '> ',
      '> Status: [PUBLISHED] ✓',
      '> ',
      '> ┌─────────────────────────────────────────────────────────────┐',
      '> │ PROJECT: UKLC UBT TEST                           [Flutter]  │',
      '> └─────────────────────────────────────────────────────────────┘',
      '> ',
      '> Ushuhan Korean Language Center',
      '> Leading korean language education institution',
      '> Mentoring students for their korean language test',
      '> Cross-platform Flutter application',
      '> ',
      '> Features:',
      '>   • Take mock exams with real-time scoring',
      '>   • Study korean study materials',
      '>   • Track learning progress and analytics',
      '>   • Offline mode support',
      '> ',
      '> Tech Stack: Flutter, Dart, SQLite, Provider',
      '> App Store: https://apps.apple.com/np/app/uklc-ubt-test/id6444742279',
      '> Play Store: https://play.google.com/store/apps/details?id=com.uklcubt.UKLCUBTTEST',
      '> ',
      '> Status: [PUBLISHED] ✓',
      '> ',
      '> ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '> ',
      '> EXPERTISE SUMMARY:',
      '>   • Native iOS Development: Swift, SwiftUI, UIKit',
      '>   • Cross-Platform: Flutter, Dart',
      '>   • Published 4+ production apps (iOS & Android)',
      '>   • Fintech & Education domain experience',
      '>   • RESTful APIs, Firebase, Local Storage',
      '>   • Exploring Spring Boot for backend services',
      '> ',
      '> PASSIONS:',
      '>   • Computers 💻 | Motorcycles 🏍️',
      '> ',
      '> All systems operational. Portfolio loaded successfully.',
      '> '
    ];

    let lineIndex = 0;
    const interval = setInterval(() => {
      if (lineIndex < bootSequence.length) {
        setTerminalLines(prev => [...prev, bootSequence[lineIndex]]);
        lineIndex++;
        
        // Auto-scroll to bottom
        if (terminalRef.current) {
          const scrollContainer = terminalRef.current.querySelector('.terminal-output');
          if (scrollContainer) {
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
          }
        }
      } else {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-green-400 font-mono overflow-hidden">
      {/* Matrix rain background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0.6 }}
      />

      {/* Vignette effect */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-radial-[ellipse_at_center] from-transparent via-transparent to-black" />

      {/* CRT scanlines - reduce on mobile */}
      <div className="absolute inset-0 pointer-events-none z-20 opacity-5 md:opacity-10">
        <div className="absolute inset-0" style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,255,0,0.03), rgba(0,255,0,0.03) 1px, transparent 1px, transparent 2px)',
        }} />
      </div>

      {/* Animated scanline */}
      <div 
        className="absolute left-0 right-0 h-24 md:h-32 pointer-events-none z-20 opacity-10 md:opacity-20"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(0,255,0,0.5), transparent)',
          animation: 'scanline 6s linear infinite',
        }}
      />

      {/* Glitch effect overlay - lighter on mobile */}
      <div className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay opacity-10 md:opacity-30">
        <div className="w-full h-full" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
          backgroundSize: '200px 200px',
          opacity: 0.03
        }} />
      </div>

      <style jsx>{`
        @keyframes scanline {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.97; }
        }
      `}</style>

      <div ref={terminalRef} className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 animate-[flicker_0.15s_infinite]">
        {/* Terminal header */}
        <div className="mb-6 md:mb-8 pb-3 md:pb-4 border-b-2 border-green-400/50 shadow-[0_0_10px_rgba(0,255,0,0.5)]">
          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="flex gap-1.5 sm:gap-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-400 shadow-[0_0_10px_rgba(0,255,0,0.8)] animate-pulse" />
                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-400/50" />
                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-400/30" />
              </div>
              <h1 className="text-sm sm:text-lg md:text-2xl font-bold tracking-wider text-green-300 drop-shadow-[0_0_8px_rgba(0,255,0,0.8)]">
                {'>'} SANJAY@PORTFOLIO:~$
              </h1>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs text-green-400/60 tracking-wider overflow-x-auto whitespace-nowrap">
            SYSTEM STATUS: ONLINE | NEURAL INTERFACE: ACTIVE | SECURITY: ENCRYPTED | CONTACT: tandukar2110@gmail.com
          </div>
        </div>

        {/* Terminal content */}
        <div className="terminal-output space-y-0.5 sm:space-y-1 mb-6 max-h-[75vh] sm:max-h-[70vh] overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-green-400/50 scrollbar-track-transparent pr-2 sm:pr-4">
          {terminalLines.map((line, i) => (
            <div 
              key={i} 
              className={`${
                line?.startsWith('$') ? 'text-green-300 font-bold' : 
                line?.startsWith('> │') ? 'text-green-400 font-bold' :
                line?.includes('━') ? 'text-green-400/60' :
                line?.includes('┌') || line?.includes('└') ? 'text-green-400/60' :
                line?.includes('[PUBLISHED]') ? 'text-green-300 font-bold' :
                line?.includes('✓') ? 'text-green-400' :
                line?.includes('https://') ? 'text-cyan-400 underline text-xs sm:text-sm break-all' :
                'text-green-400/90'
              } drop-shadow-[0_0_5px_rgba(0,255,0,0.5)] leading-relaxed font-mono text-xs sm:text-sm md:text-base whitespace-pre-wrap`}
              style={{
                textShadow: line?.startsWith('$') || line?.includes('[PUBLISHED]') ? '0 0 10px rgba(0,255,0,0.8)' : '0 0 5px rgba(0,255,0,0.5)',
                wordBreak: line?.includes('https://') ? 'break-all' : 'normal'
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
