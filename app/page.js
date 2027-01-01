"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Home() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    domain: "",
    college: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase
      .from("applications")
      .insert([form]);

    if (error) {
      setMessage("Submission failed: " + error.message);
    } else {
      setMessage("Application submitted successfully!");
      setForm({
        full_name: "",
        email: "",
        phone: "",
        domain: "",
        college: "",
      });
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold text-lime-400">NEXLEVR</h1>
        <p className="mt-2 text-slate-400">Internship Application Portal</p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-2xl font-bold">Apply for Internship</h2>
          <p className="mt-2 text-sm text-slate-400">
            Fill in your details to submit your application.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {[
              { name: "full_name", label: "Full Name", type: "text" },
              { name: "email", label: "Email Address", type: "email" },
              { name: "phone", label: "Phone Number", type: "tel" },
              { name: "college", label: "College Name", type: "text" },
            ].map((field) => (
              <div key={field.name}>
                <label className="mb-2 block text-sm text-slate-300">
                  {field.label}
                </label>
                <input
                  required
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-lime-400"
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
            ))}

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Internship Domain
              </label>
              <select
                required
                name="domain"
                value={form.domain}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-lime-400"
              >
                <option value="">Select a domain</option>
                <option value="Web Development">Web Development</option>
                <option value="AI / Machine Learning">AI / Machine Learning</option>
                <option value="Data Science">Data Science</option>
                <option value="UI / UX Design">UI / UX Design</option>
                <option value="App Development">App Development</option>
              </select>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full rounded-lg bg-lime-400 py-3 font-bold text-slate-950 transition hover:bg-lime-300 disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>

            {message && (
              <p className="text-center text-sm text-lime-400">{message}</p>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
