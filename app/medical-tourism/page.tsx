import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/page-hero";
import { LinkButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Medical Tourism",
  description:
    "International patient assistance in India including hospital matching, visa support, recovery coordination, and affordable care.",
  openGraph: {
    title: "Medical Tourism India | Amaravati Foundation",
    description: "Premium cross-border patient support with transparent care and compassionate logistics.",
  },
};

export default function MedicalTourismPage() {
  return (
    <>
      <PageHero
        eyebrow="Medical Tourism"
        title="Global Patient Care Pathways with India’s Most Trusted Healthcare Partners"
        description="Affordable treatment, internationally benchmarked hospitals, and end-to-end patient family support."
      />
      <section className="mx-auto w-full max-w-7xl space-y-16 px-6 py-20 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <SectionHeading
              eyebrow="Why India"
              title="High-quality care at significantly lower cost without compromising outcomes."
            />
            <p className="text-slate-600">
              India offers internationally accredited hospitals, specialist expertise, and integrated recovery services at
              a fraction of global treatment costs.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">Cardiac Surgery</p>
                <p className="font-semibold text-[#0B1F3A]">Up to 70% cost savings</p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">Orthopedic Procedures</p>
                <p className="font-semibold text-[#0B1F3A]">Up to 65% cost savings</p>
              </article>
            </div>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1200&q=80"
              alt="International patient consultation with doctor"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {["Medical Review", "Hospital Matching", "Visa & Travel", "Recovery Tourism"].map((step, idx) => (
            <article key={step} className="rounded-3xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">Step {idx + 1}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#0B1F3A]">{step}</h3>
            </article>
          ))}
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-8">
          <h3 className="font-serif text-3xl text-[#0B1F3A]">International Patient Consultation Form</h3>
          <form className="mt-6 grid gap-4 md:grid-cols-2">
            <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder="Full Name" />
            <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder="Country of Residence" />
            <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder="Email Address" />
            <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder="Medical Concern" />
            <textarea
              className="rounded-xl border border-slate-300 px-4 py-3 md:col-span-2"
              rows={4}
              placeholder="Share treatment history or goals"
            />
            <div className="md:col-span-2">
              <LinkButton href="/contact">Request Secure Consultation</LinkButton>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
