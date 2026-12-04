"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/actions";

export default function ContactForm({ subject }: { subject: string }) {
  const [state, action, pending] = useActionState(sendMessage, { ok: false, message: "" });
  if (state.ok)
    return (
      <p className="note" role="status">
        {state.message}
      </p>
    );
  return (
    <form action={action} className="form">
      <div className="form__row">
        <label className="field">
          Name
          <input name="name" required autoComplete="name" maxLength={80} />
        </label>
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className="field">
        Subject
        <input name="subject" defaultValue={subject} maxLength={120} />
      </label>
      <label className="field">
        Message
        <textarea name="message" required maxLength={3000} />
      </label>
      {/* hidden from people; catches simple bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
      {state.message && (
        <p className="note note--error" role="alert">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn" disabled={pending}>
        Send message
      </button>
    </form>
  );
}
