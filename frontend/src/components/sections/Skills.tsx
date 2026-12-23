export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">
        <div className="skills-heading">
          <p className="section-kicker">skills</p>
          <h2>what i work with</h2>
          <p>
            A practical toolkit for building dependable products from the first
            interface to the final API.
          </p>
        </div>

        <div className="skills-grid">
          <article className="skill-card">
            <p className="skill-number">01</p>
            <h3>frontend</h3>
            <ul>
              <li>React</li>
              <li>JavaScript</li>
              <li>Next.js</li>
              <li>TypeScript</li>
              <li>HTML &amp; CSS</li>
            </ul>
          </article>

          <article className="skill-card">
            <p className="skill-number">02</p>
            <h3>backend</h3>
            <ul>
              <li>Java</li>
              <li>Spring Boot</li>
              <li>REST APIs</li>
              <li>Security</li>
            </ul>
          </article>

          <article className="skill-card">
            <p className="skill-number">03</p>
            <h3>data &amp; tools</h3>
            <ul>
              <li>SQL</li>
              <li>Docker</li>
              <li>REST APIs</li>
              <li>Testing</li>
            </ul>
          </article>

          <article className="skill-card skill-card-ai">
            <p className="skill-number">04</p>
            <h3>AI environment</h3>
            <ul>
              <li>Claude</li>
              <li>Vercel</li>
              <li>Git</li>
              <li>GitHub</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
