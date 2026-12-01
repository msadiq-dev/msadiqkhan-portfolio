import { Briefcase, Check, GraduationCap } from "lucide-react";
import { Section } from "@/components/Section";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { formatDmyPeriod } from "@/lib/formatDate";

export function ExperienceEducationSection() {
  return (
    <Section
      id="experience"
      label="Background"
      title="Experience & Education"
      surface="card"
    >
      <div className="grid grid-cols-1 gap-10 desktop:grid-cols-2 desktop:gap-12">
        <div className="min-w-0 space-y-6">
          <div className="flex items-center gap-2.5">
            <Briefcase
              className="h-5 w-5 text-[#00D9C0]"
              aria-hidden="true"
            />
            <h3 className="text-lg tablet:text-xl font-semibold text-white">
              Experience
            </h3>
          </div>

          <ol className="relative space-y-8 border-l border-[#1E2A3F] pl-6">
            {experience.map((item) => (
              <li key={item.role} className="relative space-y-3">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#00D9C0] bg-[#111A2C]"
                />
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium text-[#00D9C0]">
                    {item.employmentType} · {item.location}
                  </p>
                  <h4 className="text-base tablet:text-lg font-semibold text-white">
                    {item.role}
                  </h4>
                </div>
                <ul className="space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm tablet:text-base text-[#8FA0B8]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#00D9C0]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div id="education" className="min-w-0 scroll-mt-20 space-y-6">
          <div className="flex items-center gap-2.5">
            <GraduationCap
              className="h-5 w-5 text-[#00D9C0]"
              aria-hidden="true"
            />
            <h3 className="text-lg tablet:text-xl font-semibold text-white">
              Education
            </h3>
          </div>

          <ol className="relative space-y-8 border-l border-[#1E2A3F] pl-6">
            {education.map((item) => (
              <li key={item.qualification} className="relative space-y-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#00BFFF] bg-[#111A2C]"
                />
                <p className="font-mono text-xs font-medium text-[#00D9C0] tabular-nums">
                  {formatDmyPeriod(item.period)}
                  {item.batch ? ` · ${item.batch}` : ""}
                </p>
                <h4 className="text-base tablet:text-lg font-semibold text-white">
                  {item.qualification}
                </h4>
                {item.thesis ? (
                  <p className="text-sm text-[#8FA0B8]">
                    <span className="font-medium text-white">Thesis:</span>{" "}
                    {item.thesis}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
