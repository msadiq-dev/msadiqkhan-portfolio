import { CertificationsGrid } from "@/components/CertificationsGrid";
import { Section } from "@/components/Section";
import { certificates } from "@/data/certificates";
import { resolveCertificateFile } from "@/lib/certificates";

export function CertificationsSection() {
  const items = certificates.map((cert) => {
    const resolvedFile = resolveCertificateFile(cert.file);
    return {
      ...cert,
      resolvedFile: resolvedFile ?? cert.file,
      fileExists: Boolean(resolvedFile),
    };
  });

  return (
    <Section id="certificates" label="Credentials" title="Certifications">
      <CertificationsGrid items={items} />
    </Section>
  );
}
