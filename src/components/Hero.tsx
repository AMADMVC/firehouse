import { HeroCanvas } from './HeroCanvas';

export function Hero() {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        minHeight: '640px',
        overflow: 'hidden',
        backgroundColor: '#0e0e11',
      }}
    >
      <HeroCanvas />

      {/* Subtle bottom-left gradient scrim for guaranteed text legibility */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 62% 38%, rgba(255, 255, 255, 0.08) 0%, rgba(14, 14, 17, 0.4) 55%, rgba(14, 14, 17, 0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Bottom-Left Hero Copy */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          paddingBottom: '48px',
          pointerEvents: 'none',
        }}
      >
        <div style={{ maxWidth: '580px', pointerEvents: 'auto' }}>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: '12px',
              textShadow: '0 2px 10px rgba(0,0,0,0.25)',
            }}
          >
            FRAME FEATURE • FOUNDER-LED STUDIO
          </p>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.8vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              marginBottom: '14px',
              textShadow: '0 4px 24px rgba(0, 0, 0, 0.3)',
            }}
          >
            We Build High-Converting Websites &amp; Digital Experiences for Brands That Want to Stand Out.
          </h1>

          <p
            style={{
              maxWidth: '380px',
              fontSize: '16px',
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.92)',
              marginBottom: '20px',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.25)',
            }}
          >
            Helping startups and businesses turn visitors into clients with fast, custom design and development.
          </p>

          {/* Trust Line / Metrics Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '24px',
            }}
          >
            {[
              '[X]+ Projects Delivered',
              '[X]+ Clients Served',
              '[X] Years Experience',
            ].map((metric) => (
              <span
                key={metric}
                className="glass-pill"
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  color: '#FFFFFF',
                }}
              >
                {metric}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              href="#contact"
              className="cta-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                color: '#B50812',
                fontWeight: 700,
                fontSize: '15px',
                padding: '14px 26px',
                borderRadius: '9999px',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.25)',
              }}
            >
              Book a Free Consultation →
            </a>
            <a
              href="#work"
              className="glass-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: '15px',
                padding: '14px 26px',
                borderRadius: '9999px',
                border: '1px solid rgba(255, 255, 255, 0.45)',
              }}
            >
              View Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
