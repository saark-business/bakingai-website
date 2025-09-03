"use client";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

function BusinessGains({
  gainsHeading,
  gainsDesc,
  gainsCards,
}: {
  gainsHeading: string;
  gainsDesc: string[];
  gainsCards: { title: string; paragraphs: string[] }[];
}) {
  const [active, setActive] = useState(gainsCards[0].title);
  const current = useMemo(
    () => gainsCards.find((f) => f.title === active) ?? gainsCards[0],
    [active],
  );

  return (
    <div id="marketing-gains" className="pt-24">
      <article className="p-4">
        <h2 className="text-muted-foreground">Business Gains</h2>
        <h3 className="mt-2 text-3xl font-semibold  mb-4">
          {gainsHeading}
        </h3>
        {gainsDesc.map((dess: string) => (
          <p
            key={dess}
            className="mt-2 text-sm text-muted-foreground"
          >
            {dess}
          </p>
        ))}
      </article>
      <section className="flex flex-col md:flex-row gap-8 pt-24">
        <aside className="w-full md:w-72 md:pr-2">
          <nav aria-label="Feature list" className="space-y-1">
            {gainsCards.map((f) => (
              <button
                key={f.title}
                onClick={() => setActive(f.title)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-md transition-colors",
                  active === f.title
                    ? "text-primary bg-muted"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
                aria-current={active === f.title ? "true" : undefined}
              >
                {f.title}
              </button>
            ))}
          </nav>
        </aside>

        <article className="flex-1">
          <div className="border border-border shadow-sm">
            <div className="p-6 md:p-8">
              <div
                key={current.title}
                className="animate-in fade-in-50 slide-in-from-right-2"
              >
                <h2 className="text-2xl font-semibold tracking-tight mb-4">
                  {current.title}
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  {current.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-6">
                  <button
                    aria-label="Schedule a call"
                    className="zapier-btn-primary"
                  >
                    Book a call
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
export default BusinessGains;
