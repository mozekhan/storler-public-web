import Link from "next/link";

const sections = [
  {
    title: "1. Introduction",
    content: [
      "This Privacy Policy explains how Storler collects, uses, stores, and protects information when you access or use the Storler website, applications, and related services.",
      "By using Storler, you acknowledge that you have read this policy. If you do not agree with it, please discontinue use of the services.",
    ],
  },
  {
    title: "2. Information we may collect",
    content: [
      "Account information: Information you provide when registering, such as your name, email address, telephone number, and authentication details.",
      "Business information: Information about your business, stores, products, inventory, sales, transactions, employees, and other records you choose to manage through Storler.",
      "Device and technical information: Information such as device type, operating system, application version, browser details, IP address, and diagnostic information where available.",
      "Usage information: Information about how you interact with Storler, including features used, actions performed, and service activity.",
      "Support communications: Information you provide when contacting us for help, reporting an issue, or sending feedback.",
    ],
  },
  {
    title: "3. How we use information",
    content: [
      "We may use information to create and manage accounts, provide store management features, process transactions and subscription-related requests, maintain business records, and provide customer support.",
      "We may also use information to improve our products, troubleshoot technical issues, protect the platform, prevent misuse, communicate important service updates, and comply with applicable legal obligations.",
    ],
  },
  {
    title: "4. Business data and user responsibility",
    content: [
      "You are responsible for the accuracy and lawfulness of the information you enter into Storler, including product records, customer information, employee information, and transaction records.",
      "If you enter personal information about customers, employees, or other individuals, you must have an appropriate legal basis and provide any notices required by applicable data protection laws.",
      "You should not enter information that you are not authorised to provide or manage.",
    ],
  },
  {
    title: "5. Sharing of information",
    content: [
      "Storler does not need to make your business records publicly available to provide its services. We may share information with service providers that help us operate the platform, such as hosting, infrastructure, payment processing, communications, security, and analytics providers.",
      "We may also disclose information where required by law, to respond to valid legal processes, to protect the rights and safety of users or the platform, or in connection with a business transfer where permitted by law.",
      "Service providers should only process information as necessary to provide their contracted services and subject to appropriate safeguards.",
    ],
  },
  {
    title: "6. Payments and subscriptions",
    content: [
      "Where paid plans or digital subscriptions are offered, payment processing may be handled by third-party payment providers or app marketplace operators.",
      "Storler may receive limited payment-related information, such as transaction references, payment status, subscription status, and plan details. Full payment card details should be handled by the relevant payment provider rather than stored directly by Storler unless expressly disclosed.",
      "Payment providers and app marketplaces may have their own privacy policies and terms.",
    ],
  },
  {
    title: "7. Data security",
    content: [
      "We use reasonable technical and organisational measures designed to protect information against unauthorised access, alteration, disclosure, or destruction.",
      "No internet-based service can guarantee absolute security. You should use a strong password, protect your devices, restrict staff permissions appropriately, and notify us if you suspect unauthorised access to your account.",
    ],
  },
  {
    title: "8. Data retention",
    content: [
      "We retain information for as long as reasonably necessary to provide the services, maintain business and transaction records, resolve disputes, enforce agreements, and meet legal or regulatory requirements.",
      "Retention periods may differ depending on the type of information and the reason it was collected. Some information may remain in secure backups for a limited period after deletion from active systems.",
    ],
  },
  {
    title: "9. Your privacy rights",
    content: [
      "Depending on applicable law, you may have rights to request access to, correction of, deletion of, or restriction of certain personal information. You may also have the right to object to certain processing or request a copy of information in a portable format.",
      "To make a privacy request, contact us using the contact details published on this website. We may need to verify your identity before responding.",
    ],
  },
  {
    title: "10. Children's privacy",
    content: [
      "Storler is a business management service and is not designed to knowingly collect personal information from children who are not legally permitted to use the service. If you believe a child has provided personal information inappropriately, contact us.",
    ],
  },
  {
    title: "11. Changes to this policy",
    content: [
      "We may update this Privacy Policy as the service, our practices, or applicable laws change. Where appropriate, we will publish the updated version and revise the effective date.",
      "Your continued use of Storler after an updated policy takes effect will be subject to the revised policy, to the extent permitted by law.",
    ],
  },
  {
    title: "12. Contact us",
    content: [
      "For questions, concerns, or requests relating to this Privacy Policy or the handling of personal information, please contact Storler through the Contact page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F8F8FC] px-6 py-16 text-[#17152F] md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl bg-[#17152F] p-8 text-white md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-5 text-white/70">
            How Storler collects, uses, and protects information.
          </p>
          <p className="mt-6 text-sm text-white/50">
            Effective date: [Insert effective date]
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
          <strong>Publication note:</strong> This is a draft policy. Before
          publishing, confirm your actual data practices, service providers,
          retention periods, international data transfers, and privacy contact
          details. Obtain legal review for compliance with applicable Nigerian
          data protection requirements.
        </div>

        <article className="mt-8 rounded-3xl border border-gray-100 bg-white p-7 shadow-sm md:p-12">
          <p className="leading-8 text-gray-600">
            Storler respects the privacy of its users. This policy applies to
            information processed through the Storler website, mobile
            applications, and associated services.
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
          Have a privacy question?{" "}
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