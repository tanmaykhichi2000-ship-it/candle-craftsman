"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions";

export default function Newsletter({ id }: { id: string }) {
  const [state, action, pending] = useActionState(subscribe, { ok: false, message: "" });
  if (state.ok)
    return (
      <p className="newsletter__done" role="status">
        {state.message}
      </p>
    );
  return (
    <form action={action} className="newsletter">
      <label className="sr-only" htmlFor={id}>
        Email address
      </label>
      <input id={id} name="email" type="email" required autoComplete="email" placeholder="Your email address" className="input" />
      <button type="submit" className="btn" disabled={pending}>
        Subscribe
      </button>
      {state.message && <p role="alert">{state.message}</p>}
    </form>
  );
}
