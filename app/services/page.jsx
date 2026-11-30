import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import CtaBand from '@/components/CtaBand';
import '@/components/services.css';

export const metadata = { title: 'Services | Axion Creatives' };

/* Edit these to match what you actually offer */
const services = [
  { title: 'Mobile apps', text: 'Apps for phones and tablets, designed around how your customers use them.', points: ['Android and iOS', 'App store submission', 'Updates and fixes'] },
  { title: 'Web applications', text: 'Browser-based tools that run your day-to-day work.', points: ['Dashboards and admin panels', 'User accounts', 'Third-party integrations'] },
  { title: 'Websites', text: 'Fast, responsive websites that explain what you do clearly.', points: ['Responsive layouts', 'Search-friendly structure', 'Easy content updates'] },
  { title: 'UI and UX design', text: 'Screens and flows planned before development starts.', points: ['Wireframes', 'Clickable prototypes', 'Design systems'] },
];

const steps = [
  ['Discover', 'We learn your goals, users and budget.'],
  ['Design', 'You review screens before we build them.'],
  ['Build', 'We develop in stages and share progress.'],
  ['Launch', 'We release, monitor and support the product.'],
];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="svc-hero">
          <div className="svc-hero-inner">
            <p className="svc-kicker">Services</p>
            <h1>From idea to <em>launch</em>.</h1>
            <p className="svc-lead">Design and development for products that need to work well and keep working.</p>
            <nav className="svc-jump" aria-label="Services on this page">
              {services.map((s, i) => <a key={s.title} href={`#service-${i + 1}`}>{s.title}</a>)}
            </nav>
          </div>
        </section>

        <section className="container section">
          <div className="sectionhead"><h2>What we do</h2></div>
          <div className="svc-grid">
            {services.map((s, i) => (
              <article className="svc-card" id={`service-${i + 1}`} key={s.title}>
                <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="container section">
          <div className="sectionhead"><h2>How a project runs</h2></div>
          <ol className="svc-steps">
            {steps.map(([t, d], i) => (
              <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}