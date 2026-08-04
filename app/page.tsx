/* 
 * COMMENTED OUT - OLD PORTFOLIO VERSION
 * Uncomment this if you want to restore the previous version
 * 
'use client';

import IPhoneShowcase from '@/src/components/IPhoneShowcase';
import { useEffect, useRef, useState } from 'react';

export default function Portfolio() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [animeLib, setAnimeLib] = useState<any>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  ... rest of the code ...
*/

import Portfolio from '@/src/components/Portfolio';

export default function Page() {
  return <Portfolio />;
}
