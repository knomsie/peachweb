import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { serviceDetailCards } from "@/lib/site-content";

export default function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="Services"
        title="Consulting and delivery services built for secure business outcomes"
        description="We deliver practical technology services that improve operational performance while protecting reliability, compliance, and long-term maintainability."
      />

      <Section>
        <SectionHeader
          title="Service capabilities"
          description="Each engagement is designed around clear scope, measurable outcomes, and execution confidence."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {serviceDetailCards.map((service) => (
            <Card key={service.title} className="card-shell hover-rise rounded-2xl">
              <CardContent className="p-7 md:p-8">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">What it is</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{service.what}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Who it's for</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{service.who}</p>
                  </div>
                  <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">Business outcome</p>
                    <p className="mt-2 text-sm font-medium leading-7 text-slate-800">{service.outcome}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
