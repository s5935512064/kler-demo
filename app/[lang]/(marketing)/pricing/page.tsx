import type { Metadata } from "next";
import { Container, Eyebrow, ButtonLink } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import {
  Reveal,
  Stagger,
  StaggerItem,
  HoverLift,
} from "@/app/_components/motion";
import { JsonLd, faqSchema, breadcrumbSchema } from "@/app/_components/json-ld";
import { plans } from "@/app/_lib/plans";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  return {
    title: dict.pricing.eyebrow,
    description: dict.pricing.subtitle,
    alternates: { canonical: `/${locale}/pricing` },
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const p = dict.pricing;
  const href = (path: string) => localized(locale, path);
  const faqs = p.faqs.map((f) => ({ question: f.q, answer: f.a }));

  return (
    <>
      <section className="border-b border-border bg-moon py-16 text-center sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h1 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              {p.title}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              {p.subtitle}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Stagger className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <StaggerItem key={plan.id} className="h-full">
                <HoverLift className="h-full">
                  <div
                    className={`relative flex h-full flex-col rounded-lg border p-7 ${
                      plan.featured
                        ? "border-galaxy bg-white shadow-lift ring-1 ring-galaxy/30"
                        : "border-border bg-white shadow-soft"
                    }`}
                  >
                    {plan.featured && (
                      <span className="absolute -top-3 left-7 rounded-full bg-galaxy px-3 py-1 text-xs font-semibold text-white">
                        {p.mostPopular}
                      </span>
                    )}
                    <h2 className="font-display text-xl font-bold text-navy">
                      {plan.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted">{plan.tagline}</p>
                    <div className="mt-5 flex items-end gap-1">
                      <span className="font-display text-4xl font-bold text-navy">
                        {plan.price === 0 ? p.free : `$${plan.price}`}
                      </span>
                      {plan.price > 0 && (
                        <span className="mb-1 text-sm text-muted">
                          {p.perMonth}
                        </span>
                      )}
                    </div>
                    <ul className="mt-6 flex-1 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Icon
                            name="check"
                            size={18}
                            className="mt-0.5 shrink-0 text-mint"
                          />
                          <span className="text-sm text-navy-soft">{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <ButtonLink
                      href={href(`/login?plan=${plan.id}`)}
                      variant={plan.featured ? "primary" : "secondary"}
                      className="mt-7 w-full"
                    >
                      {plan.cta}
                    </ButtonLink>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>

          <p className="mt-8 text-center text-sm text-muted">{p.note}</p>
        </Container>
      </section>

      <section className="pb-20" aria-labelledby="faq-h">
        <Container className="max-w-3xl">
          <Reveal>
            <h2
              id="faq-h"
              className="text-center font-display text-3xl font-bold tracking-tight text-navy"
            >
              {p.faqTitle}
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-border rounded-lg border border-border bg-white">
            {p.faqs.map((faq) => (
              <details key={faq.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-navy">
                  {faq.q}
                  <Icon
                    name="arrow"
                    size={18}
                    className="text-muted transition-transform group-open:rotate-90"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: `/${locale}` },
          { name: p.eyebrow, path: `/${locale}/pricing` },
        ])}
      />
    </>
  );
}
