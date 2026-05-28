import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { technologyGroups } from "@/lib/site-content";

export default function Technology() {
  return (
    <Layout>
      <PageHero
        eyebrow="Technology"
        title="A practical modern stack designed for reliability and maintainability"
        description="We select technology based on operational fit, resilience, and supportability rather than trend value."
      />

      <Section>
        <SectionHeader
          title="Technology capability"
          description="A full-stack delivery toolkit covering product interfaces, platform services, data, cloud, and release engineering."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {technologyGroups.map((group) => (
            <Card key={group.title} className="card-shell rounded-2xl">
              <CardContent className="p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <group.icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{group.title}</h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {item}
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
          title="Delivery principles"
          description="Our engineering and DevOps practices are tuned for low-risk releases and measurable production stability."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            "Version control with peer-reviewed workflows",
            "Automated CI/CD gates with quality controls",
            "Environment parity and release safety checks",
            "Monitoring, alerting, and transparent incident response",
          ].map((item) => (
            <Card key={item} className="card-shell rounded-2xl">
              <CardContent className="p-6">
                <p className="text-sm font-medium leading-7 text-slate-800">{item}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
