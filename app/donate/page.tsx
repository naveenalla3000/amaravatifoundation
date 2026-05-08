import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { LinkButton } from "@/components/ui/button";
import { donationTiers } from "@/data/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support scholarships, patient assistance, and rural health impact through transparent and secure giving options.",
  openGraph: {
    title: "Donate | Amaravati Foundation",
    description: "Premium, transparent, and impact-driven donation experience.",
  },
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Your Contribution Becomes Opportunity, Dignity, and Hope"
        description="Support measurable impact across scholarships, international patient assistance, and rural community healthcare."
      />
      <section className="mx-auto w-full max-w-7xl space-y-14 px-6 py-20 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
          <h2 className="font-serif text-3xl text-[#0B1F3A] md:text-5xl">Choose a giving tier</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {donationTiers.map((tier) => (
              <article key={tier.amount} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-2xl font-bold text-[#1D4ED8]">{tier.amount}</p>
                <p className="mt-2 text-sm text-slate-600">{tier.impact}</p>
                <button className="mt-5 w-full rounded-full bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122c51]">
                  Select Tier
                </button>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#C9A227]/30 bg-[#C9A227]/10 p-5">
            <p className="flex items-center gap-2 font-semibold text-[#0B1F3A]">
              <HeartHandshake size={18} /> Monthly Giving Option
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Become a sustaining supporter and help us plan long-term education and healthcare interventions with confidence.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-8">
            <h3 className="font-serif text-3xl text-[#0B1F3A]">Sponsor a Student</h3>
            <p className="mt-3 text-slate-600">
              Fund admissions support, scholarship access, and mentorship for first-generation global learners.
            </p>
            <div className="mt-6">
              <LinkButton href="/contact">Start Student Sponsorship</LinkButton>
            </div>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-white p-8">
            <h3 className="font-serif text-3xl text-[#0B1F3A]">Sponsor a Patient</h3>
            <p className="mt-3 text-slate-600">
              Enable life-saving care by supporting treatment logistics, accommodation, and recovery services.
            </p>
            <div className="mt-6">
              <LinkButton href="/medical-tourism">Support Patient Assistance</LinkButton>
            </div>
          </article>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-8 md:p-10">
          <h3 className="font-serif text-3xl text-[#0B1F3A]">CSR & Philanthropic Partnerships</h3>
          <p className="mt-3 max-w-3xl text-slate-700">
            We co-create high-trust CSR initiatives with measurable outcomes, quarterly governance reviews, and documented impact.
          </p>
          <div className="mt-6">
            <LinkButton href="/partnerships">Discuss CSR Collaboration</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
