import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PolicyLayout = ({ eyebrow, title, lastUpdated, children, testid }) => (
  <div data-testid={testid}>
    <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-[#1F3D2F]/70 hover:text-[#1F3D2F] text-sm mb-8" data-testid={`${testid}-back`}>
          <ArrowLeft size={16} /> Back to home
        </Link>
        <div className="mt-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">{eyebrow}</span>
        </div>
        <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F]">
          {title}
        </h1>
        <p className="mt-4 text-sm text-[#1F3D2F]/55">Last updated: {lastUpdated}</p>
      </div>
    </section>

    <section className="px-6 md:px-12 pb-24">
      <article className="max-w-3xl mx-auto space-y-8 text-[#1F3D2F]/80 leading-relaxed text-[17px]">
        {children}
      </article>
    </section>
  </div>
);

export const Privacy = () => (
  <PolicyLayout
    eyebrow="Privacy"
    title="Privacy Policy"
    lastUpdated="December 2025"
    testid="privacy-page"
  >
    <p>
      Pawmino respects your privacy. This policy explains what information we collect when you
      visit pawmino.in, how we use it and the choices available to you.
    </p>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Information we collect</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Information you provide via our contact form (name, email, message).</li>
        <li>Basic analytics data (pages viewed, device type, anonymised location) to help us improve the site.</li>
        <li>Cookies used by our analytics tools — you can disable them in your browser settings.</li>
      </ul>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">How we use it</h2>
      <p>
        We use this information only to respond to your enquiries and to improve our products and
        website. We do not sell or share your personal data with third parties for marketing
        purposes.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Purchases on Amazon</h2>
      <p>
        Pawmino products are sold exclusively through Amazon India. When you purchase from Amazon,
        your transaction is governed by Amazon&apos;s privacy policy and terms — not ours.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Your choices</h2>
      <p>
        To request access, correction or deletion of any data you&apos;ve shared with us via the
        contact form, email us at{" "}
        <a href="mailto:pets.pawmino@gmail.com" className="text-[#E07A3C] hover:underline">
          pets.pawmino@gmail.com
        </a>
        .
      </p>
    </div>
  </PolicyLayout>
);

export const Terms = () => (
  <PolicyLayout
    eyebrow="Terms"
    title="Terms of Use"
    lastUpdated="December 2025"
    testid="terms-page"
  >
    <p>
      By accessing pawmino.in, you agree to the terms below. If you do not agree, please do not
      use this website.
    </p>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">About this website</h2>
      <p>
        pawmino.in is the official brand website for Pawmino. It is an informational platform —
        all product purchases are completed on Amazon India. This site does not process payments
        or accept orders directly.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Content & brand</h2>
      <p>
        All content on this website — including the Pawmino name, logo, product images, copy,
        designs and graphics — is the property of Pawmino. You may not reproduce, distribute or
        commercially use this content without our written permission.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Product information</h2>
      <p>
        We make every effort to ensure that product descriptions, specifications and imagery are
        accurate. However, the live product listings on Amazon are the source of truth for
        pricing, availability and final specifications.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Liability</h2>
      <p>
        Pawmino is not liable for any indirect or incidental damages arising from the use of this
        website or its content. Product warranty and liability terms are governed by the
        manufacturer warranty and Amazon&apos;s applicable policies at the time of purchase.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Contact</h2>
      <p>
        For any questions about these terms, email{" "}
        <a href="mailto:pets.pawmino@gmail.com" className="text-[#E07A3C] hover:underline">
          pets.pawmino@gmail.com
        </a>
        .
      </p>
    </div>
  </PolicyLayout>
);

export const Returns = () => (
  <PolicyLayout
    eyebrow="Returns"
    title="Returns Policy"
    lastUpdated="December 2025"
    testid="returns-page"
  >
    <p>
      Pawmino products are sold exclusively through Amazon India. As such, all returns,
      replacements and refunds are handled directly by Amazon under their standard policies at
      the time of purchase.
    </p>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Where to find your return options</h2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Sign in to your Amazon account.</li>
        <li>Go to <em>Your Orders</em>.</li>
        <li>Locate your Pawmino purchase and choose the available return or replacement option, if eligible.</li>
        <li>Follow Amazon&apos;s on-screen instructions.</li>
      </ol>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">Manufacturer warranty</h2>
      <p>
        Every Pawmino product comes with a manufacturer warranty against defects in materials or
        workmanship. If you believe your product has a defect within the warranty period, please
        email us with your Amazon order ID and a brief description of the issue at{" "}
        <a href="mailto:pets.pawmino@gmail.com" className="text-[#E07A3C] hover:underline">
          pets.pawmino@gmail.com
        </a>{" "}
        and our team will assist you.
      </p>
    </div>

    <div>
      <h2 className="font-heading text-2xl text-[#1F3D2F] mb-3">A note on quality</h2>
      <p>
        We stand behind every Pawmino product. If something isn&apos;t right, we want to know — your
        feedback genuinely helps us improve.
      </p>
    </div>
  </PolicyLayout>
);
