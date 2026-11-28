"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { BUDGETS, LIFESTYLES, type Lifestyle } from "@/lib/concierge";

/** Hero entry point: the visitor starts with how they want to live, not where. */
export function ConciergeStarter() {
  const { locale } = usePrefs();
  const es = locale === "es";
  const router = useRouter();
  const [ls, setLs] = useState<Lifestyle[]>([]);
  const [budget, setBudget] = useState("");

  const go = () => {
    const q = new URLSearchParams();
    if (ls.length) q.set("ls", ls.join(","));
    if (budget) q.set("budget", budget);
    router.push(`/concierge${q.size ? `?${q}` : ""}`);
  };

  return (
    <div className="border border-ivory/25 bg-forest/40 p-5 text-ivory backdrop-blur-md md:p-7">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-10">
        <div className="flex-1">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-ivory/60">
            {es ? "¿Cómo quiere vivir?" : "How do you want to live?"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LIFESTYLES.map((l) => {
              const on = ls.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setLs((cur) => (cur.includes(l.id) ? cur.filter((x) => x !== l.id) : cur.length < 4 ? [...cur, l.id] : cur))}
                  className={`h-9 border px-3.5 text-[0.78rem] transition-colors ${on ? "border-ivory bg-ivory text-forest" : "border-ivory/30 text-ivory/85 hover:border-ivory/70"}`}
                >
                  {l.label[locale]}
                </button>
              );
            })}
          </div>
        </div>
        <label className="lg:w-56">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-ivory/60">{es ? "Presupuesto" : "Budget"}</span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-3 w-full appearance-none border-b border-ivory/40 bg-transparent py-2 text-[0.95rem] focus:outline-none [&>option]:text-charcoal"
          >
            <option value="">{es ? "Prefiero comentarlo" : "Prefer to discuss"}</option>
            {BUDGETS.sale.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label[locale]}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={go} className="btn btn-light shrink-0">
          {es ? "Preparar mi selección" : "Curate my selection"} <ArrowRight size={14} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
