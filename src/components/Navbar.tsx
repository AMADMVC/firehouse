export function Navbar() {
  return (
    <header
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 50,
        width: 'max-content',
        maxWidth: 'calc(100vw - 32px)',
      }}
    >
      <nav
        aria-label="Primary"
        className="glass-pill"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          padding: '10px 22px',
          borderRadius: '9999px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.25)',
        }}
      >
        <a
          href="#top"
          aria-label="Frame Feature Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 700,
            fontSize: '14px',
            letterSpacing: '0.06em',
          }}
        >
          {/* Geometric F Mark */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="24" height="24" rx="6" fill="#FFFFFF" />
            <path
              d="M7 6H17V9H10.5V11.2H15.5V14.2H10.5V18H7V6Z"
              fill="#D20A15"
            />
          </svg>
          <span className="nav-brand-text">FRAME FEATURE</span>
        </a>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.1em',
          }}
        >
          <a href="#work" style={{ opacity: 0.9 }}>
            WORK
          </a>
          <a href="#services" style={{ opacity: 0.9 }}>
            SERVICES
          </a>
          <a href="#about" style={{ opacity: 0.9 }}>
            ABOUT
          </a>
          <a href="#contact" style={{ opacity: 0.9 }}>
            CONTACT
          </a>
        </div>
      </nav>
    </header>
  );
}
