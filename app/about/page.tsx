import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Building2,
  CheckCircle2,
  Receipt,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Boxes,
    title: "Inventory management",
    description:
      "Keep track of products, stock levels, and inventory movements so you can make better stock decisions.",
  },
  {
    icon: Receipt,
    title: "Sales and receipts",
    description:
      "Record business transactions and provide customers with clear, professional receipts.",
  },
  {
    icon: Users,
    title: "Staff management",
    description:
      "Organise your team and manage staff access to the tools they need for their work.",
  },
  {
    icon: BarChart3,
    title: "Business reports",
    description:
      "Get a clearer view of business activity through reports that help you understand performance.",
  },
  {
    icon: Building2,
    title: "Multiple stores",
    description:
      "Manage more than one store or business location from a connected management experience.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F8FC] text-[#17152F]">
      <section className="relative overflow-hidden bg-[#17152F] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#5145CD]/30 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <span className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-purple-200">
            About Storler
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Better tools for better-run businesses.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Storler is an all-in-one business and store management platform
            designed to help businesses organise their daily operations,
            manage inventory, record sales, and understand their performance.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6558E8] px-6 py-3.5 font-semibold text-white transition hover:bg-[#766CF0]"
            >
              Get started <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5145CD]">
              Why Storler
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Run your business with greater clarity and control.
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Managing a business involves more than making sales. Owners also
              need to monitor stock, organise employees, maintain transaction
              records, and understand what is happening across their stores.
            </p>
            <p className="mt-4 leading-8 text-gray-600">
              Storler brings these everyday management activities together in
              one platform, helping business owners spend less time juggling
              disconnected processes and more time focusing on their customers
              and growth.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-indigo-950/5">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0EFFF] text-[#5145CD]">
              <Building2 size={28} />
            </div>
            <h3 className="text-xl font-bold">One connected workspace</h3>
            <p className="mt-3 leading-7 text-gray-600">
              Bring essential store operations into a single management
              experience, with tools designed around the practical needs of
              running a business.
            </p>
            <div className="mt-7 space-y-4">
              {[
                "Organise products and inventory",
                "Record sales and transactions",
                "Manage staff and store activity",
                "Review business reports",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-[#5145CD]" size={19} />
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5145CD]">
              What you can do
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              The essential tools for everyday store operations.
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Storler brings together practical tools to help you manage the
              moving parts of your business.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-100 bg-[#FAFAFE] p-7 transition hover:-translate-y-1 hover:border-purple-100 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFEEFF] text-[#5145CD]">
                  <Icon size={23} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#17152F] px-8 py-14 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Make managing your business simpler.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
            Explore Storler and bring your everyday store management activities
            into one connected platform.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#6558E8] px-6 py-3.5 font-semibold transition hover:bg-[#766CF0]"
          >
            Create your account <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}