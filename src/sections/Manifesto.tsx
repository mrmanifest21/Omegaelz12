import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { manifestoConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const splitRef = useRef<SplitType | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasManifestoContent = manifestoConfig.sectionLabel || manifestoConfig.text;

  useEffect(() => {
    if (!hasManifestoContent) return;

    const textEl = textRef.current;
    const containerEl = containerRef.current;
    if (!textEl || !containerEl) return;

    function initAnimation() {
      // Clean up previous
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      if (splitRef.current) {
        splitRef.current.revert();
        splitRef.current = null;
      }
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === containerEl) st.kill();
      });

      // Split text into words
      splitRef.current = new SplitType(textEl as HTMLElement, { types: 'words' });
      const words = (textEl as HTMLElement).querySelectorAll('.word');

      if (words.length === 0) return;

      // GSAP ScrollTrigger pipeline
      tlRef.current = gsap.timeline({
        scrollTrigger: {
          trigger: containerEl,
          start: 'top 82%',
          end: 'center 60%',
          scrub: true,
        },
      });

      tlRef.current.fromTo(
        words,
        {
          opacity: 0.2,
          filter: 'blur(8px)',
          color: 'rgba(1, 22, 39, 0.3)',
          willChange: 'filter, opacity, color',
        },
        {
          opacity: 1,
          filter: 'blur(0px)',
          color: 'rgba(1, 22, 39, 1)',
          stagger: 0.04,
          ease: 'sine.out',
        }
      );
    }

    // Wait for fonts before splitting
    document.fonts.ready.then(() => {
      initAnimation();
    });

    // ResizeObserver with 150ms debounce
    const ro = new ResizeObserver(() => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        initAnimation();
      }, 150);
    });
    ro.observe(containerEl);

    return () => {
      ro.disconnect();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (tlRef.current) tlRef.current.kill();
      if (splitRef.current) splitRef.current.revert();
    };
  }, [hasManifestoContent]);

  if (!hasManifestoContent) {
    return null;
  }

  return (
    <section
      id="manifesto"
      style={{
        backgroundColor: '#D8E2DC',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        ref={containerRef}
        className="manifesto-container"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: 'clamp(100px, 15vh, 200px) clamp(20px, 4vw, 60px)',
        }}
      >
        {manifestoConfig.sectionLabel && (
          <p
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: '12px',
              fontWeight: 400,
              color: 'rgba(1, 22, 39, 0.5)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '32px',
              textAlign: 'center',
            }}
          >
            {manifestoConfig.sectionLabel}
          </p>
        )}

        {manifestoConfig.text && (
          <p
            ref={textRef}
            className="manifesto-text"
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 'clamp(20px, 3.5vw, 42px)',
              fontWeight: 400,
              lineHeight: 1.25,
              color: '#011627',
              textAlign: 'center',
              textWrap: 'balance',
              letterSpacing: '-0.02em',
            }}
          >
            {manifestoConfig.text}
          </p>
        )}
      </div>
    </section>
  );
}
