import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif text-3xl leading-tight text-[#0B1F3A] md:text-5xl">{title}</h2>
      {description ? <p className="text-lg text-slate-600">{description}</p> : null}
    </div>
  );
}
