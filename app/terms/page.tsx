import Link from "next/link";

const sections = [
  {
    title: "1. Agreement to these terms",
    content: [
      "These Terms of Service govern your access to and use of Storler, including its website, mobile applications, software, and related services.",
      "By creating an account or using Storler, you agree to these Terms. If you do not agree, you must not use the service.",
    ],
  },
  {
    title: "2. The Storler service",
    content: [
      "Storler provides business and store management tools. Depending on your plan and the features made available, these may include inventory management, sales recording, receipts, staff management, multiple-store management, reports, and related functionality.",
      "Features may change, be improved, or be discontinued. Some features may require a paid subscription or a compatible device, internet connection, or third-party service.",
    ],
  },
  {
    title: "3. Eligibility and account registration",
    content: [
      "You must have the legal capacity to enter into an agreement to use Storler. If you create an account on behalf of a business or organisation, you confirm that you are authorised to act for that business or organisation.",
      "You must provide accurate registration information and keep your account details up to date.",
      "You are responsible for maintaining the confidentiality of your login credentials and for activities carried out through your account. Notify us promptly if you suspect unauthorised access.",
    ],
  },
  {
    title: "4. Business accounts and staff access",
    content: [
      "If you are a business owner or administrator, you are responsible for managing your business account, store settings, staff access, and permissions.",
      "You should only grant access to individuals who are authorised to use the relevant business information and features.",
      "You remain responsible for activity carried out by users you authorise, subject to applicable law.",
    ],
  },
  {
    title: "5. Your data and responsibilities",
    content: [
      "You retain responsibility for the business information and records you enter, upload, or manage through Storler.",
      "You must ensure that you have the necessary rights and permissions to use any information you provide, including customer and employee information.",
      "You are responsible for checking the accuracy of your stock records, prices, sales entries, receipts, reports, and other business data. Storler is a management tool and does not replace your own accounting, audit, tax, or regulatory obligations.",
      "You should maintain appropriate independent backups of important business records where necessary.",
    ],
  },
  {
    title: "6. Subscriptions, fees, and payments",
    content: [
      "Some Storler features may be available through free or paid plans. The features, usage limits, prices, and billing periods applicable to a plan will be presented when that plan is offered.",
      "By purchasing a paid plan, you authorise the applicable payment provider or app marketplace to process the payment under its terms and payment procedures.",
      "Subscription renewals, cancellations, upgrades, downgrades, and refunds may be subject to the terms displayed at purchase and the rules of the relevant payment provider or app marketplace.",
      "You are responsible for reviewing the plan and price before confirming a purchase. We will not treat an unconfirmed or unpublished price as an agreed fee.",
    ],
  },
  {
    title: "7. Acceptable use",
    content: [
      "You must not use Storler for unlawful activities, fraud, harassment, infringement of another person's rights, or any activity that violates applicable laws.",
      "You must not attempt to gain unauthorised access to accounts, systems, or data; interfere with the security or operation of the service; distribute malicious software; or reverse engineer or exploit the platform except where such restriction is prohibited by law.",
      "You must not use Storler in a way that disrupts the service or negatively affects other users.",
    ],
  },
  {
    title: "8. Third-party services",
    content: [
      "Storler may integrate with or rely on third-party services, including payment providers, app marketplaces, hosting providers, and other technology services.",
      "Those services may be governed by separate terms and privacy policies. Storler is not responsible for third-party services to the extent that they are outside our control.",
    ],
  },
  {
    title: "9. Availability and service changes",
    content: [
      "We aim to make Storler reliable and accessible, but uninterrupted availability cannot be guaranteed. The service may be unavailable due to maintenance, upgrades, network issues, security incidents, or circumstances outside our reasonable control.",
      "We may modify, suspend, or discontinue features where reasonably necessary for operational, technical, security, or business reasons. Where appropriate, we will provide notice of material changes.",
    ],
  },
  {
    title: "10. Intellectual property",
    content: [
      "Storler and its associated software, branding, designs, interfaces, and materials are owned by or licensed to the relevant rights holders and are protected by applicable intellectual property laws.",
      "We grant you a limited, non-exclusive, non-transferable, revocable right to use the service for your lawful business or personal administration purposes in accordance with these Terms.",
      "You may not copy, sell, distribute, or commercially exploit Storler's software or branding without prior written permission, except where permitted by law.",
    ],
  },
  {
    title: "11. Suspension and termination",
    content: [
      "You may stop using Storler and request account closure through the available account or support process.",
      "We may suspend or restrict access where reasonably necessary to protect the service, investigate suspected misuse, comply with law, address security risks, or enforce these Terms.",
      "Where appropriate and legally permitted, we will provide notice and an opportunity to resolve the issue before taking action.",
      "Termination does not remove obligations or liabilities that arose before termination. Data handling after account closure is governed by our Privacy Policy and applicable law.",
    ],
  },
  {
    title: "12. Disclaimers",
    content: [
      "To the extent permitted by law, Storler is provided on an available basis without a guarantee that it will meet every business requirement or operate without errors or interruptions.",
      "You are responsible for decisions made using information displayed by Storler. You should independently verify important financial, inventory, tax, and operational records.",
      "Nothing in these Terms excludes a consumer or other legal right that cannot lawfully be excluded.",
    ],
  },
  {
    title: "13. Limitation of liability",
    content: [
      "To the extent permitted by applicable law, Storler will not be liable for indirect, incidental, special, or consequential losses arising from your use of the service, including loss of anticipated profits, business opportunities, or data.",
      "Nothing in these Terms limits liability where doing so would be unlawful, including liability that cannot be excluded under applicable law.",
      "Any further limitation or allocation of liability must be interpreted subject to applicable mandatory legal protections.",
    ],
  },
  {
    title: "14. Changes to these Terms",
    content: [
      "We may revise these Terms to reflect changes to Storler, our business practices, or applicable laws. Updated Terms will be published on this page with a revised effective date.",
      "Where required by law, we will provide additional notice or obtain consent before material changes take effect.",
    ],
  },
  {
    title: "15. Governing law and disputes",
    content: [
      "These Terms are intended to be governed by the laws of the Federal Republic of Nigeria, subject to any mandatory legal protections that apply to you.",
      "The parties should first attempt to resolve disputes through good-faith communication. Nothing in this section prevents either party from exercising rights available under applicable law.",
    ],
  },
  {
    title: "16. Contact",
    content: [
      "If you have questions about these Terms or need assistance with the service, please contact Storler through the Contact page on our website.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F8F8FC] px-6 py-16 text-[#17152F] md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl bg-[#17152F] p-8 text-white md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-5 text-white/70">
            The terms that apply when you use Storler.
          </p>
          <p className="mt-6 text-sm text-white/50">
            Effective date: [Insert effective date]
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
          <strong>Publication note:</strong> This is a draft for your review,
          not legal advice. Confirm the actual subscription, cancellation,
          refund, liability, and account-termination policies before
          publication. Have a Nigerian legal professional review the final
          terms.
        </div>

        <article className="mt-8 rounded-3xl border border-gray-100 bg-white p-7 shadow-sm md:p-12">
          <p className="leading-8 text-gray-600">
            Welcome to Storler. These Terms of Service explain the conditions
            under which you may access and use the Storler platform.
          </p>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold">{section.title}</h2>
                <div className="mt-4 space-y-3">
                  {section.content.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-8 text-gray-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        <p className="mt-8 text-center text-sm text-gray-500">
          Questions about these terms?{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#5145CD] hover:underline"
          >
            Contact Storler
          </Link>
          .
        </p>
      </div>
    </main>
  );
}