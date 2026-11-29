import NavLinks from './NavLinks';

export function SiteHeader() {
  return (
    <header className="nav-wrap">
      <nav className="container nav">
        <a className="logo" href="/"><img src="/logo.png" alt="Axion Creatives Logo" /><span className="logo-text">Axion<span>Creatives</span></span></a>
        <NavLinks />
        <div className="navcta"><a className="btn ghost" href="/client">Client login</a><a className="btn primary" href="/start">Start a project</a></div>
      </nav>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="container">
        <div className="sf-grid">
          <div className="sf-brand">
            <strong>Axion Creatives</strong>
            <p>Ideas. Code. Real impact.<br />Built right. Supported always.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="/work">Our work</a>
            <a href="/services">Services</a>
            <a href="/estimate">Pricing</a>
            <a href="/start">Start a project</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/process">Process and support</a>
            <a href="/engineering">Engineering</a>
            <a href="/faq">FAQ</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:apps.axion.creative@gmail.com">apps.axion.creative@gmail.com</a>
            <a href="tel:+917736965095">+91 77369 65095</a>
            <a href="/client">Client login</a>
          </div>
        </div>
        <div className="sf-bottom">© 2026 Axion Creatives. All rights reserved.</div>
      </div>
    </footer>
  );
}