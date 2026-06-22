import { Check } from "lucide-react";
import { config, getWhatsAppUrl } from "../lib/config";

export default function Pricing() {
  const { pricing } = config;

  return (
    <section
      id="planos"
      className="border-t border-graphite-border bg-graphite-light py-20 sm:py-28"
      aria-labelledby="pricing-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pricing-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {pricing.title} <span className="text-accent">{pricing.titleAccent}</span>
          </h2>
          <p className="mt-4 text-base text-text-muted sm:text-lg">{pricing.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricing.plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${
                plan.highlighted
                  ? "border-accent bg-graphite-card shadow-xl shadow-accent/10 ring-1 ring-accent/30"
                  : "border-graphite-border bg-graphite-card"
              }`}
            >
              {plan.highlighted && (
                <span className="mb-4 inline-flex w-fit rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-shine">
                  Mais popular
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">R${plan.price}</span>
                <span className="text-text-muted">{plan.period}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-text-muted">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppUrl(
                  `Olá! Tenho interesse no plano ${plan.name} da MAIA.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-all active:scale-95 ${
                  plan.highlighted
                    ? "bg-accent text-white hover:bg-accent-hover"
                    : "border border-graphite-border text-white hover:border-accent/50"
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
