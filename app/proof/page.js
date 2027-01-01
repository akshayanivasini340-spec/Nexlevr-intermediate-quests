"use client";

import { useState } from "react";
import Link from "next/link";

export default function CertificateLookup() {
  const [certificateId, setCertificateId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function verifyCertificate(e) {
    e.preventDefault();
    setCertificate(null);
    setError("");

    if (!certificateId.trim()) {
      setError("Please enter a certificate ID.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/certificates?id=${encodeURIComponent(certificateId)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
      } else {
        setCertificate(data.certificate);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-6 md:px-16">
        <Link href="/" className="text-2xl font-black tracking-tight">
          NEXLEVR<span className="text-lime-400">.</span>
        </Link>
        <span className="text-sm text-gray-400">Certificate Verification</span>
      </nav>

      <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-lime-400">
          Official Verification Portal
        </div>

        <h1 className="text-4xl font-black leading-tight md:text-6xl">
          Verify Your <span className="text-lime-400">Certificate</span>
        </h1>

        <p className="mt-5 max-w-xl text-gray-400">
          Enter your certificate ID below to verify its authenticity and view
          the certificate details.
        </p>

        <form
          onSubmit={verifyCertificate}
          className="mt-12 w-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left shadow-2xl md:p-10"
        >
          <label className="mb-3 block text-sm font-semibold text-gray-300">
            Certificate ID
          </label>

          <input
            type="text"
            value={certificateId}
            onChange={(e) => setCertificateId(e.target.value)}
            placeholder="e.g. NEX-2027-001"
            className="w-full rounded-xl border border-white/10 bg-[#111722] px-5 py-4 text-white outline-none transition focus:border-lime-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-lime-400 py-4 font-bold text-black transition hover:bg-lime-300 disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify Certificate ?"}
          </button>

          {error && (
            <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {certificate && (
            <div className="mt-8 rounded-2xl border border-lime-400/30 bg-lime-400/5 p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 text-xl font-bold text-black">
                  ?
                </span>
                <div>
                  <h2 className="font-bold text-lime-400">
                    Certificate Verified!
                  </h2>
                  <p className="text-xs text-gray-400">
                    This certificate is valid.
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-gray-400">Certificate ID</span>
                  <span className="font-semibold">{certificate.id}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-gray-400">Recipient Name</span>
                  <span className="font-semibold">{certificate.name}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-gray-400">Course</span>
                  <span className="font-semibold">{certificate.course}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-gray-400">Status</span>
                  <span className="font-semibold text-lime-400">
                    {certificate.status}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-400">Issued Date</span>
                  <span className="font-semibold">{certificate.issuedDate}</span>
                </div>
              </div>
            </div>
          )}
        </form>

        <p className="mt-8 text-xs text-gray-500">
          Â© 2027 Nexlevr. All rights reserved.
        </p>
      </section>
    </main>
  );
}
