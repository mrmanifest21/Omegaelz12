import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleField from '../effects/ParticleField';
import { heroConfig } from '../config';

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60 && scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.4 });
        window.removeEventListener('scroll', handleScroll);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    if (cardRef.current) {
      tl.fromTo(cardRef.current,
        { opacity: 0, y: 32, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }
      );
    }
    if (eyebrowRef.current) {
      tl.fromTo(eyebrowRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.9');
    }
    if (titleRef.current) {
      tl.fromTo(titleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' }, '-=0.65');
    }
    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.55');
    }
    if (ctaRef.current) {
      tl.fromTo(ctaRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.45');
    }
    if (badgesRef.current) {
      tl.fromTo(badgesRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.3');
    }

    return () => { tl.kill(); };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" style={{
      position: 'relative', width: '100%', height: '100vh', minHeight: '640px',
      overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: '#011627',
    }}>
      <ParticleField />

      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(1,22,39,0.1) 0%, rgba(1,22,39,0.6) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, rgba(1,22,39,0.2) 0%, rgba(1,22,39,0.1) 40%, rgba(1,22,39,0.85) 100%)',
      }} />

      <div
        ref={cardRef}
        style={{
          position: 'relative', zIndex: 10, maxWidth: '760px', width: '92%',
          padding: 'clamp(40px, 5vw, 64px)', textAlign: 'center', opacity: 0,
          background: 'rgba(1,22,39,0.45)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(248,101,179,0.12)',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(248,101,179,0.6), transparent)' }} />

        <p ref={eyebrowRef} style={{
          fontFamily: '"Space Mono", monospace', fontSize: '11px', color: '#F865B3',
          letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '24px',
          opacity: 0, textShadow: '0 0 24px rgba(248,101,179,0.5)',
        }}>
          {heroConfig.eyebrow}
        </p>

        <h1 ref={titleRef} style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 'clamp(56px, 12vw, 140px)',
          fontWeight: 400, color: '#D8E2DC', letterSpacing: '-0.025em',
          lineHeight: 0.88, opacity: 0, marginBottom: '28px',
        }}>
          {heroConfig.titleLine}
          {heroConfig.titleEmphasis && (
            <>
              <br />
              <span style={{ color: '#F865B3', fontStyle: 'normal' }}>{heroConfig.titleEmphasis}</span>
            </>
          )}
        </h1>

        <p ref={subtitleRef} style={{
          fontFamily: '"DM Sans", sans-serif', fontSize: 'clamp(15px, 2vw, 17px)',
          color: 'rgba(216,226,220,0.5)', lineHeight: 1.65, margin: '0 auto 36px',
          maxWidth: '520px', opacity: 0,
        }}>
          {heroConfig.subtitleLine1}
          {heroConfig.subtitleLine1 && heroConfig.subtitleLine2 && <br />}
          {heroConfig.subtitleLine2}
        </p>

        <div ref={ctaRef} style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '36px', opacity: 0 }}>
          <a
            href={heroConfig.ctaTargetId || '#'}
            onClick={e => { e.preventDefault(); scrollTo(heroConfig.ctaTargetId); }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              fontFamily: '"Space Mono", monospace', fontSize: '12px',
              color: '#011627', backgroundColor: '#F865B3',
              letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none',
              padding: '16px 40px', transition: 'all 0.3s ease',
              boxShadow: '0 0 0 rgba(248,101,179,0)',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#9CF6F6'; e.currentTarget.style.boxShadow = '0 0 32px rgba(156,246,246,0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#F865B3'; e.currentTarget.style.boxShadow = '0 0 0 rgba(248,101,179,0)'; }}
          >
            {heroConfig.ctaText}
          </a>
          <a
            href={heroConfig.secondaryCtaTargetId || '#'}
            onClick={e => { e.preventDefault(); scrollTo(heroConfig.secondaryCtaTargetId); }}
            style={{
              display: 'inline-flex', alignItems: 'center',
              fontFamily: '"Space Mono", monospace', fontSize: '12px',
              color: 'rgba(216,226,220,0.75)', backgroundColor: 'transparent',
              border: '1px solid rgba(216,226,220,0.22)',
              letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none',
              padding: '16px 40px', transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(216,226,220,0.55)'; e.currentTarget.style.color = '#D8E2DC'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(216,226,220,0.22)'; e.currentTarget.style.color = 'rgba(216,226,220,0.75)'; }}
          >
            {heroConfig.secondaryCtaText}
          </a>
        </div>

        <div ref={badgesRef} style={{
          display: 'flex', gap: '0', justifyContent: 'center', flexWrap: 'wrap',
          borderTop: '1px solid rgba(216,226,220,0.06)', paddingTop: '24px', opacity: 0,
        }}>
          {['Web Development', 'AI Automation', 'CRM Systems', 'Data Analytics', 'Graphic Design'].map((badge, i, arr) => (
            <span key={badge} style={{
              fontFamily: '"Space Mono", monospace', fontSize: '10px',
              color: 'rgba(216,226,220,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0 16px',
              borderRight: i < arr.length - 1 ? '1px solid rgba(216,226,220,0.08)' : 'none',
            }}>
              {badge}
            </span>
          ))}
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(156,246,246,0.3), transparent)' }} />
      </div>

      <div ref={scrollIndicatorRef} style={{
        position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)',
        zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
      }}>
        <div style={{ width: '1px', height: '52px', backgroundColor: 'rgba(248,101,179,0.25)', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#F865B3',
            position: 'absolute', left: '-1.5px', animation: 'scrollDot 2.2s infinite ease-in-out',
          }} />
        </div>
        <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '9px', color: 'rgba(216,226,220,0.25)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          scroll
        </span>
        <style>{`@keyframes scrollDot { 0% { top: -4px; opacity: 0; } 20% { opacity: 1; } 80% { opacity: 0.3; } 100% { top: 52px; opacity: 0; } }`}</style>
      </div>
    </section>
  );
}
