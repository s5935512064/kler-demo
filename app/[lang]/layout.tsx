import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Sora, Prompt } from "next/font/google";
import { siteConfig } from "@/app/_lib/site";
import { locales, isLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import "../globals.css";

// Primary brand typeface (variable) — display + UI.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

// Secondary typeface — carries the whole Thai UI (and the bilingual promise).
const prompt = Prompt({
  variable: "--font-thai",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Pre-render one tree per supported locale.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const dict = await getDictionary(locale);
  const title = `${siteConfig.name} — ${dict.meta.homeTitleSuffix}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s · ${siteConfig.name}`,
    },
    description: dict.meta.description,
    applicationName: siteConfig.name,
    keywords: [...siteConfig.keywords],
    authors: [{ name: siteConfig.legalName }],
    creator: siteConfig.legalName,
    publisher: siteConfig.legalName,
    alternates: {
      canonical: `/${locale}`,
      // hreflang alternates for every supported locale.
      languages: {
        en: "/en",
        th: "/th",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "th" ? "th_TH" : "en_US",
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitter,
      creator: siteConfig.twitter,
      title,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
  };
}

export const viewport: Viewport = {
  // KLER is a light-only product (Moon White canvas); advertise one theme-color
  // so the mobile browser chrome matches the page in every scheme.
  themeColor: "#f7fafc",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${sora.variable} ${prompt.variable} h-full antialiased`}
    >
      <body
        className={`min-h-full bg-background text-foreground${
          lang === "th" ? " lang-th" : ""
        }`}
      >
        {children}
      </body>
    </html>
  );
}
