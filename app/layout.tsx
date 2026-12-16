import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import { PROFIL, SITE_URL } from "@/data/profil";
import "./globals.css";

const titre = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--police-titre",
});

const texte = Source_Sans_3({
  subsets: ["latin"],
  variable: "--police-texte",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--police-mono",
});

const TITRE = `${PROFIL.nom}, développeur fullstack`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITRE,
  description: PROFIL.resume,
  authors: [{ name: PROFIL.nom }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: "/",
    siteName: PROFIL.nom,
    title: TITRE,
    description: PROFIL.resume,
  },
  twitter: { card: "summary_large_image", title: TITRE, description: PROFIL.resume },
};

export const viewport: Viewport = {
  themeColor: "#080b12",
};

// Décrit la personne aux moteurs de recherche.
const personne = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFIL.nom,
  jobTitle: "Développeur fullstack",
  url: SITE_URL,
  email: `mailto:${PROFIL.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bordeaux", addressCountry: "FR" },
  sameAs: [PROFIL.github, PROFIL.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior : Next désactive le défilement doux pendant un changement de page.
    <html
      lang="fr"
      className={`${titre.variable} ${texte.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personne) }}
        />
      </body>
    </html>
  );
}
