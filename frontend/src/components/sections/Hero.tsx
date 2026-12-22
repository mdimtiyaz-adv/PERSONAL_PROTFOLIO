export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-landscape" aria-hidden="true">
        <img src="/valley-day.png" alt="" />
      </div>

      <div className="hero-copy">
        <p className="eyebrow">Engineer &amp; Designer</p>
        <h1>
          hey, i&apos;m <span>imtiyaz ansari.</span>
        </h1>
        <p className="hero-description">
          I build thoughtful digital products and websites that feel clear,
          fast, and made with care.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            see my work
            <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-secondary" href="#contact">
            let&apos;s talk
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
