"use client";

import { type FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { submitContact } from "@/services/api";
import type { ContactSubmissionRequest } from "@/types/api";

type SubmissionState = "idle" | "sending" | "success" | "error";

export default function BookingForm() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submissionPending = useRef(false);

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionPending.current) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const submission: ContactSubmissionRequest = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    submissionPending.current = true;
    setSubmissionState("sending");
    setErrorMessage("");

    try {
      const response = await submitContact(submission);
      if (!response.success) {
        throw new Error("The message could not be sent.");
      }

      form.reset();
      setSubmissionState("success");
    } catch (error) {
      setSubmissionState("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to send request",
      );
    } finally {
      submissionPending.current = false;
    }
  }

  return (
    <div className="booking-view">
      <p className="booking-kicker">SEND A MESSAGE</p>
      <h1>tell me a little about it.</h1>

      <form
        className="booking-form"
        onSubmit={submitBooking}
        aria-busy={submissionState === "sending"}
      >
        <label className="booking-field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>

        <label className="booking-field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>

        <label className="booking-field">
          <span>Subject</span>
          <input name="subject" type="text" required />
        </label>

        <label className="booking-field">
          <span>Message</span>
          <textarea name="message" rows={5} required />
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
            disabled={
              submissionState === "sending" || submissionState === "success"
            }
          >
            {submissionState === "sending"
              ? "sending..."
              : submissionState === "success"
                ? "message sent ✓"
                : submissionState === "error"
                  ? "try again"
                  : "send message"}
            <span aria-hidden="true">
              {submissionState === "success"
                ? "✓"
                : submissionState === "error"
                  ? "↻"
                  : "↗"}
            </span>
          </button>
        </div>

        <p
          className={`booking-status booking-status-${submissionState}`}
          aria-live="polite"
        >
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
