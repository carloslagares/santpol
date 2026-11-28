import { Reveal } from "@/components/ui/Reveal";

export function NumberedList({ items, dark = false }: { items: { title: string; text: string }[]; dark?: boolean }) {
  return (
    <ol className={`grid gap-px md:grid-cols-2 ${dark ? "bg-ivory/15" : "bg-line"}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={(i % 2) * 0.06} className={`p-8 md:p-10 ${dark ? "bg-forest" : "bg-ivory"}`}>
          <span className={`font-display text-sm ${dark ? "text-champagne-soft" : "text-champagne"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 font-display text-[1.7rem] leading-tight">{it.title}</h3>
          <p className={`mt-3 leading-relaxed ${dark ? "text-ivory/65" : "text-muted"}`}>{it.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
