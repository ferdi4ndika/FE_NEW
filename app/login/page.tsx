"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/login.api.service";
import { getApi, getApiNik } from "@/services/get.api.service";
export interface Users {
  id?: string;
  nik: string;
  name: string;
  image :string
  jabatan: string;
  devision: string;
  password:string;
}
export default function LoginPage() {
  const router = useRouter();

  const [username, setNik] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login({ username, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("nik", username);
          const result = await getApiNik<Users>(
                "http://localhost:5000/api/Users",
                {
                  pageNumber: 1,
                  pageSize: 1,
                }
              );
                 localStorage.setItem("role", result.data?.[0].jabatan || "");
      router.replace("/dashboard");
    } catch {
      setError("Invalid NIK or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-100">
     
      <div className=" ml-2 mr-2 w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
    <div className="flex justify-center mb-4">
  <img src="/logo.jpeg" alt="Logo" className="h-20 object-contain" />
</div>
        <h1 className="mb-4 text-center text-3xl font-bold text-gray-800">
             
          PT Dinar Makmur
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              NIK
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setNik(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Enter your NIK"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          © 2026 PT DINAR MAKMUR
        </p>
      </div>
    </div>
  );
}
