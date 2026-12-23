import Image from "next/image";
import BookingForm from "@/components/sections/BookingForm";

export default function BookPage() {
  return (
    <main className="booking-page">
      <div className="contact-landscape" aria-hidden="true">
        <Image src="/valley-day.png" alt="" fill sizes="100vw" />
      </div>

      <div className="booking-page-inner">
        <div className="contact-card is-booking-open">
          <BookingForm />
        </div>
      </div>
    </main>
  );
}
