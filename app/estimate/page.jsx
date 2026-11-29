import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import Estimator from '@/components/Estimator';
export const metadata = { title: 'Project cost estimator | Axion Creatives' };

export default function Page() {
  return (<>
    <SiteHeader />
    <main className="container section">
      <div className="sectionhead"><h1>Project cost estimator</h1><p>Choose what you need and get a starting price. Then request a quotation.</p></div>
      <Estimator />
    </main>
    <SiteFooter />
  </>);
}