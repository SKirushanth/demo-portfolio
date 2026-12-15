import { PROFILE } from '../data/content';
import { AppWindow, CodeXml, Layers, Atom, FileCode2, Hexagon, Leaf, Database, Container, Zap, Waves, Triangle, Coffee, Code2, Activity, Sprout, Flame, Braces, Cloud } from 'lucide-react';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { observeSectionScroll } from '../hooks/observeSectionScroll';
import LogoLoop, { type LogoItem } from '../components/LogoLoop';
import './showcase.css';

const techLogos: LogoItem[] = [
  { title: 'React', Icon: Atom, color: '#087e9b' },
  { title: 'TypeScript', Icon: FileCode2, color: '#3178c6' },
  { title: 'Node.js', Icon: Hexagon, color: '#417e38' },
  { title: 'Spring Boot', Icon: Leaf, color: '#44822a' },
  { title: 'PostgreSQL', Icon: Database, color: '#336791' },
  { title: 'Docker', Icon: Container, color: '#176ab3' },
  { title: 'FastAPI', Icon: Zap, color: '#007f73' },
  { title: 'Tailwind CSS', Icon: Waves, color: '#087d9c' },
  { title: 'Next.js', Icon: Triangle, color: '#191919' },
  { title: 'Java', Icon: Coffee, color: '#ae4620' },
  { title: 'Python', Icon: Code2, color: '#326d98' },
  { title: 'GSAP', Icon: Activity, color: '#327c25' },
  { title: 'Redis', Icon: Sprout, color: '#16784b' },
  { title: 'Firebase', Icon: Flame, color: '#aa4b08' },
  { title: 'REST APIs', Icon: Braces, color: '#7140a0' },
  { title: 'Cloud CI/CD', Icon: Cloud, color: '#3959a8' },
].map(({ title, Icon, color }) => ({
  title,
  node: <span className="pi-tech-mark" style={{ color }}><Icon size={21} aria-hidden="true" /></span>,
  hoverColor: color,
}));

function TechnologyMarquee() {
  return (
    <div className="pi-marquee">
      <LogoLoop
        logos={techLogos}
        speed={42}
        direction="left"
        logoHeight={32}
        gap={26}
        labels="inline"
        pauseOnHover={true}
        scaleOnHover={true}
        draggable={true}
        fadeOut={true}
        fadeOutWidth={0.12}
        ariaLabel="Technical competencies"
      />
    </div>
  );
}

export default function Showcase({ children }: { children: ReactNode }) {
  const sequence = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const track = sequence.current;
    const about = panel.current;
    if (!track || !about) return;
    const entrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      about.classList.add('is-visible');
      entrance.disconnect();
    });
    entrance.observe(about);
    const stack = about.querySelector<HTMLElement>('.pi-stack')!;
    const motion = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    let stop: (() => void) | undefined;
    const configure = () => {
      stop?.();
      if (!motion.matches) {
        stack.style.removeProperty('--remaining');
        about.style.removeProperty('--pin-top');
        return;
      }
      let pinTop = 0;
      let runway = 1;
      let previous = -1;
      stop = observeSectionScroll(track, remeasure => {
        if (remeasure) {
          pinTop = Math.min(0, window.innerHeight - about.offsetHeight);
          runway = parseFloat(getComputedStyle(track).getPropertyValue('--runway'));
          if (about.style.getPropertyValue('--pin-top') !== pinTop + 'px') {
            about.style.setProperty('--pin-top', pinTop + 'px');
          }
        }
        const progress = Math.min(1, Math.max(0, (pinTop - track.getBoundingClientRect().top) / runway));
        if (progress === previous) return;
        previous = progress;
        stack.style.setProperty('--remaining', String((1 - progress) ** 3));
      }, about);
    };
    configure();
    motion.addEventListener('change', configure);
    return () => {
      stop?.();
      entrance.disconnect();
      motion.removeEventListener('change', configure);
    };
  }, []);

  return (
    <>
      <div className="pi"><TechnologyMarquee /></div>
      <div className="about-sequence" ref={sequence} id="about">
        <section className="pi light pi-showcase" ref={panel} aria-labelledby="pi-about-heading">
          <div className="pi-layout">
            <header className="pi-about-header">
              <p className="pi-eyebrow pi-rise">About me</p>
              <h2 className="pi-rise" id="pi-about-heading">{PROFILE.about[0]} <em>{PROFILE.about[1]}</em></h2>
              <p className="pi-intro pi-rise">{PROFILE.biography}</p>
            </header>
            <div className="pi-stack pi-rise" aria-hidden="true">
              <div className="pi-orbit" />
              <div className="pi-layer pi-base" />
              <div className="pi-layer pi-core" />
              <div className="pi-layer pi-ice"><CodeXml /></div>
            </div>
            <dl className="pi-metrics pi-rise">
              <div><dt><AppWindow aria-hidden="true" />Production-ready apps</dt><dd>4+</dd></div>
              <div><dt><Activity aria-hidden="true" />System reliability</dt><dd>99.9%</dd></div>
              <div><dt><Layers aria-hidden="true" />Technologies</dt><dd>10+</dd></div>
            </dl>
          </div>
        </section>
        <div className="about-next-sheet">{children}</div>
      </div>
    </>
  );
}
