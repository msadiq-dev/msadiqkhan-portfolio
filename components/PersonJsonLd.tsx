import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site";

export function PersonJsonLd() {
  const siteUrl = getSiteUrl();

  const linkedinUrl = profile.contact.linkedinUrl?.trim();
  const sameAs = [
    profile.contact.githubUrl,
    ...(linkedinUrl && /^https?:\/\//i.test(linkedinUrl) ? [linkedinUrl] : []),
  ];

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: siteUrl,
    email: `mailto:${profile.contact.email}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Peshawar",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Peshawar",
      addressCountry: "Pakistan",
    },
    sameAs,
  };

  const json = JSON.stringify(personSchema).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
