import type { Metadata } from "next";
import { Container, Eyebrow, Card } from "@/app/_components/ui";
import { Icon, type IconName } from "@/app/_components/icons";
import { Reveal, Stagger, StaggerItem } from "@/app/_components/motion";
import { JsonLd, breadcrumbSchema } from "@/app/_components/json-ld";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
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
    title: dict.about.eyebrow,
    description: dict.about.intro,
    alternates: { canonical: `/${locale}/about` },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const a = dict.about;

  const values: { icon: IconName; title: string; body: string }[] = [
    { icon: "heart", ...a.values.caregiver },
    { icon: "book", ...a.values.sage },
    { icon: "compass", ...a.values.explorer },
  ];

  return (
    <>
      <section className="border-b border-border bg-moon py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <Eyebrow>{a.eyebrow}</Eyebrow>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              {a.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted">{a.intro}</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {a.visionTitle}
            </h2>
            <p className="mt-3 text-muted">{a.vision}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {a.missionTitle}
            </h2>
            <p className="mt-3 text-muted">{a.mission}</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-moon py-20" aria-labelledby="values-h">
        <Container>
          <Reveal>
            <h2
              id="values-h"
              className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl"
            >
              {a.valuesTitle}
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <Card className="h-full">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-soft text-galaxy-700">
                    <Icon name={v.icon} size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{v.body}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Experience principles */}
      <section className="py-20" aria-labelledby="principles-h">
        <Container>
          <Reveal>
            <h2
              id="principles-h"
              className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl"
            >
              {a.principlesTitle}
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.principles.map((pr) => (
              <StaggerItem key={pr}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-white p-5 shadow-soft">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lavender-soft text-galaxy-700">
                    <Icon name="check" size={16} />
                  </span>
                  <p className="font-semibold text-navy">{pr}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Privacy + accessibility anchors (linked from footer) */}
      <section id="privacy" className="scroll-mt-20 bg-navy py-20 text-white">
        <Reveal>
          <Container className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {a.privacyTitle}
              </h2>
              <p className="mt-3 text-white/70">{a.privacy}</p>
            </div>
            <div id="accessibility" className="scroll-mt-20">
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {a.accessibilityTitle}
              </h2>
              <p className="mt-3 text-white/70">{a.accessibility}</p>
            </div>
          </Container>
        </Reveal>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: `/${locale}` },
          { name: a.eyebrow, path: `/${locale}/about` },
        ])}
      />
    </>
  );
}
