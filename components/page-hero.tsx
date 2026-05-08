type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-b from-[#0B1F3A] to-[#1D4ED8] py-20 text-white">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg text-blue-100">{description}</p>
      </div>
    </section>
  );
}
