import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aiPackagesConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export default function AIPackages() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const trigger = sectionRef.current;
    if (!trigger) return;
    const animations: gsap.core.Tween[] = [];
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      animations.push(gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, delay: i * 0.12, ease: 'power2.out',
          scrollTrigger: { trigger, start: 'top 70%', toggleActions: 'play none none reverse' } }
      ));
    });
    return () => { animations.forEach((a) => { a.scrollTrigger?.kill(); a.kill(); }); };
  }, []);

  return (
    <section
      id="ai-packages"
      ref={sectionRef}
      style={{
        backgroundColor: '#011627',
        position: 'relative',
        zIndex: 2,
        padding: '120px 0',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <p
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: '12px',
              color: '#F865B3',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            {aiPackagesConfig.sectionLabel}
          </p>
          <h2
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 'clamp(36px, 6vw, 80px)',
              fontWeight: 400,
              lineHeight: 0.95,
              color: '#D8E2DC',
              letterSpacing: '-0.03em',
              marginBottom: '20px',
            }}
          >
            {aiPackagesConfig.title}
          </h2>
          <p
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '16px',
              color: 'rgba(216, 226, 220, 0.55)',
              maxWidth: '520px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            {aiPackagesConfig.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {aiPackagesConfig.packages.map((pkg, i) => (
            <div
              key={pkg.name}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{
                position: 'relative',
                padding: '40px 36px 48px',
                border: pkg.highlighted
                  ? '1px solid rgba(248, 101, 179, 0.5)'
                  : '1px solid rgba(216, 226, 220, 0.08)',
                backgroundColor: pkg.highlighted ? 'rgba(248, 101, 179, 0.04)' : 'rgba(216, 226, 220, 0.02)',
                opacity: 0,
                transition: 'border-color 0.3s ease, background-color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = pkg.highlighted
                  ? 'rgba(248, 101, 179, 0.8)'
                  : 'rgba(216, 226, 220, 0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = pkg.highlighted
                  ? 'rgba(248, 101, 179, 0.5)'
                  : 'rgba(216, 226, 220, 0.08)';
              }}
            >
              {/* Popular badge */}
              {pkg.highlighted && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-1px',
                    left: '36px',
                    backgroundColor: '#F865B3',
                    padding: '4px 14px',
                    fontFamily: '"Space Mono", monospace',
                    fontSize: '10px',
                    color: '#011627',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Most Popular
                </div>
              )}

              {/* Package name */}
              <p
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '11px',
                  color: pkg.highlighted ? '#F865B3' : 'rgba(216, 226, 220, 0.4)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                  marginTop: pkg.highlighted ? '12px' : '0',
                }}
              >
                {pkg.name}
              </p>

              {/* Price */}
              <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span
                  style={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontSize: 'clamp(36px, 4vw, 52px)',
                    fontWeight: 400,
                    color: '#D8E2DC',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                  }}
                >
                  R{pkg.price}
                </span>
              </div>
              <p
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '11px',
                  color: 'rgba(216, 226, 220, 0.4)',
                  letterSpacing: '0.05em',
                  marginBottom: '8px',
                }}
              >
                {pkg.frequency}
              </p>

              {/* Ideal for */}
              <p
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: '13px',
                  color: 'rgba(216, 226, 220, 0.45)',
                  fontStyle: 'italic',
                  marginBottom: '20px',
                  paddingBottom: '20px',
                  borderBottom: '1px solid rgba(216, 226, 220, 0.07)',
                }}
              >
                Ideal for: {pkg.ideal}
              </p>

              {/* Description */}
              <p
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: '14px',
                  color: 'rgba(216, 226, 220, 0.6)',
                  lineHeight: 1.6,
                  marginBottom: '28px',
                }}
              >
                {pkg.description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 36px 0' }}>
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    style={{
                      fontFamily: '"Space Mono", monospace',
                      fontSize: '12px',
                      color: 'rgba(216, 226, 220, 0.6)',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(216, 226, 220, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: pkg.highlighted ? '#F865B3' : '#9CF6F6',
                        flexShrink: 0,
                      }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={pkg.ctaHref}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '13px',
                  color: pkg.highlighted ? '#011627' : '#D8E2DC',
                  backgroundColor: pkg.highlighted ? '#F865B3' : 'transparent',
                  border: pkg.highlighted ? 'none' : '1px solid rgba(216, 226, 220, 0.2)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  padding: '14px 24px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.backgroundColor = pkg.highlighted ? '#9CF6F6' : 'rgba(216, 226, 220, 0.08)';
                  el.style.borderColor = pkg.highlighted ? 'transparent' : 'rgba(216, 226, 220, 0.4)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.backgroundColor = pkg.highlighted ? '#F865B3' : 'transparent';
                  el.style.borderColor = pkg.highlighted ? 'transparent' : 'rgba(216, 226, 220, 0.2)';
                }}
              >
                {pkg.ctaText}
              </a>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p
          style={{
            textAlign: 'center',
            fontFamily: '"Space Mono", monospace',
            fontSize: '11px',
            color: 'rgba(216, 226, 220, 0.3)',
            marginTop: '48px',
            letterSpacing: '0.05em',
          }}
        >
          All AI packages billed monthly in advance. Cancel with 30 days notice.
          Custom enterprise quotes available — <a href="mailto:info@omegaelz.com" style={{ color: '#9CF6F6', textDecoration: 'none' }}>contact us</a>.
        </p>
      </div>
    </section>
  );
}
