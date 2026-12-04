"use client";

import { useActionState, useState } from "react";
import { login, register } from "@/app/actions";

export default function AccountForms() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [signIn, signInAction, signingIn] = useActionState(login, { ok: false, message: "" });
  const [signUp, signUpAction, signingUp] = useActionState(register, { ok: false, message: "" });
  const creating = mode === "register";
  const state = creating ? signUp : signIn;

  return (
    <div className="auth">
      <div className="auth__tabs" role="group" aria-label="Sign in or create an account">
        <button type="button" aria-pressed={!creating} onClick={() => setMode("login")}>
          Sign in
        </button>
        <button type="button" aria-pressed={creating} onClick={() => setMode("register")}>
          Create account
        </button>
      </div>
      <form key={mode} action={creating ? signUpAction : signInAction} className="form">
        {creating && (
          <label className="field">
            Name
            <input name="name" required autoComplete="name" maxLength={80} />
          </label>
        )}
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          Password
          <input name="password" type="password" required minLength={creating ? 8 : undefined} maxLength={128} autoComplete={creating ? "new-password" : "current-password"} />
        </label>
        {state.message && (
          <p className="note note--error" role="alert">
            {state.message}
          </p>
        )}
        <button type="submit" className="btn" disabled={signingIn || signingUp}>
          {creating ? "Create account" : "Sign in"}
        </button>
      </form>
      <p className="muted">Password reset by email isn’t set up yet. Contact us if you can’t sign in.</p>
    </div>
  );
}
