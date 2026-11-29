import { CERTIFICATIONS } from "@/lib/constants";
import { CertCard } from "@/components/ui/CertCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return <section className="section page-wrap cert-section" id="certifications"><SectionHeading number="04" eyebrow="Learning, made legible" title="Credentials." note="Recent coursework and simulations, with the skills each asked me to practice." /><div className="cert-list">{CERTIFICATIONS.map((cert) => <CertCard key={cert.credentialId} cert={cert} />)}</div><p className="cert-footnote">Credential IDs are included for reference. Issuer verification is available through the respective credential platforms.</p></section>;
}
