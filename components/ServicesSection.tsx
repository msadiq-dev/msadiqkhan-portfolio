import { Bot, Code2, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Grid } from "@/components/Grid";
import { Section } from "@/components/Section";
import { services } from "@/data/services";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "Full-stack web apps": Code2,
  "Workflow automation": Workflow,
  "AI integration": Bot,
};

export function ServicesSection() {
  return (
    <Section id="services" label="Offerings" title="Services" surface="card">
      <Grid variant="three">
        {services.map((service) => {
          const Icon = SERVICE_ICONS[service.title] ?? Code2;
          return (
            <article
              key={service.title}
              className="flex h-full min-w-0 flex-col rounded-xl border border-[#1E2A3F] bg-[#080D17] p-5 tablet:p-6"
            >
              <Icon
                className="mb-3 h-5 w-5 text-[#00D9C0]"
                aria-hidden="true"
              />
              <h3 className="mb-2 text-base tablet:text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="text-sm tablet:text-base text-[#8FA0B8]">
                {service.description}
              </p>
            </article>
          );
        })}
      </Grid>
    </Section>
  );
}
