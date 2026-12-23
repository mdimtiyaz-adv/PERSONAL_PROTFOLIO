"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";

type SubmissionState = "idle" | "sending" | "success" | "error";

export default function BookingForm() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const address = String(formData.get("address") ?? "");
    const number = String(formData.get("number") ?? "");

    setSubmissionState("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, address, number }),
      });

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(errorPayload?.error ?? "Unable to send request");
      }

      event.currentTarget.reset();
      setSubmissionState("success");
    } catch (error) {
      setSubmissionState("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to send request",
      );
    }
  }

  return (
    <div className="booking-view">
      <p className="booking-kicker">BOOK A CALL</p>
      <h1>tell me a little about it.</h1>

      <form className="booking-form" onSubmit={submitBooking}>
        <label className="booking-field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>

        <label className="booking-field">
          <span>Address</span>
          <input
            name="address"
            type="text"
            autoComplete="street-address"
            required
          />
        </label>

        <label className="booking-field">
          <span>Number</span>
          <input name="number" type="tel" autoComplete="tel" required />
        </label>

        <div className="booking-form-actions">
          <Link
            className="button contact-button contact-button-secondary"
            href="/#contact"
          >
            <span aria-hidden="true">←</span> back to contact
          </Link>
          <button
            className="button contact-button contact-button-primary"
            type="submit"
            disabled={submissionState === "sending" || submissionState === "success"}
          >
            {submissionState === "sending"
              ? "sending..."
              : submissionState === "success"
                ? "request sent ✓"
                : submissionState === "error"
                  ? "try again"
                  : "send request"}
            <span aria-hidden="true">
              {submissionState === "success" ? "✓" : submissionState === "error" ? "↻" : "↗"}
            </span>
          </button>
        </div>

        <p className={`booking-status booking-status-${submissionState}`} aria-live="polite">
          {submissionState === "success"
            ? "Thanks — your request was sent successfully."
            : submissionState === "error"
              ? errorMessage
              : ""}
        </p>
      </form>
    </div>
  );
}
