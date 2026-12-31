import React, { useState } from 'react';
import { Reveal } from './Reveal';

const sectionStyle: React.CSSProperties = {
  padding: '88px 0',
  borderTop: '1px solid rgba(255,255,255,0.08)',
};

const cardStyle: React.CSSProperties = {
  background: '#141418',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '16px',
  padding: '28px',
};

const eyebrowStyle: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: '#ff4d58',
  marginBottom: '10px',
};

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(28px, 3vw, 38px)',
  fontWeight: 700,
  lineHeight: 1.18,
  marginBottom: '16px',
};

export function LandingSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  const faqs = [
    {
      q: 'How much does a typical website project cost?',
      a: 'Projects are scoped around your business goals. Most custom marketing sites and web apps start at [X] and include strategy, design, development, and launch support.',
    },
    {
      q: 'What is the typical timeline from kickoff to launch?',
      a: 'Most high-converting websites launch in 3–5 weeks. Complex web applications or custom integrations take 6–8 weeks with weekly milestone check-ins.',
    },
    {
      q: 'How are payments structured?',
      a: 'We keep it simple and transparent: 40% to reserve your slot and start discovery, 30% upon design approval, and 30% at final launch.',
    },
    {
      q: 'How many revisions are included?',
      a: 'Every phase includes dedicated review rounds so you never feel rushed. We iterate until the messaging, visuals, and interactions feel right.',
    },
    {
      q: 'Do you provide post-launch support?',
      a: 'Yes. Every launch includes 30 days of complimentary bug-fix and performance support, plus optional ongoing retainers for new features and CRO.',
    },
  ];

  return (
    <div style={{ backgroundColor: '#0c0c0e', color: '#ffffff' }}>
      {/* 1. About the Founder */}
      <section id="about" style={sectionStyle}>
        <Reveal>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          <div>
            <img
              src="/frames/center.webp"
              alt="Founder of Frame Feature"
              width={1280}
              height={720}
              loading="lazy"
              style={{
                width: '100%',
                maxWidth: '420px',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'block',
              }}
            />
          </div>
          <div>
            <p style={eyebrowStyle}>01 • ABOUT THE FOUNDER</p>
            <h2 style={headingStyle}>
              Direct founder-led execution—no agency layers, no handoffs.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.78)', marginBottom: '16px' }}>
              I started Frame Feature to bridge the gap between sharp visual storytelling and measurable business conversion. When you work with us, you work directly with the person designing, engineering, and shipping your product.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.78)' }}>
              With [X] years of experience building for startups and growth-stage brands, our mission is simple: build fast, memorable digital experiences that earn trust in the first 5 seconds.
            </p>
          </div>
        </div>
        </Reveal>
      </section>

      {/* 2. Services */}
      <section id="services" style={sectionStyle}>
        <div className="container">
          <p style={eyebrowStyle}>02 • SERVICES</p>
          <h2 style={headingStyle}>Built to solve real growth bottlenecks.</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
              marginTop: '32px',
            }}
          >
            {[
              {
                title: 'Conversion-First Websites',
                desc: 'For startups & B2B brands whose current site fails to explain what they do. We clarify your positioning and build a fast, custom site that books calls.',
              },
              {
                title: 'Interactive Product Experiences',
                desc: 'For SaaS & consumer brands that want to stand out. Custom WebGL, canvas, and micro-interactions engineered for 60fps performance.',
              },
              {
                title: 'Full-Stack Web Apps & Landing Systems',
                desc: 'For teams needing scalable React/TypeScript frontends, CMS workflows, and clean component systems that your team can ship on.',
              },
            ].map((s) => (
              <div key={s.title} style={cardStyle}>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
                  {s.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.74)', fontSize: '15px', marginBottom: '12px' }}>{s.desc}</p>
                <a href="#work" style={{ fontSize: '13px', fontWeight: 600, color: '#ff4d58' }}>
                  See related work →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Portfolio / Case Studies */}
      <section id="work" style={sectionStyle}>
        <div className="container">
          <p style={eyebrowStyle}>03 • CASE STUDIES</p>
          <h2 style={headingStyle}>Selected work &amp; measurable outcomes.</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px',
              marginTop: '32px',
            }}
          >
            {[
              {
                client: '[Client Name A]',
                problem: 'High bounce rate and unclear value proposition on legacy landing page.',
                solution: 'Rebuilt messaging hierarchy, custom interactive hero, and streamlined booking flow.',
                result: '+[X]% increase in qualified demo requests within 60 days.',
              },
              {
                client: '[Client Name B]',
                problem: 'Slow, template-heavy site hurting brand credibility with enterprise buyers.',
                solution: 'Engineered a custom React/Vite architecture with sub-second load times.',
                result: '[X]s faster page load & [X]% lift in enterprise inquiries.',
              },
            ].map((c) => (
              <div key={c.client} style={cardStyle}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#ff4d58', marginBottom: '8px' }}>
                  {c.client}
                </div>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', marginBottom: '8px' }}>
                  <strong>Problem:</strong> {c.problem}
                </p>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', marginBottom: '12px' }}>
                  <strong>Solution:</strong> {c.solution}
                </p>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    background: 'rgba(210, 10, 21, 0.16)',
                    border: '1px solid rgba(255, 77, 88, 0.35)',
                    fontSize: '14px',
                    fontWeight: 600,
                  }}
                >
                  Result: {c.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section style={sectionStyle}>
        <div className="container">
          <p style={eyebrowStyle}>04 • TESTIMONIALS</p>
          <h2 style={headingStyle}>Trusted by founders who care about craft.</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              marginTop: '32px',
            }}
          >
            {[
              {
                quote:
                  '"Frame Feature rebuilt our entire web presence in 4 weeks. Our inbound conversion rate doubled in the first month."',
                author: '[Founder Name], CEO at [Company]',
              },
              {
                quote:
                  '"Zero fluff, fast communication, and engineering quality that our internal team loved inheriting."',
                author: '[VP Marketing Name], [Company]',
              },
            ].map((t) => (
              <blockquote key={t.author} style={cardStyle}>
                <p style={{ fontSize: '16px', lineHeight: 1.6, marginBottom: '14px' }}>{t.quote}</p>
                <footer style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
                  — {t.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section style={sectionStyle}>
        <div className="container">
          <p style={eyebrowStyle}>05 • PROCESS</p>
          <h2 style={headingStyle}>A clear 5-step path from discovery to launch.</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '16px',
              marginTop: '32px',
            }}
          >
            {[
              ['01', 'Discovery', 'Audit your offer, audience, and conversion goals.'],
              ['02', 'Positioning', 'Sharpen headline, proof, and page architecture.'],
              ['03', 'Design', 'High-contrast UI and interactive motion prototypes.'],
              ['04', 'Build', 'Clean, fast React/TypeScript implementation.'],
              ['05', 'Launch & Support', 'QA, analytics setup, and 30-day post-launch care.'],
            ].map(([num, title, desc]) => (
              <div key={num} style={cardStyle}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#ff4d58', marginBottom: '6px' }}>
                  STEP {num}
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>{title}</h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.72)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Social Proof */}
      <section style={sectionStyle}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={eyebrowStyle}>06 • SOCIAL PROOF</p>
          <h2 style={headingStyle}>Brands &amp; teams we&apos;ve partnered with</h2>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '16px',
              marginTop: '28px',
            }}
          >
            {['[Partner Logo 1]', '[Partner Logo 2]', '[Partner Logo 3]', '[Partner Logo 4]', '[Partner Logo 5]'].map(
              (logo) => (
                <div
                  key={logo}
                  style={{
                    padding: '16px 28px',
                    borderRadius: '12px',
                    background: '#141418',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.6)',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  {logo}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section style={sectionStyle}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <p style={eyebrowStyle}>07 • FAQ</p>
          <h2 style={headingStyle}>Common questions, answered upfront.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '28px' }}>
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} style={cardStyle}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      color: '#ffffff',
                      fontSize: '16px',
                      fontWeight: 600,
                      textAlign: 'left',
                    }}
                  >
                    <span>{item.q}</span>
                    <span style={{ color: '#ff4d58', fontSize: '20px' }}>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p style={{ marginTop: '12px', color: 'rgba(255,255,255,0.75)', fontSize: '15px' }}>
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Contact */}
      <section id="contact" style={sectionStyle}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '36px',
          }}
        >
          <div>
            <p style={eyebrowStyle}>08 • CONTACT</p>
            <h2 style={headingStyle}>Ready to build something that converts?</h2>
            <p style={{ color: 'rgba(255,255,255,0.76)', marginBottom: '24px' }}>
              Book a free 20-minute consultation or send your project details. You&apos;ll hear back directly from the founder within 24 hours.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href="https://wa.me/0000000000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '12px 20px',
                  borderRadius: '9999px',
                  background: '#25D366',
                  color: '#0c0c0e',
                  fontWeight: 700,
                  fontSize: '14px',
                }}
              >
                Chat on WhatsApp
              </a>
              <a
                href="mailto:hello@framefeature.com"
                style={{
                  padding: '12px 20px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.25)',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                hello@framefeature.com
              </a>
            </div>
          </div>

          <form
            // @ts-expect-error WebMCP form attributes
            toolname="book_consultation"
            tooldescription="Submit a project inquiry or book a free consultation with Frame Feature."
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <input
              type="text"
              required
              placeholder="Your Name"
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.16)',
                background: '#0c0c0e',
                color: '#ffffff',
                fontSize: '14px',
              }}
            />
            <input
              type="email"
              required
              placeholder="Work Email"
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.16)',
                background: '#0c0c0e',
                color: '#ffffff',
                fontSize: '14px',
              }}
            />
            <textarea
              rows={4}
              required
              placeholder="Tell us about your project, timeline, and goals..."
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.16)',
                background: '#0c0c0e',
                color: '#ffffff',
                fontSize: '14px',
                resize: 'vertical',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '14px 20px',
                borderRadius: '9999px',
                background: '#d20a15',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '15px',
              }}
            >
              {submitted ? 'Message Sent ✓' : 'Send Project Inquiry →'}
            </button>
          </form>
        </div>
      </section>

      {/* 9. Legal & Transparency Footer */}
      <footer
        style={{
          padding: '40px 0',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          fontSize: '13px',
          color: 'rgba(255,255,255,0.6)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div>
            © {new Date().getFullYear()} Frame Feature. All rights reserved. • GST/Reg: [Registration ID]
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#refund">Refund Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
