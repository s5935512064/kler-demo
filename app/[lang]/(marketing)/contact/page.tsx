import type { Metadata } from "next";
import { Container, Eyebrow } from "@/app/_components/ui";
import { Icon, type IconName } from "@/app/_components/icons";
import { Reveal } from "@/app/_components/motion";
import { ContactForm } from "./contact-form";
import { siteConfig } from "@/app/_lib/site";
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
    title: dict.contact.eyebrow,
    description: dict.contact.subtitle,
    alternates: { canonical: `/${locale}/contact` },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const c = dict.contact;

  const channels: { icon: IconName; title: string; value: string }[] = [
    { icon: "users", title: c.families, value: "care@kler.ai" },
    { icon: "shield", title: c.healthcare, value: "partners@kler.ai" },
    { icon: "bell", title: c.support, value: "help@kler.ai" },
  ];

  return (
    <section className="py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">{c.subtitle}</p>

          <ul className="mt-10 space-y-4">
            {channels.map((ch) => (
              <li
                key={ch.title}
                className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 shadow-soft"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-soft text-galaxy-700">
                  <Icon name={ch.icon} size={22} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{ch.title}</p>
                  <p className="text-sm text-muted">{ch.value}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 font-prompt text-sm text-galaxy-700">
            “{siteConfig.name} เป็นเพื่อนที่มองโลกไปกับคุณ”
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[28px] border border-border bg-moon p-7 shadow-soft">
            <h2 className="font-display text-xl font-bold text-navy">
              {c.formTitle}
            </h2>
            <p className="mt-1 text-sm text-muted">{c.formSubtitle}</p>
            <div className="mt-6">
              <ContactForm
                labels={{
                  lang: locale,
                  name: c.name,
                  namePlaceholder: c.namePlaceholder,
                  email: c.email,
                  message: c.message,
                  messagePlaceholder: c.messagePlaceholder,
                  send: c.send,
                  sending: c.sending,
                }}
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
