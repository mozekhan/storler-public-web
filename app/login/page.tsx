// 'use client';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { api } from '@/lib/api';

// export default function LoginPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await api.post('/auth/login', { email, password });
//       const { accessToken, activeBusiness } = res.data.data;
//       localStorage.setItem('accessToken', accessToken);
//       if (activeBusiness) {
//         localStorage.setItem('activeBusinessId', activeBusiness._id);
//       }
//       router.push('/app'); // or directly into frontend-web if preferred
//     } catch (err: any) {
//       setError(err.response?.data?.message || 'Login failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">
//       <div className="max-w-md w-full">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
//           <p className="text-gray-600 mt-2">Sign in to your account</p>
//         </div>

//         <form onSubmit={handleSubmit} className="card p-8 space-y-5">
//           {error && (
//             <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
//               {error}
//             </div>
//           )}
//           <div>
//             <label className="label">Email</label>
//             <input type="email" className="input" required value={email} onChange={(e) => setEmail(e.target.value)} />
//           </div>
//           <div>
//             <label className="label">Password</label>
//             <input type="password" className="input" required value={password} onChange={(e) => setPassword(e.target.value)} />
//           </div>
//           <button type="submit" className="btn-primary w-full" disabled={loading}>
//             {loading ? 'Signing in…' : 'Sign in'}
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-500 mt-6">
//           Don't have an account?{' '}
//           <Link href="/signup" className="text-primary font-medium hover:underline">
//             Sign up free
//           </Link>
//         </p>
//         <p className="text-center text-xs text-gray-400 mt-4">
//           Business user?{' '}
//           <a href="http://localhost:3000/login" className="hover:underline">
//             Enterprise dashboard
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }











"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Sparkles,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  BarChart3,
  Store,
  Package,
} from "lucide-react";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const { accessToken, activeBusiness } = res.data.data;

      localStorage.setItem("accessToken", accessToken);

      if (activeBusiness) {
        localStorage.setItem(
          "activeBusinessId",
          activeBusiness._id
        );
      }

      const enterpriseUrl = process.env.NEXT_PUBLIC_ENTERPRISE_URL || "http://localhost:3001";
      window.location.href = enterpriseUrl;
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        "Unable to sign in. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F7FF]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT BRANDING PANEL */}
        <section className="relative hidden overflow-hidden bg-[#17152F] px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">

          <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[100px]" />
          <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-500/20 blur-[100px]" />

          <Link href="/" className="relative z-10 inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5145CD]">
              <Sparkles size={24} />
            </div>

            <span className="text-3xl font-extrabold">
              storler<span className="text-indigo-400">.</span>
            </span>
          </Link>

          <div className="relative z-10 max-w-xl">

            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-200">
              Welcome back
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight xl:text-6xl">
              Your business.
              <span className="block text-indigo-300">
                Your control.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-lg leading-8 text-gray-300">
              Everything you need to manage your sales,
              inventory and business operations is right here.
              Let's get back to growing your business.
            </p>

            <div className="mt-12 space-y-5">

              {[
                { icon: BarChart3, text: "Monitor business performance" },
                { icon: Package, text: "Manage your inventory" },
                { icon: Store, text: "Control your stores" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.text} className="flex items-center gap-4">
                    <div className="rounded-xl bg-white/10 p-3 text-indigo-300">
                      <Icon size={21} />
                    </div>
                    <span className="font-medium text-gray-200">
                      {item.text}
                    </span>
                  </div>
                );
              })}

            </div>

            <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-green-400" size={23} />
                <span className="font-semibold">
                  Your business, securely managed.
                </span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-gray-500">
            © {new Date().getFullYear()} Storler. All rights reserved.
          </p>
        </section>

        {/* LOGIN FORM */}
        <section className="flex items-center justify-center px-5 py-12 sm:px-10">

          <div className="w-full max-w-[440px]">

            {/* MOBILE BRAND */}
            <Link href="/" className="mb-12 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5145CD] text-white">
                <Sparkles size={22} />
              </div>
              <span className="text-2xl font-extrabold text-[#172033]">
                storler<span className="text-[#5145CD]">.</span>
              </span>
            </Link>

            <div className="mb-9">
              <span className="text-sm font-bold uppercase tracking-widest text-[#5145CD]">
                Your workspace awaits
              </span>

              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#172033]">
                Welcome back
              </h2>

              <p className="mt-3 text-gray-500">
                Sign in to continue managing your business.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-sm text-[#172033] outline-none transition placeholder:text-gray-400 focus:border-[#5145CD] focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-bold text-gray-700"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-12 text-sm text-[#172033] outline-none transition placeholder:text-gray-400 focus:border-[#5145CD] focus:ring-4 focus:ring-indigo-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#5145CD]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* SIGN IN */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#5145CD] py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-[#4035B5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing you in..." : "Sign in to Storler"}
                {!loading && <ArrowRight size={19} />}
              </button>

            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">NEW TO STORLER?</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <Link
              href="/signup"
              className="flex w-full items-center justify-center rounded-xl border border-gray-200 bg-white py-4 text-sm font-bold text-gray-700 transition hover:border-[#5145CD] hover:text-[#5145CD]"
            >
              Create a free account
            </Link>

            <p className="mt-8 text-center text-xs leading-6 text-gray-400">
              By signing in, you agree to Storler's{" "}
              <Link href="/terms" className="font-semibold text-[#5145CD]">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-semibold text-[#5145CD]">
                Privacy Policy
              </Link>.
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}
