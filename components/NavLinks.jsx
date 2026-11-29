// Shared by every page. Each item is a real page, so the menu works from anywhere.
export default function NavLinks() {
  return (
    <>
      <div className="navlinks">
        <a href="/work">Our work</a>

        <div className="dd">
          <a href="/services" className="dd-btn" aria-haspopup="true">Services <span aria-hidden="true">▾</span></a>
          <div className="dd-menu">
            <a href="/services/mobile-apps">Mobile apps</a>
            <a href="/services/websites">Websites and web apps</a>
            <a href="/services/business-software">Business software</a>
            <a href="/services" className="dd-all">View all services</a>
          </div>
        </div>

        <a href="/estimate">Pricing</a>

        <div className="dd">
          <button type="button" className="dd-btn" aria-haspopup="true">Company <span aria-hidden="true">▾</span></button>
          <div className="dd-menu">
            <a href="/about">About us</a>
            <a href="/process">Process and support</a>
            <a href="/engineering">Engineering</a>
            <a href="/faq">FAQ</a>
          </div>
        </div>
      </div>

      {/* Phones: two shortcuts + three-line menu button */}
      <div className="mquick">
        <a href="/work">Work</a>
        <a href="/estimate">Pricing</a>
      </div>
      <details className="mnav">
        <summary aria-label="Open menu"><span className="burger" /></summary>
        <div className="mnav-panel">
          <a className="mnav-cta" href="/start">Start a project</a>
          <a href="/work">Our work</a>
          <a href="/services">Services</a>
          <a href="/estimate">Pricing</a>
          <a href="/about">About us</a>
          <a href="/process">Process and support</a>
          <a href="/engineering">Engineering</a>
          <a href="/faq">FAQ</a>
          <a href="/client">Client login</a>
        </div>
      </details>
    </>
  );
}