export default function GreenFooter() {
  const footerStyle = {
    backgroundColor: '#2f855a',
    color: '#ffffff',
    padding: '24px 16px',
    marginTop: '40px',
  };

  const containerStyle = {
    maxWidth: '1100px',
    margin: '0 auto',
    textAlign: 'center',
    lineHeight: 1.4,
  };

  const titleStyle = {
    fontSize: '20px',
    fontWeight: 700,
    margin: 0,
  };

  const subtitleStyle = {
    fontSize: '14px',
    margin: '6px 0 0 0',
  };

  const linksStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '14px',
    flexWrap: 'wrap',
  };

  const linkStyle = {
    color: 'rgba(255,255,255,0.95)',
    textDecoration: 'none',
    fontSize: '14px',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <h2 style={titleStyle}>Protect the Environment</h2>
        <p style={subtitleStyle}>Together we make a cleaner, greener world.</p>

        <nav style={linksStyle} aria-label="Footer navigation">
          <a href="#about" style={linkStyle}>About</a>
          <a href="#projects" style={linkStyle}>Projects</a>
          <a href="#get-involved" style={linkStyle}>Get Involved</a>
          <a href="#contact" style={linkStyle}>Contact</a>
          <a href="#privacy" style={linkStyle}>Privacy Policy</a>
        </nav>

        <p style={{fontSize: '12px', marginTop: '16px', opacity: 0.9}}>
          © {new Date().getFullYear()} Green Initiative. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
