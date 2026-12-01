import { MapPin } from "lucide-react";
import { Section } from "@/components/Section";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <Section id="about" label="Profile" title="About" surface="card">
      <div className="space-y-8">
        <p className="max-w-[68ch] text-base leading-relaxed text-[#8FA0B8]">
          {profile.about}
        </p>

        <dl className="border-t border-[#1E2A3F] pt-6">
          <div className="space-y-1.5">
            <dt className="flex items-center gap-2 font-mono text-xs font-medium text-[#8FA0B8]">
              <MapPin className="h-4 w-4 text-[#00D9C0]" aria-hidden="true" />
              <span>Location</span>
            </dt>
            <dd className="text-sm tablet:text-base font-medium text-white">
              {profile.contact.location}
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
