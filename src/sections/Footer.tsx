import { footerConfig } from '../config';

export default function Footer() {
  const hasFooterContent =
    footerConfig.ageGateText ||
    footerConfig.brandName ||
    footerConfig.brandTaglineLines.length > 0 ||
    footerConfig.columns.length > 0 ||
    footerConfig.copyright;

  if (!hasFooterContent) {
    return null;
  }

  return (
    <footer
      id="footer"
      style={{
        backgroundColor: '#D8E2DC',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid rgba(1, 22, 39, 0.1)',
      }}
    >
      {/* CTA Area */}
      <div
        style={{
          textAlign: 'center',
          padding: '100px 24px 80px',
          backgroundColor: '#011627',
        }}
      >
        {footerConfig.ageGateText && (
          <>
            <p
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: '12px',
                fontWeight: 400,
                color: '#F865B3',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '24px',
              }}
            >
              READY TO TRANSFORM?
            </p>
            <p
              style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 'clamp(36px, 6vw, 72px)',
                fontWeight: 400,
                fontStyle: 'normal',
                color: '#D8E2DC',
                lineHeight: 1.1,
                maxWidth: '600px',
                margin: '0 auto 32px',
                textWrap: 'balance',
                letterSpacing: '-0.02em',
              }}
            >
              {footerConfig.ageGateText}
            </p>
            <a
              href="mailto:info@omegaelz.com?subject=Project%20Inquiry"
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
                padding: '16px 40px',
                borderRadius: '0px',
                transition: 'all 0.3s ease',
                marginBottom: '48px',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = '#9CF6F6';
                el.style.boxShadow = '0 0 40px rgba(156, 246, 246, 0.4)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = '#F865B3';
                el.style.boxShadow = 'none';
              }}
            >
              Start a Project
            </a>
            <div
              style={{
                display: 'flex',
                gap: '48px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <a
                href="tel:+27707579866"
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '12px',
                  color: 'rgba(216, 226, 220, 0.5)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#F865B3'; }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = 'rgba(216, 226, 220, 0.5)'; }}
              >
                +27 70 757 9866
              </a>
              <a
                href="mailto:info@omegaelz.com"
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '12px',
                  color: 'rgba(216, 226, 220, 0.5)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#9CF6F6'; }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = 'rgba(216, 226, 220, 0.5)'; }}
              >
                info@omegaelz.com
              </a>
              <a
                href="https://omegaelz.com"
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '12px',
                  color: 'rgba(216, 226, 220, 0.5)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#F865B3'; }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = 'rgba(216, 226, 220, 0.5)'; }}
              >
                omegaelz.com
              </a>
            </div>
          </>
        )}
      </div>

      {/* Footer Columns */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '60px 24px 40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
        }}
      >
        {/* Brand Column */}
        <div>
          {footerConfig.brandName && (
            <p
              style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                color: '#011627',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '4px',
              }}
            >
              {footerConfig.brandName}
            </p>
          )}
          {footerConfig.brandTaglineLines.length > 0 && (
            <p
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: '12px',
                fontWeight: 400,
                lineHeight: 1.6,
                color: 'rgba(1, 22, 39, 0.5)',
              }}
            >
              {footerConfig.brandTaglineLines.map((line, index) => (
                <span key={`${line}-${index}`}>
                  {line}
                  {index < footerConfig.brandTaglineLines.length - 1 && <br />}
                </span>
              ))}
            </p>
          )}
        </div>

        {footerConfig.columns.map((column) => (
          <div key={column.heading}>
            <p
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: '11px',
                fontWeight: 400,
                color: 'rgba(1, 22, 39, 0.4)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              {column.heading}
            </p>
            {column.links.map((item) => (
              <a
                key={`${column.heading}-${item.label}`}
                href={item.href}
                onClick={(e) => {
                  if (!item.href || item.href === '#') e.preventDefault();
                }}
                style={{
                  display: 'block',
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '12px',
                  fontWeight: 400,
                  color: 'rgba(1, 22, 39, 0.6)',
                  textDecoration: 'none',
                  marginBottom: '10px',
                  transition: 'color 0.2s ease',
                  lineHeight: 2.2,
                }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#F865B3'; }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = 'rgba(1, 22, 39, 0.6)'; }}
              >
                {item.label}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: '1px solid rgba(1, 22, 39, 0.1)',
          marginTop: '40px',
          padding: '20px 24px',
          textAlign: 'center',
        }}
      >
        {footerConfig.copyright && (
          <p
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: '11px',
              fontWeight: 400,
              color: 'rgba(1, 22, 39, 0.4)',
              letterSpacing: '0.02em',
            }}
          >
            {footerConfig.copyright}
          </p>
        )}
      </div>
    </footer>
  );
}
