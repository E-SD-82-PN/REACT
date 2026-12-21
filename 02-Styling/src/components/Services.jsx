const Services = () => {
  return (
    <section id="services" className="services">
      <h2 className="section-title">Our Services</h2>
      <div className="services__grid">
        <article className="card">
          <h3 className="card__title">Web Design</h3>
          <p>Clean, responsive layouts that look great on every device.</p>
        </article>
        <article className="card">
          <h3 className="card__title">Development</h3>
          <p>Reliable front-end apps built with React.</p>
        </article>
        <article className="card" style={{ borderTop: '4px solid #f59e0b' }}>
          <h3 className="card__title">Consulting</h3>
          <p>Advice on architecture, performance and best practices.</p>
        </article>
      </div>
    </section>
  );
};

export default Services;
