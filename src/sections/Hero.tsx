import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { heroConfig } from '../config';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const hasHeroContent =
    heroConfig.videoPath ||
    heroConfig.eyebrow ||
    heroConfig.titleLine ||
    heroConfig.titleEmphasis ||
    heroConfig.subtitleLine1 ||
    heroConfig.subtitleLine2 ||
    heroConfig.ctaText;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
        if (scrollIndicatorRef.current) {
          gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.4 });
        }
        window.removeEventListener('scroll', handleScroll);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!hasHeroContent) return;

    const tl = gsap.timeline({ delay: 0.3 });

    if (cardRef.current) {
      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 24, filter: 'blur(8px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    }

    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.8'
      );
    }

    if (titleRef.current) {
      tl.fromTo(
        titleRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.0, ease: 'power2.out' },
        '-=0.6'
      );
    }

    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      );
    }

    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.4'
      );
    }

    return () => {
      tl.kill();
    };
  }, [hasHeroContent]);

  if (!hasHeroContent) {
    return null;
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#011627',
      }}
    >
      {/* Video Background */}
      {heroConfig.videoPath && (
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
        >
          <source src={heroConfig.videoPath} type="video/mp4" />
        </video>
      )}

      {/* Dark Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(1,22,39,0.3) 0%, rgba(1,22,39,0.6) 70%, rgba(1,22,39,0.85) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content Card */}
      <div
        ref={cardRef}
        className="omega-glass"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '680px',
          width: '90%',
          padding: '48px',
          borderRadius: '0px',
          textAlign: 'center',
          opacity: 0,
        }}
      >
        {heroConfig.eyebrow && (
          <p
            ref={eyebrowRef}
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: '12px',
              fontWeight: 400,
              color: '#F865B3',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
              textShadow: '0 0 20px rgba(248, 101, 179, 0.4)',
              opacity: 0,
            }}
          >
            {heroConfig.eyebrow}
          </p>
        )}

        {(heroConfig.titleLine || heroConfig.titleEmphasis) && (
          <h1
            ref={titleRef}
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 'clamp(48px, 10vw, 120px)',
              fontWeight: 400,
              color: '#D8E2DC',
              letterSpacing: '-0.02em',
              lineHeight: 0.85,
              opacity: 0,
            }}
          >
            {heroConfig.titleLine}
            {heroConfig.titleEmphasis && (
              <>
                <br />
                <span style={{ fontStyle: 'normal' }}>{heroConfig.titleEmphasis}</span>
              </>
            )}
          </h1>
        )}

        {(heroConfig.subtitleLine1 || heroConfig.subtitleLine2) && (
          <p
            ref={subtitleRef}
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              color: 'rgba(216, 226, 220, 0.5)',
              lineHeight: 1.5,
              marginTop: '20px',
              maxWidth: '480px',
              margin: '20px auto 0',
              opacity: 0,
            }}
          >
            {heroConfig.subtitleLine1}
            {heroConfig.subtitleLine1 && heroConfig.subtitleLine2 && <br />}
            {heroConfig.subtitleLine2}
          </p>
        )}

        {heroConfig.ctaText && (
          <a
            ref={ctaRef}
            href={heroConfig.ctaTargetId || '#'}
            onClick={(e) => {
              e.preventDefault();
              if (!heroConfig.ctaTargetId) return;
              const el = document.querySelector(heroConfig.ctaTargetId);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              display: 'inline-block',
              fontFamily: '"Space Mono", monospace',
              fontSize: '14px',
              fontWeight: 400,
              color: '#011627',
              backgroundColor: '#F865B3',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              padding: '14px 32px',
              borderRadius: '0px',
              marginTop: '28px',
              opacity: 0,
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.backgroundColor = '#9CF6F6';
              el.style.boxShadow = '0 0 30px rgba(156, 246, 246, 0.3)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.backgroundColor = '#F865B3';
              el.style.boxShadow = 'none';
            }}
          >
            {heroConfig.ctaText}
          </a>
        )}
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'rgba(248, 101, 179, 0.4)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              backgroundColor: '#F865B3',
              position: 'absolute',
              left: '-1.5px',
              animation: 'scrollDot 2s infinite ease-in-out',
            }}
          />
        </div>
        <style>{`
          @keyframes scrollDot {
            0% { top: 0; opacity: 1; }
            80% { top: 36px; opacity: 0.3; }
            100% { top: 0; opacity: 1; }
          }
        `}</style>
      </div>
    </section>
  );
}
