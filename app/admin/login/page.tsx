import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/server/auth";
import { adminLogin } from "../actions";

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <div className="admin__login">
      {/* eslint-disable-next-line @next/next/no-img-element -- already the right size */}
      <img src="/brand/logo.webp" width={200} height={99} alt="Candle Craftsman" />
      <h1>Store admin</h1>
      {adminConfigured() ? (
        <form action={adminLogin}>
          <label>
            Password
            <input type="password" name="password" required autoComplete="current-password" />
          </label>
          {error && <p role="alert">{error === "wait" ? "Too many attempts. Try again in a few minutes." : "That password is not correct."}</p>}
          <button type="submit">Sign in</button>
        </form>
      ) : (
        <p>Set ADMIN_PASSWORD and SESSION_SECRET in .env.local, then restart the server.</p>
      )}
    </div>
  );
}
