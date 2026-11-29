export function SiteHeader() {
  return (
    <header className="nav-wrap">
      <nav className="container nav">
        <a className="logo" href="/"><img src="/logo.png" alt="Axion Creatives Logo" /><span className="logo-text">Axion<span>Creatives</span></span></a>
        <div className="navlinks">
          <a href="/services">Services</a><a href="/estimate">Cost estimator</a><a href="/faq">FAQ</a><a href="/#works">Our work</a>
        </div>
        <div className="navcta"><a className="btn ghost" href="/client">Client login</a><a className="btn primary" href="/start">Start a project</a></div>
      </nav>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer><div className="container foot">
      <div><strong>Axion Creatives</strong><br />Ideas. Code. Real impact.</div>
      <div>apps.axion.creative@gmail.com<br />+91 77369 65095</div>
      <div>© 2026 Axion Creatives<br /><a href="/client">Client login</a></div>
    </div></footer>
  );
}