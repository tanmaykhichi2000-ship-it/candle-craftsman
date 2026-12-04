"use client";

import { useActionState } from "react";
import { submitReview } from "@/app/actions";

export default function ReviewForm({ product }: { product: string }) {
  const [state, action, pending] = useActionState(submitReview, { ok: false, message: "" });
  if (state.ok)
    return (
      <p className="note" role="status">
        {state.message}
      </p>
    );
  return (
    <form action={action} className="form">
      <input type="hidden" name="product" value={product} />
      <label className="field">
        Rating
        <select name="rating" required defaultValue="">
          <option value="" disabled>
            Choose
          </option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} out of 5
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Headline (optional)
        <input name="title" maxLength={100} />
      </label>
      <label className="field">
        Your review
        <textarea name="body" required maxLength={1500} />
      </label>
      {state.message && (
        <p className="note note--error" role="alert">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn" disabled={pending}>
        Submit review
      </button>
    </form>
  );
}
