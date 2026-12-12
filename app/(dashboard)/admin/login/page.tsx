"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Lock, ArrowLeft } from "lucide-react";
import { useAdminStore } from "@/store/useAdminStore";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAdminStore();
  const [email, setEmail] = useState("verifier@caregiver.ng");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = login(email, password);
    if (ok) {
      router.push("/admin");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-tint/50 px-4">
      <div className="w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-ink">Admin Dashboard</h1>
            <p className="text-xs text-muted">
              Role-based access for CaregiverNG
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-ink">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-ink">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            <Lock className="h-4 w-4" />
            Sign In to Dashboard
          </button>
        </form>

        <div className="mt-6 rounded-xl bg-tint/70 p-4 text-xs text-muted">
          <p className="font-semibold text-ink">Demo Accounts (password123):</p>
          <div className="mt-2 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                setEmail("verifier@caregiver.ng");
                setPassword("password123");
              }}
              className="text-left text-brand hover:underline"
            >
              • verifier@caregiver.ng (Authorised Verifier — can view IDs)
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail("admin@caregiver.ng");
                setPassword("password123");
              }}
              className="text-left text-brand hover:underline"
            >
              • admin@caregiver.ng (Standard Admin — IDs restricted)
            </button>
          </div>
        </div>

        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </Link>
      </div>
    </div>
  );
}
