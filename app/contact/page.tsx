"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General enquiry",
    message: "",
  });

  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!CONTACT_EMAIL) {
      setError(
        "Our contact email has not been configured yet. Please try again later."
      );
      return;
    }

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      "",
      form.message,
    ].join("\n");

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <main className="min-h-screen bg-[#F8F8FC] px-6 py-16 text-[#17152F] md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-[#EFEEFF] px-4 py-2 text-sm font-semibold text-[#5145CD]">
            Contact Storler
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            We would love to hear from you.
          </h1>
          <p className="mt-5 leading-8 text-gray-600">
            Have a question about Storler, need assistance, or want to discuss
            how it could work for your business? Send us a message.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl bg-[#17152F] p-8 text-white md:p-10">
            <h2 className="text-2xl font-bold">Get in touch</h2>
            <p className="mt-4 leading-7 text-white/65">
              Choose the most relevant subject and tell us how we can help.
              Our team can direct your enquiry to the right place.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-purple-200">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="mt-1 break-all text-sm text-white/65">
                    {CONTACT_EMAIL || "Contact email to be configured"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-purple-200">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">Support enquiries</h3>
                  <p className="mt-1 text-sm leading-6 text-white/65">
                    Contact us about account access, store management,
                    subscriptions, or general product questions.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm leading-6 text-white/70">
                To help us assist you, include the email address associated
                with your Storler account when contacting support.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-indigo-950/5 md:p-10">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-sm text-gray-500">
              Complete the form below to prepare an email to our team.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6558E8] focus:ring-4 focus:ring-[#6558E8]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6558E8] focus:ring-4 focus:ring-[#6558E8]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Subject
                </label>
                <select
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#6558E8] focus:ring-4 focus:ring-[#6558E8]/10"
                >
                  <option>General enquiry</option>
                  <option>Technical support</option>
                  <option>Account and login</option>
                  <option>Billing and subscriptions</option>
                  <option>Business partnership</option>
                  <option>Feedback and suggestions</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="How can we help you?"
                  className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6558E8] focus:ring-4 focus:ring-[#6558E8]/10"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5145CD] px-6 py-4 font-semibold text-white transition hover:bg-[#4035B5]"
              >
                Prepare message <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="/signup"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5145CD] hover:underline"
          >
            New to Storler? Create an account <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </main>
  );
}