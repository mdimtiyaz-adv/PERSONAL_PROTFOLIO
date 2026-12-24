import Image from "next/image";

type Event = {
  number: string;
  title: string;
  host: string;
  description: string;
  date: string;
  tone: string;
  certificate?: {
    href: string;
    preview: string;
    previewAlt: string;
    linkLabel: string;
  };
};

const ibmCertificate = {
  href: "/certificates/ibm-bob-day-certificate.pdf",
  preview: "/certificates/ibm-bob-day-preview.webp",
  previewAlt: "IBM Dev Day: Bob in Action certificate",
  linkLabel: "View IBM Bob Day Hackathon certificate PDF",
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
    certificate: {
      ...ibmCertificate,
      previewAlt:
        "IBM Dev Day certificate used temporarily as a Hack4 Impact preview",
      linkLabel:
        "Open the temporary IBM certificate PDF shown for Hack4 Impact",
    },
  },
  {
    number: "02",
    title: "IBM Bob Day Hackathon",
    host: "IBM community event",
    description:
      "A virtual hackathon exploring how IBM i and IBM Z can support future-ready critical systems.",
    date: "27-30 AUG 2026",
    tone: "event-tone-ibm",
    certificate: ibmCertificate,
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
            pressure.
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

                {event.certificate ? (
                  <a
                    className="event-card-visual event-card-certificate"
                    href={event.certificate.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={event.certificate.linkLabel}
                  >
                    <Image
                      src={event.certificate.preview}
                      alt={event.certificate.previewAlt}
                      fill
                      sizes="(max-width: 760px) 100vw, 45vw"
                    />
                  </a>
                ) : (
                  <div className="event-card-visual" aria-hidden="true" />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
