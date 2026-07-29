import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { formatApiError } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      await register(name, email, password);
      toast.success("Welcome to the hive.");
      nav("/account");
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="register-page" className="max-w-md mx-auto px-6 py-24">
      <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Account</p>
      <h1 className="mt-4 font-serif text-4xl text-[#2D2D2D] tracking-tight">Create your account</h1>
      <p className="mt-3 text-[#8A837A]">Save addresses, track orders and build a wishlist.</p>

      <form onSubmit={submit} className="mt-10 space-y-5">
        <label className="block">
          <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Name</span>
          <Input data-testid="register-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0" />
        </label>
        <label className="block">
          <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Email</span>
          <Input data-testid="register-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0" />
        </label>
        <label className="block">
          <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Password</span>
          <Input data-testid="register-password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0" />
        </label>

        {error && <p data-testid="register-error" className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          data-testid="register-submit"
          className="hf-btn-primary rounded-full w-full py-4 text-xs tracking-[0.28em] uppercase disabled:opacity-60"
        >
          {busy ? "Creating…" : "Create Account"}
        </button>
      </form>
      <p className="mt-8 text-sm text-[#8A837A]">
        Already have an account?{" "}
        <Link to="/login" data-testid="register-to-login" className="text-[#4A3B32] border-b border-[#4A3B32]">Sign in</Link>
      </p>
    </div>
  );
}
