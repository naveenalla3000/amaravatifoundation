import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { LinkButton } from "@/components/ui/button";
import { partnerLogos } from "@/data/site";

export const metadata: Metadata = {
  title: "Partnerships",
  description: "Collaborate with Amaravati Foundation through CSR alliances, university pathways, and healthcare partnerships.",
  openGraph: {
    title: "Partnerships | Amaravati Foundation",
    description: "Strategic collaborations across NGOs, universities, hospitals, and corporate impact teams.",
  },
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Build High-Trust Alliances for Education and Healthcare Impact"
        description="We partner with institutions, CSR teams, universities, and NGOs to scale outcomes responsibly."
      />
      <section className="mx-auto w-full max-w-7xl space-y-12 px-6 py-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {["CSR Programs", "University Collaborations", "Hospital Networks"].map((item) => (
            <article key={item} className="rounded-3xl border border-slate-200 bg-white p-7">
              <h2 className="font-serif text-3xl text-[#0B1F3A]">{item}</h2>
              <p className="mt-3 text-sm text-slate-600">
                Outcome-focused partnership models with transparent KPIs, governance check-ins, and implementation support.
              </p>
            </article>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8">
          <h3 className="font-serif text-3xl text-[#0B1F3A]">Current Collaborative Ecosystem</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnerLogos.map((partner) => (
              <div key={partner} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-center text-sm font-semibold">
                {partner}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#1D4ED8] p-8 text-white">
          <h3 className="font-serif text-4xl">Let’s design a partnership with measurable social return.</h3>
          <p className="mt-3 max-w-3xl text-blue-100">
            Share your priorities and our team will propose a strategic pathway in education access, healthcare outreach,
            or patient support.
          </p>
          <div className="mt-6">
            <LinkButton href="/contact" className="bg-white text-[#0B1F3A] hover:bg-slate-100">
              Start Partnership Conversation
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
