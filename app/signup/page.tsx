// 'use client';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { Check, ArrowRight, CheckCircle2 } from 'lucide-react';
// import { api } from '@/lib/api';

// const STEPS = ['Account', 'Business', 'Store'];

// export default function SignupPage() {
//   const router = useRouter();
//   const [step, setStep] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [done, setDone] = useState(false);

//   const [account, setAccount] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     password: '',
//     confirmPassword: '',
//   });

//   const [business, setBusiness] = useState({
//     name: '',
//     category: 'retail',
//     currency: 'NGN',
//   });

//   const [store, setStore] = useState({
//     name: '',
//     code: '',
//     phone: '',
//     email: '',
//     street: '',
//     city: '',
//     state: '',
//     country: 'Nigeria',
//   });

//   const next = () => {
//     setError(null);
//     if (step === 0) {
//       if (!account.firstName || !account.lastName || !account.email) {
//         setError('Please fill all required fields');
//         return;
//       }
//       if (account.password.length < 8) {
//         setError('Password must be at least 8 characters');
//         return;
//       }
//       if (account.password !== account.confirmPassword) {
//         setError('Passwords do not match');
//         return;
//       }
//     }
//     if (step === 1) {
//       if (!business.name.trim()) {
//         setError('Please enter your business name');
//         return;
//       }
//     }
//     if (step === 2) {
//       submit();
//       return;
//     }
//     setStep(step + 1);
//   };

//   const submit = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       // Step 1: register
//       const regRes = await api.post('/auth/register', {
//         firstName: account.firstName,
//         lastName: account.lastName,
//         email: account.email,
//         phone: account.phone,
//         password: account.password,
//       });
//       const { user, accessToken } = regRes.data.data;

//       // Store token for subsequent calls
//       localStorage.setItem('accessToken', accessToken);

//       // Step 2: create business
//       const bizRes = await api.post(
//         '/businesses',
//         {
//           name: business.name,
//           category: business.category,
//           currency: business.currency,
//         },
//         { headers: { Authorization: `Bearer ${accessToken}` } },
//       );
//       const biz = bizRes.data.data;

//       // Step 3: create first store
//       await api.post(
//         '/stores',
//         {
//           businessId: biz._id,
//           name: store.name || 'Main Store',
//           code: store.code || 'MAIN',
//           phone: store.phone,
//           email: store.email,
//           address: {
//             street: store.street,
//             city: store.city,
//             state: store.state,
//             country: store.country,
//           },
//         },
//         { headers: { Authorization: `Bearer ${accessToken}` } },
//       );

//       // Success
//       setDone(true);
//     } catch (err: any) {
//       setError(err.response?.data?.message || 'Signup failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (done) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
//         <div className="max-w-md w-full text-center">
//           <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
//             <CheckCircle2 size={48} className="text-green-600" />
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-3">Welcome to Store Management!</h1>
//           <p className="text-gray-600 mb-8">
//             Your business <strong>{business.name}</strong> is ready. Download the mobile app to start selling.
//           </p>
//           <div className="space-y-3">
//             <a href="#" className="btn-primary w-full">
//               Download for iOS
//             </a>
//             <a href="#" className="btn-outline w-full">
//               Download for Android
//             </a>
//             <a href="/login" className="block text-sm text-primary hover:underline pt-2">
//               Or sign in to the web dashboard →
//             </a>
//           </div>
//           <p className="text-xs text-gray-500 mt-8">
//             Check your email ({account.email}) for a welcome message with next steps.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-16 px-6">
//       <div className="max-w-2xl mx-auto">
//         {/* Progress */}
//         <div className="flex items-center justify-center gap-2 mb-12">
//           {STEPS.map((s, i) => (
//             <div key={s} className="flex items-center gap-2">
//               <div
//                 className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
//                   i < step
//                     ? 'bg-green-500 text-white'
//                     : i === step
//                     ? 'bg-primary text-white'
//                     : 'bg-gray-200 text-gray-500'
//                 }`}
//               >
//                 {i < step ? <Check size={16} /> : i + 1}
//               </div>
//               <span className={`text-sm font-medium hidden sm:block ${i === step ? 'text-gray-900' : 'text-gray-500'}`}>
//                 {s}
//               </span>
//               {i < STEPS.length - 1 && <div className="w-8 h-0.5 bg-gray-200" />}
//             </div>
//           ))}
//         </div>

//         <div className="card p-10">
//           {error && (
//             <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
//               {error}
//             </div>
//           )}

//           {step === 0 && (
//             <>
//               <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h1>
//               <p className="text-gray-600 mb-8">Free forever. No credit card required.</p>

//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="label">First Name *</label>
//                   <input className="input" value={account.firstName} onChange={(e) => setAccount({ ...account, firstName: e.target.value })} />
//                 </div>
//                 <div>
//                   <label className="label">Last Name *</label>
//                   <input className="input" value={account.lastName} onChange={(e) => setAccount({ ...account, lastName: e.target.value })} />
//                 </div>
//               </div>
//               <div className="mb-4">
//                 <label className="label">Email *</label>
//                 <input type="email" className="input" value={account.email} onChange={(e) => setAccount({ ...account, email: e.target.value })} />
//               </div>
//               <div className="mb-4">
//                 <label className="label">Phone</label>
//                 <input type="tel" className="input" value={account.phone} onChange={(e) => setAccount({ ...account, phone: e.target.value })} placeholder="+234 801 234 5678" />
//               </div>
//               <div className="mb-4">
//                 <label className="label">Password *</label>
//                 <input type="password" className="input" value={account.password} onChange={(e) => setAccount({ ...account, password: e.target.value })} />
//                 <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
//               </div>
//               <div className="mb-6">
//                 <label className="label">Confirm Password *</label>
//                 <input type="password" className="input" value={account.confirmPassword} onChange={(e) => setAccount({ ...account, confirmPassword: e.target.value })} />
//               </div>
//             </>
//           )}

//           {step === 1 && (
//             <>
//               <h1 className="text-3xl font-bold text-gray-900 mb-2">Your business</h1>
//               <p className="text-gray-600 mb-8">Tell us a bit about what you do.</p>

//               <div className="mb-4">
//                 <label className="label">Business Name *</label>
//                 <input className="input" value={business.name} onChange={(e) => setBusiness({ ...business, name: e.target.value })} placeholder="e.g. ABC Supermarket" />
//               </div>
//               <div className="mb-4">
//                 <label className="label">Category *</label>
//                 <select className="input" value={business.category} onChange={(e) => setBusiness({ ...business, category: e.target.value })}>
//                   <option value="retail">Retail Shop</option>
//                   <option value="supermarket">Supermarket</option>
//                   <option value="wholesale">Wholesale</option>
//                   <option value="pharmacy">Pharmacy</option>
//                   <option value="fashion">Fashion</option>
//                   <option value="electronics">Electronics</option>
//                   <option value="distributor">Distributor</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
//               <div className="mb-6">
//                 <label className="label">Currency *</label>
//                 <select className="input" value={business.currency} onChange={(e) => setBusiness({ ...business, currency: e.target.value })}>
//                   <option value="NGN">Nigerian Naira (₦)</option>
//                   <option value="USD">US Dollar ($)</option>
//                   <option value="GBP">British Pound (£)</option>
//                   <option value="EUR">Euro (€)</option>
//                   <option value="KES">Kenyan Shilling</option>
//                   <option value="GHS">Ghanaian Cedi</option>
//                 </select>
//               </div>
//             </>
//           )}

//           {step === 2 && (
//             <>
//               <h1 className="text-3xl font-bold text-gray-900 mb-2">Your first store</h1>
//               <p className="text-gray-600 mb-8">Add a physical location for {business.name}.</p>

//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="label">Store Name *</label>
//                   <input className="input" value={store.name} onChange={(e) => setStore({ ...store, name: e.target.value })} placeholder="Main Store" />
//                 </div>
//                 <div>
//                   <label className="label">Store Code</label>
//                   <input className="input uppercase" value={store.code} onChange={(e) => setStore({ ...store, code: e.target.value.toUpperCase() })} placeholder="MAIN" />
//                 </div>
//               </div>
//               <div className="mb-4">
//                 <label className="label">Phone</label>
//                 <input className="input" value={store.phone} onChange={(e) => setStore({ ...store, phone: e.target.value })} />
//               </div>
//               <div className="mb-6">
//                 <label className="label">Email</label>
//                 <input type="email" className="input" value={store.email} onChange={(e) => setStore({ ...store, email: e.target.value })} />
//               </div>
//               <div className="mb-4">
//                 <label className="label">Address</label>
//                 <input className="input mb-2" value={store.street} onChange={(e) => setStore({ ...store, street: e.target.value })} placeholder="Street address" />
//                 <div className="grid grid-cols-2 gap-3">
//                   <input className="input" value={store.city} onChange={(e) => setStore({ ...store, city: e.target.value })} placeholder="City" />
//                   <input className="input" value={store.state} onChange={(e) => setStore({ ...store, state: e.target.value })} placeholder="State" />
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="flex justify-between mt-8">
//             {step > 0 ? (
//               <button className="btn-outline" onClick={() => setStep(step - 1)} disabled={loading}>
//                 Back
//               </button>
//             ) : (
//               <div />
//             )}
//             <button className="btn-primary" onClick={next} disabled={loading}>
//               {loading ? 'Creating…' : step === 2 ? 'Create Business' : 'Continue'}
//               {!loading && <ArrowRight size={18} />}
//             </button>
//           </div>
//         </div>

//         <p className="text-center text-sm text-gray-500 mt-8">
//           Already have an account?{' '}
//           <a href="/login" className="text-primary font-medium hover:underline">
//             Sign in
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
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  User,
  Store,
  MapPin,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Building2,
  ShieldCheck,
  Download,
  Play,
  Smartphone,
  Package,
  BarChart3,
} from "lucide-react";
import { api } from "@/lib/api";
import { APP_DOWNLOADS } from "@/lib/app-downloads";

const STEPS = [
  { title: "Account", subtitle: "Your personal details", icon: User },
  { title: "Business", subtitle: "About your business", icon: Building2 },
  { title: "Store", subtitle: "Your first location", icon: Store },
];

export default function SignupPage() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [account, setAccount] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [business, setBusiness] = useState({
    name: "",
    category: "retail",
    currency: "NGN",
  });

  const [store, setStore] = useState({
    name: "",
    code: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    state: "",
    country: "Nigeria",
  });

  const updateAccount = (field: string, value: string) => {
    setAccount((prev) => ({ ...prev, [field]: value }));
  };

  const updateBusiness = (field: string, value: string) => {
    setBusiness((prev) => ({ ...prev, [field]: value }));
  };

  const updateStore = (field: string, value: string) => {
    setStore((prev) => ({ ...prev, [field]: value }));
  };

  // ========================================
  // VALIDATION
  // ========================================

  const next = () => {
    setError(null);

    if (step === 0) {
      if (
        !account.firstName.trim() ||
        !account.lastName.trim() ||
        !account.email.trim() ||
        !account.password ||
        !account.confirmPassword
      ) {
        setError("Please complete all required account fields.");
        return;
      }

      if (account.password.length < 8) {
        setError("Your password must contain at least 8 characters.");
        return;
      }

      if (account.password !== account.confirmPassword) {
        setError("Your passwords do not match.");
        return;
      }
    }

    if (step === 1 && !business.name.trim()) {
      setError("Please enter your business name.");
      return;
    }

    if (step === 2) {
      submit();
      return;
    }

    setStep((prev) => prev + 1);
  };

  // ========================================
  // REGISTRATION
  // Existing backend workflow preserved.
  // ========================================

  const submit = async () => {
    setLoading(true);
    setError(null);

    try {
      // STEP 1: REGISTER USER
      const regRes = await api.post("/auth/register", {
        firstName: account.firstName,
        lastName: account.lastName,
        email: account.email,
        phone: account.phone,
        password: account.password,
      });

      const { accessToken } = regRes.data.data;

      localStorage.setItem("accessToken", accessToken);

      // STEP 2: CREATE BUSINESS
      const bizRes = await api.post(
        "/businesses",
        {
          name: business.name,
          category: business.category,
          currency: business.currency,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const biz = bizRes.data.data;
      if (biz?._id) {
        localStorage.setItem("activeBusinessId", biz._id);
      }

      // STEP 3: CREATE FIRST STORE
      await api.post(
        "/stores",
        {
          businessId: biz._id,
          name: store.name || "Main Store",
          code: store.code || "MAIN",
          phone: store.phone,
          email: store.email,
          address: {
            street: store.street,
            city: store.city,
            state: store.state,
            country: store.country,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setDone(true);

    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // SUCCESS SCREEN
  // ========================================

  if (done) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F7FF] px-5 py-16">

        <div className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-2xl shadow-indigo-100 sm:p-12">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={52} />
          </div>

          <span className="mt-8 inline-flex rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-700">
            Registration successful
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#172033]">
            Welcome to Storler!
          </h1>

          <p className="mt-5 leading-7 text-gray-500">
            Your business{" "}
            <strong className="text-[#172033]">{business.name}</strong>{" "}
            has been created successfully. You're ready to start
            organizing your business with Storler.
          </p>

          <div className="mt-8 rounded-2xl bg-[#F7F7FF] p-5 text-left">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3 text-[#5145CD]">
                <Store size={23} />
              </div>

              <div>
                <p className="text-xs text-gray-500">Your business</p>
                <p className="font-bold text-[#172033]">
                  {business.name}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-indigo-100 pt-5">
              {[
                "Account created",
                "Business registered",
                "First store created",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <CheckCircle2 size={17} className="text-green-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 text-left">
            <h2 className="text-lg font-bold text-[#172033]">
              Get the Storler app
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Download Storler to manage your business on the go.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">

              <a
                href={APP_DOWNLOADS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-xl bg-[#172033] p-4 text-white transition hover:bg-gray-700"
              >
                <Play size={21} fill="white" />
                <span className="text-left">
                  <span className="block text-[10px] text-gray-300">
                    GET IT ON
                  </span>
                  <span className="text-sm font-bold">
                    Google Play
                  </span>
                </span>
              </a>

              <a
                href={APP_DOWNLOADS.appleStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-xl bg-[#172033] p-4 text-white transition hover:bg-gray-700"
              >
                <Smartphone size={22} />
                <span className="text-left">
                  <span className="block text-[10px] text-gray-300">
                    DOWNLOAD ON
                  </span>
                  <span className="text-sm font-bold">
                    App Store
                  </span>
                </span>
              </a>

            </div>

            <a
              href={APP_DOWNLOADS.apk}
              download
              className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-[#5145CD] bg-white p-4 text-sm font-bold text-[#5145CD] transition hover:bg-indigo-50"
            >
              <Download size={19} />
              Download Android APK directly
            </a>
          </div>

          <a
            href={process.env.NEXT_PUBLIC_ENTERPRISE_URL || "http://localhost:3001"}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#5145CD] px-6 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-[#4035B5]"
          >
            Go to your dashboard
            <ArrowRight size={19} />
          </a>

          <p className="mt-5 text-xs text-gray-400">
            Account registered with {account.email}
          </p>

        </div>
      </main>
    );
  }

  // ========================================
  // MAIN SIGNUP PAGE
  // ========================================

  const CurrentIcon = STEPS[step].icon;

  return (
    <main className="min-h-screen bg-[#F7F7FF]">

      <div className="grid min-h-screen lg:grid-cols-[0.85fr_1.15fr]">

        {/* LEFT BRANDING */}
        <aside className="relative hidden overflow-hidden bg-[#17152F] px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">

          <div className="absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-indigo-500/20 blur-[100px]" />
          <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-500/20 blur-[100px]" />

          <Link href="/" className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5145CD]">
              <Sparkles size={24} />
            </div>

            <span className="text-3xl font-extrabold">
              storler<span className="text-indigo-400">.</span>
            </span>
          </Link>

          <div className="relative z-10 max-w-lg">

            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-200">
              Start your journey
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight xl:text-6xl">
              Build a better way to manage your business.
            </h1>

            <p className="mt-7 text-lg leading-8 text-gray-300">
              Join Storler and bring your business operations
              together in one powerful platform.
            </p>

            <div className="mt-12 space-y-6">

              {[
                {
                  icon: BarChart3,
                  title: "Understand your business",
                  text: "Make informed decisions with organized reports.",
                },
                {
                  icon: Package,
                  title: "Stay in control",
                  text: "Manage products, sales and inventory.",
                },
                {
                  icon: ShieldCheck,
                  title: "Grow with confidence",
                  text: "Organize your business and your team.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-indigo-300">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm text-gray-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>

          <p className="relative z-10 text-xs text-gray-500">
            © {new Date().getFullYear()} Storler. All rights reserved.
          </p>
        </aside>

        {/* RIGHT SIGNUP */}
        <section className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-12">

          <div className="w-full max-w-[620px]">

            {/* MOBILE BRAND */}
            <Link href="/" className="mb-9 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5145CD] text-white">
                <Sparkles size={22} />
              </div>

              <span className="text-2xl font-extrabold text-[#172033]">
                storler<span className="text-[#5145CD]">.</span>
              </span>
            </Link>

            {/* HEADER */}
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
                Account registration
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl">
                Let's get you started.
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Create your account and set up your business
                in just a few steps.
              </p>
            </div>

            {/* PROGRESS INDICATOR */}
            <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-bold text-[#172033]">
                  Setup progress
                </span>

                <span className="text-xs font-bold text-[#5145CD]">
                  Step {step + 1} of 3
                </span>
              </div>

              <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-[#5145CD] transition-all duration-500"
                  style={{ width: `${((step + 1) / 3) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {STEPS.map((item, i) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex flex-col items-center gap-2 text-center">

                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                          i < step
                            ? "bg-green-100 text-green-600"
                            : i === step
                            ? "bg-[#5145CD] text-white shadow-lg shadow-indigo-200"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {i < step ? (
                          <Check size={20} />
                        ) : (
                          <Icon size={20} />
                        )}
                      </div>

                      <div>
                        <p className={`text-xs font-bold ${
                          i === step ? "text-[#5145CD]" : "text-gray-600"
                        }`}>
                          {item.title}
                        </p>
                        <p className="hidden text-[10px] text-gray-400 sm:block">
                          {item.subtitle}
                        </p>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* FORM CARD */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-indigo-100/40 sm:p-9">

              {error && (
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {/* STEP 1: ACCOUNT */}
              {step === 0 && (
                <div>
                  <div className="mb-7">
                    <h3 className="text-xl font-extrabold text-[#172033]">
                      Create your account
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      First, let's get to know you.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    <Field label="First name" required icon={User}>
                      <input
                        autoComplete="given-name"
                        required
                        value={account.firstName}
                        onChange={(e) => updateAccount("firstName", e.target.value)}
                        placeholder="First name"
                        className="signup-input"
                      />
                    </Field>

                    <Field label="Last name" required icon={User}>
                      <input
                        autoComplete="family-name"
                        required
                        value={account.lastName}
                        onChange={(e) => updateAccount("lastName", e.target.value)}
                        placeholder="Last name"
                        className="signup-input"
                      />
                    </Field>

                  </div>

                  <div className="mt-5">
                    <Field label="Email address" required icon={Mail}>
                      <input
                        type="email"
                        autoComplete="email"
                        required
                        value={account.email}
                        onChange={(e) => updateAccount("email", e.target.value)}
                        placeholder="you@example.com"
                        className="signup-input"
                      />
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Phone number" icon={Phone}>
                      <input
                        type="tel"
                        autoComplete="tel"
                        value={account.phone}
                        onChange={(e) => updateAccount("phone", e.target.value)}
                        placeholder="+234 801 234 5678"
                        className="signup-input"
                      />
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Password" required icon={Lock}>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          required
                          value={account.password}
                          onChange={(e) => updateAccount("password", e.target.value)}
                          placeholder="Create a strong password"
                          className="signup-input pr-12"
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#5145CD]"
                        >
                          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-gray-400">
                        Use at least 8 characters.
                      </p>
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Confirm password" required icon={Lock}>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          autoComplete="new-password"
                          required
                          value={account.confirmPassword}
                          onChange={(e) => updateAccount("confirmPassword", e.target.value)}
                          placeholder="Confirm your password"
                          className="signup-input pr-12"
                        />

                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#5145CD]"
                        >
                          {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                      </div>
                    </Field>
                  </div>
                </div>
              )}

              {/* STEP 2: BUSINESS */}
              {step === 1 && (
                <div>
                  <div className="mb-7">
                    <h3 className="text-xl font-extrabold text-[#172033]">
                      Tell us about your business
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Customize your Storler workspace.
                    </p>
                  </div>

                  <div className="mb-6 rounded-xl bg-indigo-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white p-3 text-[#5145CD]">
                        <Building2 size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-[#172033]">
                          Business profile
                        </p>
                        <p className="text-xs text-gray-500">
                          You can manage your settings later.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Field label="Business name" required icon={Store}>
                    <input
                      required
                      value={business.name}
                      onChange={(e) => updateBusiness("name", e.target.value)}
                      placeholder="e.g. ABC Supermarket"
                      className="signup-input"
                    />
                  </Field>

                  <div className="mt-6">
                    <Field label="Business category" required icon={Building2}>
                      <select
                        value={business.category}
                        onChange={(e) => updateBusiness("category", e.target.value)}
                        className="signup-input"
                      >
                        <option value="retail">Retail Shop</option>
                        <option value="supermarket">Supermarket</option>
                        <option value="wholesale">Wholesale</option>
                        <option value="pharmacy">Pharmacy</option>
                        <option value="fashion">Fashion</option>
                        <option value="electronics">Electronics</option>
                        <option value="distributor">Distributor</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>
                  </div>

                  <div className="mt-6">
                    <Field label="Business currency" required icon={Building2}>
                      <select
                        value={business.currency}
                        onChange={(e) => updateBusiness("currency", e.target.value)}
                        className="signup-input"
                      >
                        <option value="NGN">Nigerian Naira (₦)</option>
                        <option value="USD">US Dollar ($)</option>
                        <option value="GBP">British Pound (£)</option>
                        <option value="EUR">Euro (€)</option>
                        <option value="KES">Kenyan Shilling</option>
                        <option value="GHS">Ghanaian Cedi</option>
                      </select>
                    </Field>
                  </div>
                </div>
              )}

              {/* STEP 3: STORE */}
              {step === 2 && (
                <div>
                  <div className="mb-7">
                    <h3 className="text-xl font-extrabold text-[#172033]">
                      Set up your first store
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Add the first location for {business.name}.
                    </p>
                  </div>

                  <div className="mb-6 rounded-xl bg-indigo-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white p-3 text-[#5145CD]">
                        <MapPin size={23} />
                      </div>
                      <div>
                        <p className="font-bold text-[#172033]">
                          First store location
                        </p>
                        <p className="text-xs text-gray-500">
                          You can add more stores later.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    <Field label="Store name" required icon={Store}>
                      <input
                        value={store.name}
                        onChange={(e) => updateStore("name", e.target.value)}
                        placeholder="Main Store"
                        className="signup-input"
                      />
                    </Field>

                    <Field label="Store code" icon={Building2}>
                      <input
                        value={store.code}
                        onChange={(e) => updateStore("code", e.target.value.toUpperCase())}
                        placeholder="MAIN"
                        className="signup-input uppercase"
                      />
                    </Field>

                  </div>

                  <div className="mt-5">
                    <Field label="Store phone" icon={Phone}>
                      <input
                        type="tel"
                        value={store.phone}
                        onChange={(e) => updateStore("phone", e.target.value)}
                        placeholder="Store contact number"
                        className="signup-input"
                      />
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Store email" icon={Mail}>
                      <input
                        type="email"
                        value={store.email}
                        onChange={(e) => updateStore("email", e.target.value)}
                        placeholder="store@example.com"
                        className="signup-input"
                      />
                    </Field>
                  </div>

                  <div className="mt-6">
                    <Field label="Street address" icon={MapPin}>
                      <input
                        value={store.street}
                        onChange={(e) => updateStore("street", e.target.value)}
                        placeholder="Enter street address"
                        className="signup-input"
                      />
                    </Field>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">

                    <Field label="City">
                      <input
                        value={store.city}
                        onChange={(e) => updateStore("city", e.target.value)}
                        placeholder="City"
                        className="signup-input"
                      />
                    </Field>

                    <Field label="State">
                      <input
                        value={store.state}
                        onChange={(e) => updateStore("state", e.target.value)}
                        placeholder="State"
                        className="signup-input"
                      />
                    </Field>

                  </div>

                  <div className="mt-5">
                    <Field label="Country">
                      <input
                        value={store.country}
                        onChange={(e) => updateStore("country", e.target.value)}
                        placeholder="Country"
                        className="signup-input"
                      />
                    </Field>
                  </div>
                </div>
              )}

              {/* NAVIGATION BUTTONS */}
              <div className="mt-9 flex items-center justify-between gap-4 border-t border-gray-100 pt-7">

                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep((prev) => prev - 1);
                    }}
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3.5 text-sm font-bold text-gray-700 transition hover:border-[#5145CD] hover:text-[#5145CD] disabled:opacity-50"
                  >
                    <ArrowLeft size={17} />
                    Back
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="text-sm font-semibold text-gray-500 transition hover:text-[#5145CD]"
                  >
                    Already registered?
                  </Link>
                )}

                <button
                  type="button"
                  onClick={next}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#5145CD] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-[#4035B5] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Creating your account..."
                    : step === 2
                    ? "Create my business"
                    : "Continue"
                  }

                  {!loading && <ArrowRight size={18} />}
                </button>

              </div>

            </div>

            {/* FOOTER */}
            <div className="mt-7 flex flex-col items-center justify-between gap-4 text-center text-xs text-gray-400 sm:flex-row">

              <p>
                © {new Date().getFullYear()} Storler.
              </p>

              <p className="flex items-center gap-2">
                <ShieldCheck size={15} />
                Your information is protected.
              </p>

              <Link href="/privacy" className="hover:text-[#5145CD]">
                Privacy policy
              </Link>

            </div>

          </div>
        </section>
      </div>

      {/* INPUT STYLES */}
      <style jsx global>{`
        .signup-input {
          width: 100%;
          min-height: 50px;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          background: white;
          padding: 13px 15px;
          font-size: 14px;
          color: #172033;
          outline: none;
          transition: all 0.2s ease;
        }

        .signup-input::placeholder {
          color: #9ca3af;
        }

        .signup-input:focus {
          border-color: #5145CD;
          box-shadow: 0 0 0 4px rgba(81, 69, 205, 0.10);
        }

        .signup-input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

    </main>
  );
}

// ========================================
// REUSABLE FORM FIELD
// ========================================

function Field({
  label,
  children,
  required = false,
  icon: Icon,
}: any) {
  return (
    <div className="w-full">
      <label className="mb-2 block text-sm font-bold text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
        )}

        {children}
      </div>
    </div>
  );
}
