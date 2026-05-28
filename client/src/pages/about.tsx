import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About"
        title="UK-based technology consultancy built on trust and delivery discipline"
        description="Sparkling Peach is a remote-first consultancy helping businesses modernise critical systems with secure engineering, transparent process, and pragmatic long-term thinking."
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="card-shell rounded-2xl">
            <CardContent className="p-7 md:p-8">
              <p className="eyebrow">Mission</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">Build digital systems businesses can rely on</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                We build secure, compliant, and scalable systems that solve practical business challenges without unnecessary complexity.
              </p>
            </CardContent>
          </Card>

          <Card className="card-shell rounded-2xl">
            <CardContent className="p-7 md:p-8">
              <p className="eyebrow">Vision</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">Be the most trusted UK consultancy for secure delivery</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                We aim to be known for clear governance, dependable engineering outcomes, and long-term client relationships.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section soft>
        <SectionHeader
          eyebrow="Company Background"
          title="Transparent, remote-first, and focused on quality"
          description="We partner with organisations that need reliable engineering execution in sensitive or regulated operating contexts."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "UK consultancy",
              body: "Based in the United Kingdom with delivery practices tailored to UK compliance expectations.",
            },
            {
              title: "Remote-first model",
              body: "Distributed collaboration model that keeps access to specialist talent while maintaining clear accountability.",
            },
            {
              title: "Trust by design",
              body: "Open communication, clear documentation, and predictable delivery rhythm from discovery through support.",
            },
          ].map((item) => (
            <Card key={item.title} className="card-shell rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
