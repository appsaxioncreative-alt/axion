export default function CtaBand({ title = 'Have an idea? Let’s build it.', text = 'Tell us what you want to create. We will build it, launch it and stay with you after.' }) {
  return (
    <section className="container section">
      <div className="cta">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          <a className="btn primary" href="/start">Start a project</a>
          <a className="btn" href="/estimate">Get a price estimate</a>
        </div>
      </div>
    </section>
  );
}