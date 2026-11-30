import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import Estimator from '@/components/Estimator';
import '@/components/estimator.css';

export const metadata = { title: 'Project cost estimator | Axion Creatives' };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="cost-hero">
          <div className="cost-hero-inner">
            <p className="cost-kicker">Estimator</p>
            <h1>Know your <em>starting price</em>.</h1>
            <p className="cost-lead">Choose what you need and get a starting price. Then request a quotation.</p>
          </div>
        </section>
        <section className="container section">
          <Estimator />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}