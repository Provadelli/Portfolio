/* Metadados por página: título, descrição, canonical, idiomas alternativos e Open Graph */
import type { Metadata } from "next";
import { href, ogLocale, type Lang } from "./i18n";
import { SITE_URL } from "./site";

const OG_IMAGE = { url: "/og-pedro.jpg", width: 1200, height: 630 };

export function pageMetadata({ lang, path, title, description, ogAlt }: {
  lang: Lang; path: string; title: string; description: string; ogAlt?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { "pt-BR": href("pt", path), en: href("en", path), "x-default": href("pt", path) },
      // versão em Markdown para assistentes de IA
      types: { "text/markdown": "/llms.txt" }
    },
    openGraph: {
      type: "website",
      url: href(lang, path),
      title,
      description,
      locale: ogLocale(lang),
      alternateLocale: ogLocale(lang === "en" ? "pt" : "en"),
      siteName: "Pedro Provadelli",
      images: [{ ...OG_IMAGE, alt: ogAlt ?? title }]
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] }
  };
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Pedro Provadelli",
  authors: [{ name: "Pedro Lucas Souza Provadelli", url: SITE_URL }],
  creator: "Pedro Lucas Souza Provadelli",
  publisher: "Pedro Lucas Souza Provadelli",
  category: "technology",
  keywords: ["Pedro Provadelli", "Pedro Lucas Souza Provadelli", "Pedro Lucas Provadelli", "criador de sites", "criação de sites", "desenvolvedor de sites", "desenvolvedor web autônomo", "landing page", "website creator", "software engineer", "engenheiro de software", "desenvolvedor web", "web developer", "FIAP", "portfólio", "portfolio", "Python", "automação", "sistemas embarcados", "embedded systems"],
  // snippets completos e imagem grande nos resultados (Google, Discover e AI Overviews)
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 }
  },
  formatDetection: { telephone: false, address: false, email: false },
  // ?v=: troque ao mudar os ícones, para o navegador não usar os antigos do cache
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }, { url: "/favicon-32.png?v=2", type: "image/png", sizes: "32x32" }],
    apple: "/apple-touch-icon.png?v=2"
  },
  verification: { google: ["8B7v2AZ4nAn4hYupG0ftbxG3kS5an6nL5yj6rCqhlgE", "zPtdKjN_3QuKkqSLUW_EALFVDwlUtGf4m08fvN7W5JA"] }
};
