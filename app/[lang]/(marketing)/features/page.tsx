import type { Metadata } from "next";
import Image from "next/image";
import {
  Container,
  Eyebrow,
  Card,
  IconBadge,
  ButtonLink,
} from "@/app/_components/ui";
import { Icon, type IconName } from "@/app/_components/icons";
import {
  Reveal,
  Stagger,
  StaggerItem,
  HoverLift,
} from "@/app/_components/motion";
import { JsonLd, breadcrumbSchema } from "@/app/_components/json-ld";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { siteConfig } from "@/app/_lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  return {
    title: dict.features.title,
    description: dict.features.subtitle,
    alternates: { canonical: `/${locale}/features` },
    openGraph: {
      title: dict.features.title,
      images: [`${siteConfig.url}/assets/web_design.png`],
    },
  };
}

export default async function FeaturesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const f = dict.features;
  const href = (p: string) => localized(locale, p);

  const capabilities: { icon: IconName; title: string; body: string }[] = [
    { icon: "compass", ...f.items.navigation },
    { icon: "search", ...f.items.recognition },
    { icon: "heart", ...f.items.medication },
    { icon: "bell", ...f.items.emergency },
    { icon: "users", ...f.items.family },
    { icon: "book", ...f.items.learning },
  ];

  return (
    <>
      <section className="border-b border-border bg-moon py-16 sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>{f.eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              {f.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{f.subtitle}</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <StaggerItem key={c.title}>
                <HoverLift>
                  <Card className="h-full transition-shadow hover:shadow-lift">
                    <IconBadge name={c.icon} />
                    <h2 className="mt-5 font-display text-lg font-semibold text-navy">
                      {c.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {c.body}
                    </p>
                  </Card>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* App preview */}
      <section className="bg-moon py-20" aria-labelledby="app-h">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{f.app.eyebrow}</Eyebrow>
            <h2
              id="app-h"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              {f.app.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{f.app.body}</p>
            <ul className="mt-6 space-y-3">
              {f.app.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-navy">
                  <Icon name="check" size={18} className="mt-1 text-mint" />
                  <span className="text-sm leading-6">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href={href("/pricing")} icon="arrow">
                {dict.common.startWithKler}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto w-full max-w-xs">
            <Image
              src="/assets/web_design.png"
              alt="KLER app interface preview"
              width={864}
              height={1821}
              sizes="(max-width: 1024px) 70vw, 320px"
              className="rounded-[32px] border border-border shadow-lift"
            />
          </Reveal>
        </Container>
      </section>

      {/* Smart glasses */}
      <section id="glasses" className="scroll-mt-20 py-20">
        <Container>
          <Reveal>
            <div className="rounded-[40px] bg-navy px-8 py-14 text-white sm:px-14">
              <div className="max-w-2xl">
                <Eyebrow>{f.glasses.eyebrow}</Eyebrow>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {f.glasses.title}
                </h2>
                <p className="mt-4 text-lg text-white/70">{f.glasses.body}</p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {f.glasses.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3"
                  >
                    <Icon name="check" size={18} className="text-mint" />
                    <span className="text-sm font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: `/${locale}` },
          { name: f.eyebrow, path: `/${locale}/features` },
        ])}
      />
    </>
  );
}
