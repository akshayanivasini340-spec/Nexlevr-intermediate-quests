"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function AdminDashboard() {
  const router = useRouter();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setApplications(data || []);
      }

      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  async function refreshApplications() {
    setLoading(true);
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("id", { ascending: false });

    if (error) setError(error.message);
    else {
      setApplications(data || []);
      setError("");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-lime-400">NEXLEVR</h1>
          <button onClick={logout} className="rounded-lg bg-red-500 px-5 py-2 font-semibold">
            Logout
          </button>
        </div>

        <h2 className="mt-10 text-3xl font-bold">Admin Dashboard</h2>
        <p className="mt-2 text-slate-400">Manage internship applications.</p>

        <div className="mt-8 flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            Applications ({applications.length})
          </h3>
          <button onClick={refreshApplications} className="rounded-lg bg-lime-400 px-5 py-2 font-semibold text-slate-950">
            Refresh
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-800">
          {loading ? (
            <p className="p-6">Loading applications...</p>
          ) : error ? (
            <p className="p-6 text-red-400">{error}</p>
          ) : applications.length === 0 ? (
            <p className="p-6 text-slate-400">No applications submitted yet.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 text-lime-400">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">College</th>
                  <th className="p-4">Domain</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} className="border-t border-slate-800">
                    <td className="p-4">{app.full_name}</td>
                    <td className="p-4">{app.email}</td>
                    <td className="p-4">{app.phone}</td>
                    <td className="p-4">{app.college}</td>
                    <td className="p-4">{app.domain}</td>
                    <td className="p-4 text-lime-400">{app.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  );
}
