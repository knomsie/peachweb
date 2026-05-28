import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/site-content";

export default function Testimonials() {
  return (
    <Layout>
      <PageHero
        eyebrow="Testimonials"
        title="Client feedback from delivery partnerships built on trust"
        description="Our clients value consistency, technical depth, and transparent execution from start to finish."
      />

      <Section>
        <SectionHeader
          title="What our clients say"
          description="Selected testimonials from organisations operating in compliance-sensitive and mission-critical environments."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.author} className="card-shell rounded-2xl">
              <CardContent className="flex h-full flex-col p-7">
                <p className="text-sm leading-7 text-slate-700">"{item.quote}"</p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold text-slate-900">{item.author}</p>
                  <p className="text-sm text-slate-500">{item.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
