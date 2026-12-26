export default function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-inner">
        <div className="education-heading">
          <p className="section-kicker">education</p>
          <h2>academic journey</h2>
        </div>

        <div className="education-grid">
          <article className="education-card">
            <p className="education-number">01</p>
            <p className="education-status">academic qualification completed</p>
            <h3>Higher Secondary Education (2024-2026)</h3>
            <p className="education-detail">Grade 12</p>
            <p className="education-school">Arniko Secondary School</p>
            <p className="education-gpa">GPA: 3.81</p>
          </article>

          <article className="education-card">
            <p className="education-number">02</p>
            <p className="education-status">academic qualification completed</p>
            <h3>Secondary Education (2024)</h3>
            <p className="education-detail">Grade 10</p>
            <p className="education-school">Shree Secondary School </p>
            <p className="education-gpa">GPA: 3.44</p>
          </article>
        </div>
      </div>
    </section>
  );
}
