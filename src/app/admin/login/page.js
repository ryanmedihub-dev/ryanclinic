"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowRight, ShieldAlert } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to reach authentication service.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f5f2] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#e0d8cf] bg-white p-7 shadow-lg sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="rounded-xl bg-[#302658] px-4 py-2.5">
            <Image
              src="/images/clinic/logo.png"
              alt="Ryan Clinic"
              width={130}
              height={34}
              className="h-8 w-auto object-contain"
            />
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e30a17]">
            <Lock className="h-3.5 w-3.5" />
            Protected Admin Portal
          </span>
          <h1 className="mt-1.5 text-2xl font-bold text-[#302658]">
            ClinicRyan Admin Sign In
          </h1>
          <p className="mt-1 text-xs text-[#666666]">
            Authorized personnel only. Sessions are verified server-side.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#302658]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@clinicryan.com"
              className="mt-1.5 w-full rounded-xl border border-[#d6cfc7] bg-[#f7f5f2]/60 px-3.5 py-2.5 text-sm text-[#302658] focus:border-[#302658] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#302658]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-1.5 w-full rounded-xl border border-[#d6cfc7] bg-[#f7f5f2]/60 px-3.5 py-2.5 text-sm text-[#302658] focus:border-[#302658] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-[#e30a17]"
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#302658] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#211942] disabled:opacity-60"
          >
            {loading ? "Signing In…" : "Sign In to Dashboard"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-[#e0d8cf] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-[#302658] hover:text-[#e30a17] hover:underline"
          >
            ← Return to Public Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
