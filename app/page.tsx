// import Link from 'next/link';
// import {
//   BarChart3, Boxes, Shield, Zap, Users, Package, Receipt,
//   Globe, Check, ArrowRight,
// } from 'lucide-react';

// export default function HomePage() {
//   return (
//     <>
//       {/* HERO */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-white">
//         <div className="container-wide py-20 md:py-32">
//           <div className="max-w-3xl">
//             <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
//               <Zap size={14} />
//               Built for growing businesses
//             </div>
//             <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
//               Run your whole business <span className="text-primary">from one place</span>
//             </h1>
//             <p className="text-xl text-gray-600 mb-8 max-w-2xl">
//               Sales, inventory, staff, customers, and analytics — all in one app.
//               Start free, scale to multiple stores as you grow.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Link href="/signup" className="btn-primary text-lg px-8 py-4">
//                 Start free <ArrowRight size={20} />
//               </Link>
//               <a href="#how-it-works" className="btn-outline text-lg px-8 py-4">
//                 See how it works
//               </a>
//             </div>
//             <p className="text-sm text-gray-500 mt-6">No credit card required · Free plan available forever</p>
//           </div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="section">
//         <div className="container-wide">
//           <h2 className="section-heading">Everything you need to run your business</h2>
//           <p className="section-subheading">
//             Stop juggling spreadsheets and disconnected tools. Store Management brings
//             your entire operation into one clean, fast app.
//           </p>

//           <div className="grid md:grid-cols-3 gap-8">
//             <Feature icon={BarChart3} title="Real-time analytics" description="See sales, revenue, and inventory in real-time. Know what's selling before the day ends." />
//             <Feature icon={Package} title="Smart inventory" description="Low-stock alerts, automatic reorder points, and full stock history for every product." />
//             <Feature icon={Receipt} title="Instant receipts" description="Print, share, or email professional receipts — with a scannable QR code on every sale." />
//             <Feature icon={Users} title="Team & roles" description="Add staff, assign roles, and control what each person can see and do." />
//             <Feature icon={Boxes} title="Multi-store ready" description="Manage one shop or a hundred branches from a single dashboard." />
//             <Feature icon={Shield} title="Enterprise security" description="Bank-grade encryption, audit logs, and optional 2FA for complete peace of mind." />
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how-it-works" className="section bg-gray-50">
//         <div className="container-narrow">
//           <h2 className="section-heading">Get started in 3 steps</h2>
//           <p className="section-subheading">
//             You'll be up and running in under 5 minutes.
//           </p>

//           <div className="space-y-12">
//             <Step number={1} title="Create your account" description="Sign up with your email in seconds. No credit card needed to start." />
//             <Step number={2} title="Add your business" description="Enter your business name, pick your category, and add your first store." />
//             <Step number={3} title="Start selling" description="Add products, invite staff, and start recording sales right away." />
//           </div>
//         </div>
//       </section>

//       {/* PRICING */}
//       <section id="pricing" className="section">
//         <div className="container-wide">
//           <h2 className="section-heading">Simple, honest pricing</h2>
//           <p className="section-subheading">
//             Start free. Upgrade when you grow. Cancel anytime.
//           </p>

//           <div className="grid md:grid-cols-4 gap-6">
//             <PricingCard
//               name="Free"
//               price="₦0"
//               period="forever"
//               description="For individual shop owners just getting started."
//               features={[
//                 '1 business, 1 store',
//                 'Up to 30 products',
//                 'Unlimited sales',
//                 'Basic reports',
//                 'Digital receipts',
//               ]}
//               cta="Start free"
//             />
//             <PricingCard
//               name="Basic"
//               price="₦3,500"
//               period="per month"
//               description="For growing shops that need more room."
//               features={[
//                 'Up to 500 products',
//                 '3 staff members',
//                 'Full inventory management',
//                 'Customer & supplier tracking',
//                 'CSV exports',
//               ]}
//               cta="Start free trial"
//             />
//             <PricingCard
//               name="Professional"
//               price="₦8,500"
//               period="per month"
//               description="For multi-branch businesses that need it all."
//               highlighted
//               features={[
//                 'Up to 3 stores',
//                 'Unlimited products',
//                 '10 staff members',
//                 'Full warehouse management',
//                 'Advanced analytics',
//                 'Priority support',
//               ]}
//               cta="Start free trial"
//             />
//             <PricingCard
//               name="Enterprise"
//               price="₦20,000"
//               period="per month"
//               description="For chains, distributors, and franchises."
//               features={[
//                 'Unlimited stores',
//                 'Unlimited products',
//                 'Unlimited staff',
//                 'Enterprise web dashboard',
//                 'API access',
//                 'Dedicated account manager',
//               ]}
//               cta="Contact sales"
//             />
//           </div>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section id="faq" className="section bg-gray-50">
//         <div className="container-narrow">
//           <h2 className="section-heading">Common questions</h2>
//           <div className="space-y-4 mt-12">
//             <Faq question="Is there really a free plan?" answer="Yes — the Free plan is genuinely free forever. No credit card, no trial period, no surprises. You only upgrade if you outgrow it." />
//             <Faq question="Can I try it before paying?" answer="Absolutely. Every paid plan comes with a 14-day free trial. If you don't love it, downgrade back to Free anytime." />
//             <Faq question="Do you support multiple currencies?" answer="Yes. We support NGN, USD, GBP, EUR, KES, and GHS. You can set a currency per business." />
//             <Faq question="What happens if I downgrade?" answer="Your data is never deleted. If you're over the Free plan limit, you'll see the oldest records archived (recoverable anytime) until you fit the limit." />
//             <Faq question="Is my data secure?" answer="We use bank-grade AES-256 encryption, secure httpOnly cookies, and full audit logs. Optional 2FA is available on all accounts." />
//             <Faq question="Can I export my data?" answer="Yes. Paid plans include CSV and Excel exports of sales, inventory, and financial data. You own your data, always." />
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="section bg-primary">
//         <div className="container-narrow text-center">
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
//             Ready to grow your business?
//           </h2>
//           <p className="text-xl text-primary-100 mb-10">
//             Join thousands of businesses already using Store Management.
//           </p>
//           <Link href="/signup" className="inline-flex items-center gap-2 bg-white text-primary rounded-lg px-8 py-4 text-lg font-semibold hover:bg-gray-50">
//             Start free today <ArrowRight size={20} />
//           </Link>
//         </div>
//       </section>
//     </>
//   );
// }

// function Feature({ icon: Icon, title, description }: any) {
//   return (
//     <div className="card p-8">
//       <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
//         <Icon size={24} className="text-primary" />
//       </div>
//       <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
//       <p className="text-gray-600 leading-relaxed">{description}</p>
//     </div>
//   );
// }

// function Step({ number, title, description }: any) {
//   return (
//     <div className="flex gap-6 items-start">
//       <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold">
//         {number}
//       </div>
//       <div className="pt-1">
//         <h3 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h3>
//         <p className="text-lg text-gray-600">{description}</p>
//       </div>
//     </div>
//   );
// }

// function PricingCard({ name, price, period, description, features, cta, highlighted = false }: any) {
//   return (
//     <div className={`card p-8 relative ${highlighted ? 'ring-2 ring-primary' : ''}`}>
//       {highlighted && (
//         <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
//           MOST POPULAR
//         </div>
//       )}
//       <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
//       <div className="mb-4">
//         <span className="text-4xl font-bold text-gray-900">{price}</span>
//         <span className="text-gray-500 text-sm ml-1">/ {period}</span>
//       </div>
//       <p className="text-sm text-gray-600 mb-6 min-h-[40px]">{description}</p>
//       <ul className="space-y-3 mb-6">
//         {features.map((f: string) => (
//           <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
//             <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
//             {f}
//           </li>
//         ))}
//       </ul>
//       <Link
//         href="/signup"
//         className={highlighted ? 'btn-primary w-full' : 'btn-outline w-full'}
//       >
//         {cta}
//       </Link>
//     </div>
//   );
// }

// function Faq({ question, answer }: any) {
//   return (
//     <details className="card p-6 group">
//       <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
//         {question}
//         <span className="text-primary group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
//       </summary>
//       <p className="text-gray-600 mt-4 leading-relaxed">{answer}</p>
//     </details>
//   );
// }










"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  ShieldCheck,
  Zap,
  Users,
  Package,
  Receipt,
  Globe,
  Check,
  Smartphone,
  Download,
  Store,
  TrendingUp,
  Clock,
  ChevronDown,
  Play,
  Headphones,
  Layers,
  Wallet,
  Truck,
} from "lucide-react";

// ==========================================
// STORLER APP DOWNLOAD CONFIGURATION
// Replace these links with your actual URLs.
// ==========================================

const APP_DOWNLOADS = {
  googlePlay:
    "https://play.google.com/store/apps/details?id=YOUR_PACKAGE_NAME",

  appleStore:
    "https://apps.apple.com/app/idYOUR_APP_ID",

  apk: "/downloads/storler.apk",
};

// ==========================================
// NAVIGATION
// ==========================================

const navigation = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

// ==========================================
// MAIN PAGE
// ==========================================

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-[#172033]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F7F7FF]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-indigo-200/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-200/30 blur-[100px]" />

        {/* <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28"> */}
        {/* <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-6 pb-20 lg:grid-cols-2 lg:px-8 lg:pt-8 lg:pb-28"> */}
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-0 pb-20 lg:grid-cols-2 lg:px-8 lg:pt-4 lg:pb-28">

          {/* HERO TEXT */}
          <div className="relative z-10">
            {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-[#5145CD] shadow-sm">
              <Zap size={15} />
              Your business. One powerful platform.
            </div> */}

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172033] sm:text-4xl lg:text-[48px]">
              Run your entire business.
              <span className="block text-[#5145CD]">
                Smarter with Storler.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
              Manage sales, inventory, staff, customers and multiple
              stores from one powerful application. Everything your
              business needs, beautifully connected.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#5145CD] px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-[#4035B5]"
              >
                Start for free
                <ArrowRight size={19} />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white px-8 py-4 font-semibold text-gray-700 transition hover:border-[#5145CD] hover:text-[#5145CD]"
              >
                Explore features
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <Check size={17} className="text-green-600" />
                Free plan available
              </span>
              <span className="flex items-center gap-2">
                <Check size={17} className="text-green-600" />
                Easy to use
              </span>
              <span className="flex items-center gap-2">
                <Check size={17} className="text-green-600" />
                Built to scale
              </span>
            </div>

            {/* QUICK APP DOWNLOAD */}
            <div className="mt-10 border-t border-indigo-100 pt-7">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                Get Storler on your device
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={APP_DOWNLOADS.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#172033] px-4 py-3 text-white transition hover:bg-[#303D56]"
                >
                  <Play size={19} fill="white" />
                  <span className="text-left">
                    <span className="block text-[10px] text-gray-300">
                      GET IT ON
                    </span>
                    <span className="block text-sm font-bold">
                      Google Play
                    </span>
                  </span>
                </a>

                <a
                  href={APP_DOWNLOADS.appleStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#172033] px-4 py-3 text-white transition hover:bg-[#303D56]"
                >
                  <Smartphone size={21} />
                  <span className="text-left">
                    <span className="block text-[10px] text-gray-300">
                      DOWNLOAD ON THE
                    </span>
                    <span className="block text-sm font-bold">
                      App Store
                    </span>
                  </span>
                </a>

                <a
                  href={APP_DOWNLOADS.apk}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-[#5145CD] bg-white px-4 py-3 text-[#5145CD] transition hover:bg-indigo-50"
                >
                  <Download size={19} />
                  <span className="text-left">
                    <span className="block text-[10px]">
                      DIRECT DOWNLOAD
                    </span>
                    <span className="block text-sm font-bold">
                      Android APK
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

         {/* HERO SLIDING PRODUCT IMAGES */}
<div className="relative mx-auto w-full max-w-[620px]">
  {/* Soft background glow */}
  <div className="pointer-events-none absolute inset-10 rounded-full bg-[#5145CD]/20 blur-[90px]" />

  {/* Image container - no border, no card, no visible frame */}
  <div className="relative aspect-[5/4] w-full overflow-hidden bg-transparent">

    <div className="hero-slide hero-slide-one">
      <img
        src="/images/storler-dashboard.png"
        alt="Storler business dashboard"
        className="h-full w-full object-contain"
      />
    </div>

    <div className="hero-slide hero-slide-two">
      <img
        src="/images/storler-inventory.png"
        alt="Storler inventory management"
        className="h-full w-full object-contain"
      />
    </div>

    <div className="hero-slide hero-slide-three">
      <img
        src="/images/storler-sales.png"
        alt="Storler sales management"
        className="h-full w-full object-contain"
      />
    </div>

    {/* Soft fade around image edges */}
    <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_55%,#F7F7FF_100%)]" />
  </div>

  {/* FLOATING FEATURE CARDS */}
  <div className="absolute -left-8 top-14 z-20 hidden items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:flex">
    <div className="rounded-xl bg-green-100 p-3 text-green-700">
      <TrendingUp size={23} />
    </div>
    <div>
      <p className="text-xs text-gray-500">Business management</p>
      <p className="font-bold text-[#172033]">All in one place</p>
    </div>
  </div>

  <div className="absolute -bottom-8 -right-3 z-20 hidden items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:flex">
    <div className="rounded-xl bg-indigo-100 p-3 text-[#5145CD]">
      <ShieldCheck size={23} />
    </div>
    <div>
      <p className="text-xs text-gray-500">Your business data</p>
      <p className="font-bold text-[#172033]">Securely managed</p>
    </div>
  </div>
</div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#5145CD]">
              Powerful features
            </span>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#172033] sm:text-5xl">
              Everything your business needs.
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-500">
              From your first sale to managing multiple branches,
              Storler gives you the tools to stay in control.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            <Feature
              icon={BarChart3}
              title="Real-time analytics"
              description="Monitor sales, revenue and business performance. Make better decisions with meaningful reports."
            />

            <Feature
              icon={Package}
              title="Smart inventory"
              description="Manage stock levels, track product movements and stay informed when products run low."
            />

            <Feature
              icon={Receipt}
              title="Professional receipts"
              description="Generate, print and share professional digital receipts with QR codes for your transactions."
            />

            <Feature
              icon={Users}
              title="Staff management"
              description="Add employees, assign roles and permissions, and manage your team with confidence."
            />

            <Feature
              icon={Boxes}
              title="Multi-store management"
              description="Manage multiple branches, stores and warehouses from one connected platform."
            />

            <Feature
              icon={ShieldCheck}
              title="Business security"
              description="Keep your business operations protected with access controls and secure account management."
            />

            <Feature
              icon={Wallet}
              title="Sales management"
              description="Record transactions, manage sales and maintain accurate business records."
            />

            <Feature
              icon={Globe}
              title="Flexible business setup"
              description="Configure your business and currency settings to suit your operations."
            />

            <Feature
              icon={Truck}
              title="Warehouse management"
              description="Organize stock across your storage locations and manage inventory movement."
            />

          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="overflow-hidden bg-[#F7F7FF] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#5145CD]">
              One connected platform
            </span>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#172033] sm:text-5xl">
              Spend less time managing.
              <span className="block text-[#5145CD]">
                Spend more time growing.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Storler brings the essential parts of your business
              together, giving you a clearer picture of what is
              happening across your operations.
            </p>

            <div className="mt-9 space-y-6">
              <ShowcaseItem
                icon={Layers}
                title="Everything connected"
                description="Sales, products, stock and staff management work together."
              />

              <ShowcaseItem
                icon={Clock}
                title="Save valuable time"
                description="Reduce repetitive administrative work and simplify daily operations."
              />

              <ShowcaseItem
                icon={TrendingUp}
                title="Make informed decisions"
                description="Understand your business performance with organized reports."
              />
            </div>

            <Link
              href="/signup"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-7 py-4 font-bold text-white transition hover:bg-[#4035B5]"
            >
              Start managing smarter
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-indigo-200/50 blur-3xl" />

            <div className="relative rounded-3xl border border-white bg-white p-3 shadow-2xl">
              <img
                src="/images/storler-dashboard.png"
                alt="Storler business management dashboard preview"
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#5145CD]">
              Simple onboarding
            </span>

            <h2 className="mt-4 text-4xl font-extrabold text-[#172033] sm:text-5xl">
              Get started in three steps.
            </h2>

            <p className="mt-5 text-lg text-gray-500">
              Setting up your business shouldn't be complicated.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            <Step
              number="01"
              icon={Users}
              title="Create your account"
              description="Register your account and get started with Storler."
            />

            <Step
              number="02"
              icon={Store}
              title="Set up your business"
              description="Add your business information, products, stores and staff."
            />

            <Step
              number="03"
              icon={Zap}
              title="Start managing"
              description="Record sales, manage inventory and monitor your business."
            />
          </div>
        </div>
      </section>

      {/* DOWNLOAD APP SECTION */}
      <section id="download" className="relative overflow-hidden bg-[#17152F] py-24">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-[100px]" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-indigo-200">
              <Smartphone size={16} />
              Storler mobile app
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Your business.
              <span className="block text-indigo-300">
                In your pocket.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Take control of your business wherever you go.
              Download Storler and manage your daily operations
              from your mobile device.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">

              <a
                href={APP_DOWNLOADS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-4 text-[#172033] transition hover:-translate-y-1 hover:bg-gray-100"
              >
                <Play size={25} fill="currentColor" />
                <span>
                  <span className="block text-xs text-gray-500">
                    GET IT ON
                  </span>
                  <span className="font-bold">Google Play</span>
                </span>
              </a>

              <a
                href={APP_DOWNLOADS.appleStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-4 text-[#172033] transition hover:-translate-y-1 hover:bg-gray-100"
              >
                <Smartphone size={25} />
                <span>
                  <span className="block text-xs text-gray-500">
                    DOWNLOAD ON THE
                  </span>
                  <span className="font-bold">App Store</span>
                </span>
              </a>

            </div>

            <div className="mt-6">
              <a
                href={APP_DOWNLOADS.apk}
                download
                className="inline-flex items-center gap-2 font-semibold text-indigo-300 transition hover:text-white"
              >
                <Download size={19} />
                Download Android APK directly
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-3xl" />

            <div className="relative mx-auto max-w-[310px] rounded-[40px] border-[7px] border-[#3B3859] bg-white p-3 shadow-2xl">
              <div className="overflow-hidden rounded-[29px] bg-[#F7F7FF]">
                <div className="flex items-center justify-between bg-white px-5 py-5">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-[#5145CD] p-2 text-white">
                      <Store size={19} />
                    </div>
                    <span className="font-extrabold text-[#172033]">
                      storler.
                    </span>
                  </div>
                  <Menu size={20} className="text-gray-500" />
                </div>

                <div className="p-5">
                  <p className="text-sm text-gray-500">
                    Business overview
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#172033]">
                    Welcome back!
                  </h3>

                  <div className="mt-6 rounded-2xl bg-[#5145CD] p-5 text-white">
                    <p className="text-sm text-indigo-200">
                      Manage your business
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <Store size={32} />
                      <ArrowUpRight size={23} />
                    </div>
                    <p className="mt-4 text-lg font-bold">
                      Your business, organized.
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      { icon: Receipt, label: "Sales" },
                      { icon: Package, label: "Inventory" },
                      { icon: Users, label: "Staff" },
                      { icon: BarChart3, label: "Reports" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="rounded-xl border border-gray-100 bg-white p-4"
                        >
                          <Icon size={22} className="text-[#5145CD]" />
                          <p className="mt-3 text-sm font-semibold text-gray-700">
                            {item.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="scroll-mt-24 bg-[#F8F9FC] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#5145CD]">
              Flexible plans
            </span>

            <h2 className="mt-4 text-4xl font-extrabold text-[#172033] sm:text-5xl">
              The right plan for your growth.
            </h2>

            <p className="mt-5 text-lg text-gray-500">
              Start free. Upgrade when your business needs more.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            <PricingCard
              name="Free"
              price="₦0"
              period="forever"
              description="For individual shop owners getting started."
              features={[
                "1 business, 1 store",
                "Up to 30 products",
                "Unlimited sales",
                "Basic reports",
                "Digital receipts",
              ]}
            />

            <PricingCard
              name="Basic"
              price="₦3,500"
              period="per month"
              description="For growing businesses that need more room."
              features={[
                "Up to 500 products",
                "3 staff members",
                "Full inventory management",
                "Customer & supplier tracking",
                "CSV exports",
              ]}
            />

            <PricingCard
              name="Professional"
              price="₦8,500"
              period="per month"
              description="For multi-branch businesses that need more control."
              highlighted
              features={[
                "Up to 3 stores",
                "Unlimited products",
                "10 staff members",
                "Full warehouse management",
                "Advanced analytics",
                "Priority support",
              ]}
            />

            <PricingCard
              name="Enterprise"
              price="₦20,000"
              period="per month"
              description="For chains, distributors and franchises."
              features={[
                "Unlimited stores",
                "Unlimited products",
                "Unlimited staff",
                "Enterprise web dashboard",
                "API access",
                "Dedicated account manager",
              ]}
              cta="Contact sales"
            />

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-3xl px-5">

          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#5145CD]">
              Frequently asked questions
            </span>

            <h2 className="mt-4 text-4xl font-extrabold text-[#172033]">
              Got questions?
            </h2>

            <p className="mt-4 text-gray-500">
              Here's what you need to know about Storler.
            </p>
          </div>

          <div className="space-y-4">
            <Faq
              question="Is there really a free plan?"
              answer="Yes. The Free plan is available without a subscription fee. You can upgrade when your business needs additional features."
            />

            <Faq
              question="Can I try Storler before paying?"
              answer="Yes. Paid plans include a 14-day free trial. You can explore the available features before deciding which plan works for your business."
            />

            <Faq
              question="Can I manage multiple stores?"
              answer="Yes. Storler supports multiple stores depending on your subscription plan, helping you manage different branches from one platform."
            />

            <Faq
              question="Which currencies are supported?"
              answer="Storler supports NGN, USD, GBP, EUR, KES and GHS. You can configure the currency for your business."
            />

            <Faq
              question="Can I download Storler on Android?"
              answer="Yes. You can download Storler through Google Play when available, or use the direct Android APK download provided on this website."
            />

            <Faq
              question="Is my business data secure?"
              answer="Storler is designed with secure account access, protected business operations and access controls to help safeguard your information."
            />

            <Faq
              question="Can I export my business data?"
              answer="Yes. Paid plans include CSV and Excel export capabilities for supported business records."
            />
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#5145CD] px-6 py-20 text-center sm:px-12">

          <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Your business deserves better management.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-100">
              Simplify your operations, stay organized and take
              your business to the next level with Storler.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-[#5145CD] shadow-xl transition hover:-translate-y-1 hover:bg-gray-100"
              >
                Create your free account
                <ArrowRight size={19} />
              </Link>

              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Download the app
                <Download size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* HERO SLIDESHOW ANIMATIONS */}
      <style jsx>{`
        .hero-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          animation: heroSlideshow 15s infinite;
        }

        .hero-slide-one {
          animation-delay: 0s;
        }

        .hero-slide-two {
          animation-delay: 5s;
        }

        .hero-slide-three {
          animation-delay: 10s;
        }

        @keyframes heroSlideshow {
          0% {
            opacity: 0;
            transform: translateX(35px) scale(1.03);
          }
          5% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
          30% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
          36% {
            opacity: 0;
            transform: translateX(-35px) scale(0.98);
          }
          100% {
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-slide {
            animation: none;
          }

          .hero-slide-one {
            opacity: 1;
          }
        }
      `}</style>

    </main>
  );
}

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

function Feature({ icon: Icon, title, description }: any) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/50">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-[#5145CD] transition group-hover:bg-[#5145CD] group-hover:text-white">
        <Icon size={26} />
      </div>

      <h3 className="text-xl font-bold text-[#172033]">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-500">
        {description}
      </p>
    </div>
  );
}

function ShowcaseItem({ icon: Icon, title, description }: any) {
  return (
    <div className="flex items-start gap-4">
      <div className="rounded-xl bg-indigo-100 p-3 text-[#5145CD]">
        <Icon size={23} />
      </div>

      <div>
        <h3 className="font-bold text-[#172033]">
          {title}
        </h3>
        <p className="mt-1 leading-6 text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function Step({ number, icon: Icon, title, description }: any) {
  return (
    <div className="relative rounded-2xl border border-gray-100 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-[#5145CD]">
          <Icon size={26} />
        </div>

        <span className="text-4xl font-extrabold text-indigo-100">
          {number}
        </span>
      </div>

      <h3 className="mt-8 text-xl font-bold text-[#172033]">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-500">
        {description}
      </p>
    </div>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  cta = "Get started",
}: any) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-7 transition duration-300 hover:-translate-y-2 ${
        highlighted
          ? "border-2 border-[#5145CD] bg-white shadow-2xl shadow-indigo-100"
          : "border border-gray-200 bg-white hover:shadow-xl"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#5145CD] px-5 py-2 text-xs font-bold tracking-wide text-white shadow-lg">
          MOST POPULAR
        </div>
      )}

      <h3 className="text-xl font-bold text-[#172033]">
        {name}
      </h3>

      <div className="mt-5">
        <span className="text-4xl font-extrabold tracking-tight text-[#172033]">
          {price}
        </span>
        <span className="ml-1 text-sm text-gray-500">
          / {period}
        </span>
      </div>

      <p className="mt-4 min-h-[48px] text-sm leading-6 text-gray-500">
        {description}
      </p>

      <div className="my-7 h-px bg-gray-100" />

      <ul className="mb-8 flex-1 space-y-4">
        {features.map((feature: string) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
            <Check size={18} className="mt-0.5 shrink-0 text-green-600" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/signup"
        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition ${
          highlighted
            ? "bg-[#5145CD] text-white shadow-lg shadow-indigo-200 hover:bg-[#4035B5]"
            : "border border-gray-200 bg-white text-[#172033] hover:border-[#5145CD] hover:text-[#5145CD]"
        }`}
      >
        {cta}
        <ArrowRight size={17} />
      </Link>
    </div>
  );
}

function Faq({ question, answer }: any) {
  return (
    <details className="group rounded-xl border border-gray-200 bg-white p-6 transition open:border-indigo-200 open:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-[#172033]">
        {question}

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[#5145CD] transition group-open:rotate-180">
          <ChevronDown size={19} />
        </span>
      </summary>

      <p className="mt-5 border-t border-gray-100 pt-4 leading-7 text-gray-500">
        {answer}
      </p>
    </details>
  );
}
