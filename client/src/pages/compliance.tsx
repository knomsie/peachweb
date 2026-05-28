import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { complianceItems } from "@/lib/site-content";

export default function Compliance() {
  return (
    <Layout>
      <PageHero
        eyebrow="Compliance"
        title="Security and compliance are integrated into every delivery decision"
        description="Our approach is serious, practical, and auditable. We embed controls early so systems remain resilient as they grow."
      />

      <Section>
        <SectionHeader
          title="Core compliance commitments"
          description="We deliver around recognised standards and measurable security practices rather than cosmetic checklists."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {complianceItems.map((item) => (
            <Card key={item.title} className="card-shell rounded-2xl">
              <CardContent className="p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.summary}</p>
                <ul className="mt-5 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section soft>
        <SectionHeader
          title="Security philosophy"
          description="Our engineering decisions are guided by controlled access, secure defaults, and transparent documentation."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            "Least-privilege access",
            "Secure-by-default architecture",
            "Clear documentation and traceability",
          ].map((line) => (
            <Card key={line} className="card-shell rounded-2xl">
              <CardContent className="p-6">
                <p className="text-base font-semibold text-slate-900">{line}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
