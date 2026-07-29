import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { formatApiError } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const next = new URLSearchParams(loc.search).get("next") || "/account";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      await login(email, password);
      toast.success("Welcome back.");
      nav(next);
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="login-page" className="max-w-md mx-auto px-6 py-24">
      <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Account</p>
      <h1 className="mt-4 font-serif text-4xl text-[#2D2D2D] tracking-tight">Welcome back</h1>
      <p className="mt-3 text-[#8A837A]">Sign in to your Honique account.</p>

      <form onSubmit={submit} className="mt-10 space-y-5">
        <label className="block">
          <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Email</span>
          <Input data-testid="login-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0" />
        </label>
        <label className="block">
          <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Password</span>
          <Input data-testid="login-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0" />
        </label>

        {error && <p data-testid="login-error" className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          data-testid="login-submit"
          className="hf-btn-primary rounded-full w-full py-4 text-xs tracking-[0.28em] uppercase disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign In"}
        </button>
      </form>
      <p className="mt-8 text-sm text-[#8A837A]">
        New to Honique?{" "}
        <Link to="/register" data-testid="login-to-register" className="text-[#4A3B32] border-b border-[#4A3B32]">Create an account</Link>
      </p>
    </div>
  );
}
