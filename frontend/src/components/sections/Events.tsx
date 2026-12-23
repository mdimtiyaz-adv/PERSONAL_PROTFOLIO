type Event = {
  number: string;
  title: string;
  host: string;
  description: string;
  date: string;
  tone: string;
};

const events: Event[] = [
  {
    number: "01",
    title: "Hack4 Impact 2.0",
    host: "Hackathon",
    description:
      "A collaborative build sprint focused on turning meaningful ideas into practical digital impact.",
    date: "2024",
    tone: "event-tone-impact",
  },
  {
    number: "02",
    title: "IBM Bob Day Hackathon",
    host: "IBM community event",
    description:
      "A fast-paced product challenge exploring thoughtful solutions, teamwork, and emerging technology.",
    date: "2024",
    tone: "event-tone-ibm",
  },
];

export default function Events() {
  return (
    <section className="events-section" id="events">
      <div className="events-inner">
        <div className="events-heading">
          <h2>events, challenges, and shipped ideas.</h2>
          <p>
            A few spaces where I collaborated, experimented, and built under
            pressure. Certificates and proof of participation can be added to
            each card when the final links are ready.
          </p>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <article className={`event-card ${event.tone}`} key={event.title}>
              <div className="event-card-topline">
                <span>{event.number}</span>
                <span>{event.host}</span>
              </div>

              <div className="event-card-body">
                <div>
                  <p className="event-date">{event.date}</p>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>

                <div className="event-card-visual" aria-hidden="true">
                  <span>certificate</span>
                </div>
              </div>

              <div className="event-certificate-bar">
                <span className="event-certificate-label">certificate</span>
                <span className="event-certificate-status" aria-disabled="true">
                  Add certificate ↗
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
