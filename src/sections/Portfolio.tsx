import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: '01',
    name: 'LuxeMarket SA',
    category: 'E-Commerce',
    services: ['Web Development', 'AI Automation', 'Social Media & Marketing'],
    description: 'Full-stack luxury goods marketplace with AI-powered product recommendations and automated WhatsApp order notifications.',
    results: [
      { label: 'Conversion Rate', value: '+340%' },
      { label: 'Monthly Revenue', value: 'R480K' },
      { label: 'Fulfilment Time', value: '−62%' },
    ],
    color: '#F865B3',
    tags: ['React', 'Node.js', 'WhatsApp API'],
    year: '2024',
  },
  {
    id: '02',
    name: 'PulseClinic Group',
    category: 'Healthcare SaaS',
    services: ['CRM Systems', 'AI Automation', 'Web Development'],
    description: 'Centralised patient management CRM with AI appointment scheduling, automated reminders, and multi-branch reporting dashboard.',
    results: [
      { label: 'No-show Rate', value: '−78%' },
      { label: 'Admin Hours Saved', value: '320/mo' },
      { label: 'Patient Satisfaction', value: '96%' },
    ],
    color: '#9CF6F6',
    tags: ['CRM', 'AI Scheduling', 'React'],
    year: '2024',
  },
  {
    id: '03',
    name: 'Varsity Loop',
    category: 'EdTech Platform',
    services: ['Web Development', 'Digital Marketing', 'Branding & Design'],
    description: 'Student-facing tutoring marketplace connecting university tutors with students, with automated payout and review systems.',
    results: [
      { label: 'Active Users', value: '8,200+' },
      { label: 'Bookings/Month', value: '1,400' },
      { label: 'Platform Uptime', value: '99.9%' },
    ],
    color: '#F865B3',
    tags: ['Next.js', 'Stripe', 'Postgres'],
    year: '2025',
  },
  {
    id: '04',
    name: 'Stonewall Properties',
    category: 'Real Estate',
    services: ['Web Development', 'SEO & Analytics', 'Social Media & Marketing'],
    description: 'Property listing website with advanced search filters, virtual tour integration, and automated lead scoring pipeline.',
    results: [
      { label: 'Organic Traffic', value: '+520%' },
      { label: 'Lead Quality Score', value: '+85%' },
      { label: 'Cost per Lead', value: '−44%' },
    ],
    color: '#9CF6F6',
    tags: ['SEO', 'Property API', 'CRM'],
    year: '2025',
  },
  {
    id: '05',
    name: 'AfriFreight Hub',
    category: 'Logistics Tech',
    services: ['AI Automation', 'CRM Systems', 'Data Analytics'],
    description: 'Cross-border freight management platform with AI-based route optimisation, customs documentation, and live tracking dashboard.',
    results: [
      { label: 'Route Savings', value: 'R1.2M/yr' },
      { label: 'Shipment Accuracy', value: '99.4%' },
      { label: 'Processing Time', value: '−55%' },
    ],
    color: '#F865B3',
    tags: ['AI', 'Logistics API', 'Analytics'],
    year: '2025',
  },
  {
    id: '06',
    name: 'Nkosi Collective',
    category: 'Creative Agency',
    services: ['Branding & Design', 'Social Media & Marketing', 'Web Development'],
    description: 'Full brand identity overhaul for a Johannesburg creative collective — logo, design system, website and a 90-day growth campaign.',
    results: [
      { label: 'Instagram Followers', value: '+12K' },
      { label: 'Brand Recall', value: '+67%' },
      { label: 'Campaign ROAS', value: '4.8×' },
    ],
    color: '#9CF6F6',
    tags: ['Branding', 'Figma', 'Ads'],
    year: '2026',
  },
];

const PLACEHOLDER_COLORS = [
  'linear-gradient(135deg, #0a2540 0%, #0e3a5c 50%, #0a2540 100%)',
  'linear-gradient(135deg, #1a0a2e 0%, #2d1054 50%, #1a0a2e 100%)',
  'linear-gradient(135deg, #0a1f0a 0%, #0e3a1e 50%, #0a1f0a 100%)',
  'linear-gradient(135deg, #2a0a18 0%, #4a1030 50%, #2a0a18 100%)',
  'linear-gradient(135deg, #0a1a2e 0%, #103050 50%, #0a1a2e 100%)',
  'linear-gradient(135deg, #1a1a0a 0%, #2e2a0e 50%, #1a1a0a 100%)',
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(card,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        delay: (index % 3) * 0.12,
      }
    );
  }, [index]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: '#061f33',
        border: `1px solid ${hovered ? project.color + '50' : 'rgba(216,226,220,0.07)'}`,
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.35s ease, transform 0.35s ease, box-shadow 0.35s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px ${project.color}20` : '0 4px 24px rgba(0,0,0,0.2)',
      }}
    >
      {/* Visual placeholder */}
      <div style={{
        height: '200px',
        background: PLACEHOLDER_COLORS[index % PLACEHOLDER_COLORS.length],
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }} />
        {/* Center icon */}
        <div style={{
          width: '64px', height: '64px',
          border: `1px solid ${project.color}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', zIndex: 1,
          transition: 'border-color 0.3s ease, transform 0.3s ease',
          transform: hovered ? 'scale(1.1) rotate(45deg)' : 'rotate(45deg)',
        }}>
          <div style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: '18px',
            fontWeight: 700,
            color: project.color,
            transform: 'rotate(-45deg)',
            letterSpacing: '-0.02em',
          }}>
            {project.id}
          </div>
        </div>
        {/* Year badge */}
        <div style={{
          position: 'absolute', top: '16px', right: '16px',
          fontFamily: '"Space Mono", monospace', fontSize: '10px',
          color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em',
        }}>
          {project.year}
        </div>
        {/* Category badge */}
        <div style={{
          position: 'absolute', top: '16px', left: '16px',
          fontFamily: '"Space Mono", monospace', fontSize: '10px',
          color: project.color, letterSpacing: '0.08em',
          textTransform: 'uppercase',
          backgroundColor: `${project.color}15`,
          padding: '4px 10px',
          border: `1px solid ${project.color}30`,
        }}>
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '28px' }}>
        <h3 style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: '22px', fontWeight: 400,
          color: '#D8E2DC', marginBottom: '10px',
          letterSpacing: '-0.01em',
        }}>
          {project.name}
        </h3>
        <p style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: '13px', lineHeight: 1.7,
          color: 'rgba(216,226,220,0.5)',
          marginBottom: '20px',
        }}>
          {project.description}
        </p>

        {/* Services */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {project.services.map((s) => (
            <span key={s} style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: '9px', letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'rgba(216,226,220,0.35)',
              border: '1px solid rgba(216,226,220,0.1)',
              padding: '3px 8px',
            }}>
              {s}
            </span>
          ))}
        </div>

        {/* Results */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          backgroundColor: 'rgba(216,226,220,0.06)',
          borderTop: '1px solid rgba(216,226,220,0.06)',
          marginTop: '4px',
        }}>
          {project.results.map((r, i) => (
            <div key={i} style={{
              padding: '14px 12px',
              backgroundColor: '#061f33',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '18px', fontWeight: 500,
                color: project.color,
                letterSpacing: '-0.02em', marginBottom: '4px',
              }}>
                {r.value}
              </p>
              <p style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: '9px', letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'rgba(216,226,220,0.3)',
              }}>
                {r.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      }
    );
  }, []);

  return (
    <section id="portfolio" style={{ backgroundColor: '#011627', padding: '120px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: '80px' }}>
          <p style={{
            fontFamily: '"Space Mono", monospace', fontSize: '11px',
            color: '#F865B3', letterSpacing: '0.15em', textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            06 / Portfolio
          </p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
            <h2 style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontWeight: 400, color: '#D8E2DC',
              letterSpacing: '-0.03em', lineHeight: 1,
            }}>
              Work that<br />
              <span style={{ color: '#9CF6F6' }}>speaks results.</span>
            </h2>
            <p style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '15px', lineHeight: 1.7,
              color: 'rgba(216,226,220,0.45)',
              maxWidth: '360px',
            }}>
              Real projects. Real clients. Measurable outcomes — across industries, sizes, and budgets.
            </p>
          </div>
          {/* Divider */}
          <div style={{ height: '1px', backgroundColor: 'rgba(216,226,220,0.07)', marginTop: '48px' }} />
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '2px',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <div style={{ textAlign: 'center', marginTop: '64px' }}>
          <p style={{
            fontFamily: '"Space Mono", monospace', fontSize: '11px',
            color: 'rgba(216,226,220,0.2)', letterSpacing: '0.06em',
          }}>
            Client names are representative. Full case studies available under NDA upon request.
          </p>
        </div>
      </div>
    </section>
  );
}
