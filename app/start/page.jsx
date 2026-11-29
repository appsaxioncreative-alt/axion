import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import ProjectForm from '@/components/ProjectForm';
import styles from './start.module.css';

export const metadata = { title: 'Start a project | Axion Creatives' };

const steps = [
  ['You send the idea', 'A few lines is enough. We will ask the rest.'],
  ['We reply in 1 to 2 working days', 'With questions, and a suggested approach.'],
  ['We talk, then quote', 'A short call, then a clear timeline and price.'],
];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className={styles.wrap}>
        <div className={styles.grid}>
          <section className={styles.left}>
            <h1>Tell us what you want to build.</h1>
            <p className={styles.lead}>
              Share a few details and we will come back with questions, a realistic timeline and a clear quote.
            </p>

            <ol className={styles.steps}>
              {steps.map(([t, d], i) => (
                <li key={t}><span>{i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>
              ))}
            </ol>

            <div className={styles.contact}>
              <p>Prefer to talk first?</p>
              <a href="mailto:apps.axion.creative@gmail.com">apps.axion.creative@gmail.com</a>
              <a href="tel:+917736965095">+91 77369 65095</a>
              <a className={styles.est} href="/estimate">Want a price first? Try the cost estimator</a>
            </div>
          </section>

          <section className={styles.right}>
            <div className={styles.formcard}>
              <h2>Project details</h2>
              <p className={styles.sub}>Free first conversation. NDA on request.</p>
              <ProjectForm />
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}