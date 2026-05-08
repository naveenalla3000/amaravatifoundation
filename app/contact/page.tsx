import type { Metadata } from "next";
import { Mail, MessageCircle, PhoneCall } from "lucide-react";

import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Amaravati Foundation for donations, medical tourism consultation, education counseling, or partnerships.",
  openGraph: {
    title: "Contact Amaravati Foundation",
    description: "Global inquiries for education access, healthcare support, and philanthropic collaboration.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Connect with Our Global Education & Healthcare Team"
        description="Whether you are a donor, student, patient family, or strategic partner, we are ready to support your next step."
      />
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_0.9fr] lg:px-10">
        <form className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8">
          <h2 className="font-serif text-3xl text-[#0B1F3A]">Send an inquiry</h2>
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Full Name" />
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Email Address" />
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Country" />
          <select className="w-full rounded-xl border border-slate-300 px-4 py-3">
            <option>Inquiry Type</option>
            <option>Donation</option>
            <option>Medical Tourism</option>
            <option>Education Consultation</option>
            <option>Partnership / CSR</option>
          </select>
          <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3" rows={5} placeholder="Tell us more..." />
          <button className="rounded-full bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#122c51]">
            Submit Inquiry
          </button>
        </form>
        <div className="space-y-6">
          <article className="rounded-3xl border border-slate-200 bg-white p-7">
            <h3 className="font-serif text-2xl text-[#0B1F3A]">Direct Channels</h3>
            <p className="mt-4 flex items-center gap-2 text-slate-700">
              <Mail size={16} /> connect@amaravatifoundation.org
            </p>
            <p className="mt-2 flex items-center gap-2 text-slate-700">
              <PhoneCall size={16} /> +91 98765 43210
            </p>
            <a
              href="https://wa.me/919876543210"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-white p-7">
            <h3 className="font-serif text-2xl text-[#0B1F3A]">International Inquiry Desk</h3>
            <p className="mt-3 text-slate-600">
              Dedicated support for overseas students, patient families, and cross-border institutions.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-slate-100 p-7">
            <h3 className="font-serif text-2xl text-[#0B1F3A]">Map Placeholder</h3>
            <div className="mt-4 h-52 rounded-2xl bg-slate-200" />
          </article>
        </div>
      </section>
    </>
  );
}
