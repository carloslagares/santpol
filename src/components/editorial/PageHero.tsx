import Image from "next/image";
import { media } from "@/lib/media";

/** Full-bleed editorial page header used by immersive pages. */
export function PageHero({
  image,
  eyebrow,
  title,
  lede,
  children,
  height = "min-h-[78svh]",
}: {
  image: string;
  eyebrow?: string;
  title: React.ReactNode;
  lede?: string;
  children?: React.ReactNode;
  height?: string;
}) {
  return (
    <section className={`relative flex ${height} flex-col justify-end overflow-hidden bg-forest text-ivory`}>
      <Image src={media(image, 2400, 80)} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,26,23,0.45)_0%,rgba(15,26,23,0)_30%,rgba(15,26,23,0.8)_100%)]" aria-hidden />
      <div className="container-sp relative pb-14 pt-40 md:pb-20">
        {eyebrow && <p className="eyebrow mb-6 text-ivory/80">{eyebrow}</p>}
        <h1 className="display-xl max-w-5xl">{title}</h1>
        {lede && <p className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-ivory/85">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export function PlainHeader({ eyebrow, title, lede }: { eyebrow?: string; title: React.ReactNode; lede?: string }) {
  return (
    <header className="container-sp pb-12 pt-[calc(var(--sp-header-h)+4rem)] md:pt-[calc(var(--sp-header-h)+6rem)]">
      {eyebrow && (
        <p className="eyebrow flex items-center gap-4 text-champagne">
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      )}
      <h1 className="display-lg mt-6 max-w-4xl">{title}</h1>
      {lede && <p className="lede mt-6 max-w-xl">{lede}</p>}
    </header>
  );
}
