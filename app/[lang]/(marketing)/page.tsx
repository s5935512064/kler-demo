import type { Metadata } from "next";
import Image from "next/image";
import {
  Container,
  Eyebrow,
  ButtonLink,
  Card,
  IconBadge,
} from "@/app/_components/ui";
import { Icon, type IconName } from "@/app/_components/icons";
import {
  Reveal,
  Stagger,
  StaggerItem,
  HoverLift,
} from "@/app/_components/motion";
import {
  JsonLd,
  softwareAppSchema,
  faqSchema,
} from "@/app/_components/json-ld";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { siteConfig } from "@/app/_lib/site";

export const metadata: Metadata = {
  // Static child metadata doesn't inherit the parent's generateMetadata
  // metadataBase, so set it here too (and use an absolute OG image).
  metadataBase: new URL(siteConfig.url),
  openGraph: { images: [`${siteConfig.url}/assets/hero_1.png`] },
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const h = dict.home;
  const href = (p: string) => localized(locale, p);

  const companions: { icon: IconName; name: string; desc: string }[] = [
    { icon: "compass", ...h.companions.guide },
    { icon: "book", ...h.companions.learn },
    { icon: "spark", ...h.companions.explore },
    { icon: "heart", ...h.companions.care },
  ];

  const principles: { icon: IconName; title: string; body: string }[] = [
    { icon: "shield", ...h.eco.privacy },
    { icon: "users", ...h.eco.family },
    { icon: "glasses", ...h.eco.beyond },
  ];

  const faqs = dict.pricing.faqs.map((f) => ({ question: f.q, answer: f.a }));

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-grid">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-lavender/60 to-mint/40 blur-3xl"
        />
        <Container className="relative grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>
              <Icon name="spark" size={14} /> {h.eyebrow}
            </Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              {h.h1a} <span className="text-gradient">{h.h1b}</span>.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              {h.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={href("/pricing")}
                variant="primary"
                icon="arrow"
              >
                {dict.common.getStarted}
              </ButtonLink>
              <ButtonLink href={href("/features")} variant="secondary">
                {dict.common.explore}
              </ButtonLink>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {[
                ["1.2M+", h.stats.families],
                ["4.9★", h.stats.rating],
                ["99.98%", h.stats.uptime],
              ].map(([stat, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-bold text-navy">
                    {stat}
                  </dt>
                  <dd className="text-sm text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 -z-10 rounded-[48px] bg-gradient-to-br from-galaxy/10 to-mint/10" />
              <Image
                src="/assets/hero_1.png"
                alt="KLER, a friendly purple-and-white border collie AI companion wearing round glasses"
                width={1254}
                height={1254}
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="rounded-[48px] drop-shadow-2xl"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ---------------- Companions ---------------- */}
      <section className="py-20" aria-labelledby="companions-h">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>{h.companions.eyebrow}</Eyebrow>
            <h2
              id="companions-h"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              {h.companions.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{h.companions.subtitle}</p>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {companions.map((c) => (
              <StaggerItem key={c.name}>
                <HoverLift>
                  <Card className="h-full transition-shadow hover:shadow-lift">
                    <IconBadge name={c.icon} />
                    <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {c.desc}
                    </p>
                  </Card>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ---------------- Ecosystem / mascot ---------------- */}
      <section className="bg-navy py-20 text-white" aria-labelledby="eco-h">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <Eyebrow>{h.eco.eyebrow}</Eyebrow>
            <h2
              id="eco-h"
              className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {h.eco.title}
            </h2>
            <p className="mt-4 text-lg text-white/70">{h.eco.subtitle}</p>
            <ul className="mt-8 space-y-4">
              {principles.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-mint">
                    <Icon name={p.icon} size={20} />
                  </span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="text-sm text-white/60">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            delay={0.1}
            className="order-1 mx-auto w-full max-w-sm lg:order-2"
          >
            <Image
              src="/assets/Mascot.png"
              alt="KLER companion mascot variants"
              width={1394}
              height={1128}
              sizes="(max-width: 1024px) 80vw, 420px"
              className="rounded-[40px]"
            />
          </Reveal>
        </Container>
      </section>

      {/* ---------------- Emotional principles strip ---------------- */}
      <section className="py-20" aria-labelledby="feel-h">
        <Container>
          <Reveal>
            <h2
              id="feel-h"
              className="text-center font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              {h.feel.titleA}{" "}
              <span className="text-gradient">{h.feel.titleB}</span>
            </h2>
          </Reveal>
          <Stagger className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
            {h.feel.tags.map((f) => (
              <StaggerItem key={f}>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy shadow-soft">
                  <Icon name="check" size={16} className="text-mint" />
                  {f}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="pb-8">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-galaxy to-mint px-8 py-16 text-center text-white sm:px-16">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {h.cta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85">
                {h.cta.subtitle}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink
                  href={href("/pricing")}
                  variant="secondary"
                  className="!bg-white !text-galaxy-700"
                  icon="arrow"
                >
                  {dict.common.seePricing}
                </ButtonLink>
                <ButtonLink
                  href={href("/contact")}
                  variant="ghost"
                  className="!text-white hover:!bg-white/15"
                >
                  {dict.common.talkToTeam}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <JsonLd data={softwareAppSchema} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
