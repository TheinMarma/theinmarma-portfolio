import {
  contact,
  profile,
  siteUrl,
  socialLinks,
  technologies,
} from "@/data/portfolio";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

// Tells search engines who the site is about. Only facts shown on the page.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: `${profile.name} — ${profile.role}`,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: `${siteUrl}/`,
      image: `${siteUrl}/thein-marma.jpg`,
      jobTitle: profile.role,
      email: `mailto:${contact.email}`,
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      knowsAbout: technologies.flatMap((group) => group.items.split(", ")),
      sameAs: [...socialLinks.map((link) => link.href), contact.upwork],
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
