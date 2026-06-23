import { MarketingHeader } from "@/app/_components/marketing-header";
import { Footer } from "@/app/_components/footer";
import { JsonLd, organizationSchema } from "@/app/_components/json-ld";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";

export default async function MarketingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Skip link for keyboard / screen-reader users (WCAG) */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-galaxy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {dict.common.skipToContent}
      </a>
      <MarketingHeader
        lang={locale}
        navLabels={{
          product: dict.nav.product,
          pricing: dict.nav.pricing,
          about: dict.nav.about,
          contact: dict.nav.contact,
        }}
        signIn={dict.nav.signIn}
        getKler={dict.nav.getKler}
      />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer lang={locale} dict={dict} />
      <JsonLd data={organizationSchema} />
    </div>
  );
}
