import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { tiersConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export default function Tiers() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const tierRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiers = tiersConfig.tiers;

  useEffect(() => {
    const ctx = gsap.context(() => {
      tierRefs.current.forEach((el) => {
        if (!el) return;
        const textEl = el.querySelector('.tier-text-content');
        if (textEl) {
          gsap.fromTo(
            textEl,
            { opacity: 0, x: 40, filter: 'blur(4px)' },
            {
              opacity: 1,
              x: 0,
              filter: 'blur(0px)',
              duration: 1.0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
        const imgEl = el.querySelector('.tier-image-container');
        if (imgEl) {
          gsap.fromTo(
            imgEl,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.8,
              delay: 0.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!tiersConfig.sectionLabel && !tiersConfig.title && tiers.length === 0) {
    return null;
  }

  return (
    <section
      id="tiers"
      ref={sectionRef}
      style={{
        backgroundColor: '#D8E2DC',
        position: 'relative',
        zIndex: 2,
        padding: '100px 0 80px',
      }}
    >
      {/* Section Header */}
      <div
        style={{
          textAlign: 'center',
          padding: '0 24px 80px',
        }}
      >
        {tiersConfig.sectionLabel && (
          <p
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: '12px',
              fontWeight: 400,
              color: 'rgba(1, 22, 39, 0.5)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            {tiersConfig.sectionLabel}
          </p>
        )}
        {tiersConfig.title && (
          <h2
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 'clamp(36px, 6vw, 80px)',
              fontWeight: 400,
              lineHeight: 0.95,
              color: '#011627',
              letterSpacing: '-0.03em',
              marginBottom: '8px',
            }}
          >
            {tiersConfig.title}
          </h2>
        )}
        <p
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: '16px',
            color: 'rgba(1, 22, 39, 0.6)',
          }}
        >
          Scalable solutions for every stage of business
        </p>
      </div>

      {/* Tier Rows */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {tiers.map((tier, i) => (
          <div
            key={tier.name}
            ref={(el) => { tierRefs.current[i] = el; }}
            style={{
              display: 'flex',
              flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
              gap: '60px',
              marginBottom: i < tiers.length - 1 ? '100px' : '0',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {/* Image */}
            <div
              className="tier-image-container"
              style={{
                width: '100%',
                maxWidth: '460px',
                flex: '0 0 auto',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '16px',
                boxShadow: '0px 8px 32px 0px rgba(1, 22, 39, 0.2)',
                opacity: 0,
              }}
            >
              {tier.image && (
                <img
                  src={tier.image}
                  alt={tier.name}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    aspectRatio: '4/3',
                    objectFit: 'cover',
                  }}
                />
              )}
            </div>

            {/* Text Content */}
            <div
              className="tier-text-content"
              style={{
                flex: '1 1 400px',
                minWidth: '300px',
                opacity: 0,
              }}
            >
              <p
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '12px',
                  fontWeight: 400,
                  color: '#F865B3',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                {tier.journeys}
              </p>
              <h3
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: 'clamp(28px, 4vw, 56px)',
                  fontWeight: 400,
                  lineHeight: 1,
                  color: '#011627',
                  marginBottom: '8px',
                  letterSpacing: '-0.02em',
                  ...(tier.name === 'Premium' ? { textShadow: '0 0 40px rgba(248, 101, 179, 0.2)' } : {}),
                }}
              >
                {tier.name}
              </h3>
              <p
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#011627',
                  marginBottom: '24px',
                }}
              >
                <span style={{ fontWeight: 400 }}>R{tier.price}</span>
                <span
                  style={{
                    fontFamily: '"Space Mono", monospace',
                    fontSize: '12px',
                    fontWeight: 400,
                    color: 'rgba(1, 22, 39, 0.5)',
                    marginLeft: '8px',
                    letterSpacing: '0.05em',
                  }}
                >
                  {tier.frequency}
                </span>
              </p>
              <p
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: 'rgba(1, 22, 39, 0.6)',
                  marginBottom: '28px',
                  maxWidth: '440px',
                }}
              >
                {tier.description}
              </p>

              {/* Amenities List */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                {tier.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    style={{
                      fontFamily: '"Space Mono", monospace',
                      fontSize: '12px',
                      fontWeight: 400,
                      lineHeight: 1.4,
                      color: 'rgba(1, 22, 39, 0.5)',
                      padding: '8px 0',
                      borderBottom: '1px solid rgba(1, 22, 39, 0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '12px',
                        height: '1px',
                        backgroundColor: 'rgba(1, 22, 39, 0.3)',
                        flexShrink: 0,
                      }}
                    />
                    {amenity}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              {tier.ctaText && (
                <a
                  href={tier.ctaHref || '#'}
                  onClick={(e) => {
                    if (!tier.ctaHref || tier.ctaHref === '#') e.preventDefault();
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
                    padding: '14px 36px',
                    borderRadius: '0px',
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
                  {tier.ctaText}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
