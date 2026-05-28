import Layout from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site-primitives";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck, Gauge, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { complianceItems, homeServiceCards, processSteps, testimonials } from "@/lib/site-content";

export default function Home() {
  const credibilityStats = [
    { label: "Security-First Delivery", icon: ShieldCheck },
    { label: "Operational Reliability", icon: Gauge },
    { label: "Automation With Control", icon: Workflow },
  ];

  return (
    <Layout>
      <section className="hero-grid-glow relative overflow-hidden border-b border-border bg-background pt-16 pb-20 md:pt-24 md:pb-24">
        <div className="mesh-overlay pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute -right-28 top-8 h-[420px] w-[420px] rounded-full bg-linear-to-b from-orange-100 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-[280px] w-[280px] rounded-full bg-linear-to-tr from-teal-100 to-transparent blur-3xl" />

        <div className="site-container relative">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="max-w-xl"
            >
              <Badge variant="outline" className="rounded-full border-orange-200 bg-orange-50/90 px-4 py-1 text-[0.68rem] tracking-[0.13em] text-orange-700">
                <Sparkles className="mr-1 h-3.5 w-3.5" />
                Enterprise Security and Delivery
              </Badge>
              <h1 className="title-xl mt-5 text-slate-950">
                Build digital operations that are secure today and resilient tomorrow
              </h1>
              <p className="copy mt-6 max-w-lg">
                Sparkling Peach helps teams modernize systems with clear controls, practical compliance, and delivery that does not compromise business velocity.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact">
                  <Button size="lg" className="h-12 rounded-xl px-6 text-sm font-semibold btn-premium">
                    Book a Strategy Call <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="h-12 rounded-xl px-6 text-sm font-semibold">
                    See Delivery Roadmap
                  </Button>
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {[
                  "UK-focused consultancy",
                  "Compliance by design",
                  "Transparent execution",
                ].map((item) => (
                  <span key={item} className="stat-pill">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {credibilityStats.map((stat) => (
                  <div key={stat.label} className="glass-panel px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <stat.icon className="h-4 w-4 text-primary" />
                      <span>{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
              className="relative"
            >
              <div className="glass-panel p-7">
                <div className="rounded-xl border border-border/80 bg-orange-50/55 p-5">
                  <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                    <p className="text-sm font-semibold text-slate-900">Delivery Snapshot</p>
                    <p className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">Active</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      "Security review and architecture baseline",
                      "Integration blueprint and process mapping",
                      "Deployment controls and monitoring playbook",
                    ].map((line) => (
                      <div key={line} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                        <p className="text-sm leading-6 text-slate-600">{line}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Focus</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">Compliance + Reliability</p>
                  </div>
                  <div className="rounded-xl border border-border bg-linear-to-br from-primary to-orange-500 p-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-orange-100">Approach</p>
                    <p className="mt-2 text-sm font-semibold">Modern delivery, conservative risk</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section soft>
        <SectionHeader
          align="center"
          eyebrow="What We Do"
          title="Practical technology capability for regulated and operationally sensitive businesses"
          description="A focused blend of architecture, compliance and automation designed to reduce risk while improving delivery speed."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {homeServiceCards.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Card className="card-shell hover-rise h-full rounded-2xl border-border/90 hover:border-primary/40">
                <CardContent className="p-6">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-primary/15 to-accent/15 text-primary">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold leading-tight text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionHeader
            eyebrow="Compliance First"
            title="Security and compliance integrated into delivery by default"
            description="Sparkling Peach embeds controls early so projects remain practical, auditable, and reliable as they scale."
          />

          <div className="space-y-4">
            {complianceItems.map((item) => (
              <div key={item.title} className="card-shell hover-rise rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-center gap-2 text-sm text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section soft>
        <SectionHeader align="center" eyebrow="How We Work" title="A clear process from discovery to long-term improvement" />

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="grid gap-4 md:grid-cols-5">
            {processSteps.map((step, idx) => (
              <div key={step} className="relative card-shell hover-rise rounded-2xl p-5 text-center">
                {idx < processSteps.length - 1 ? (
                  <span className="timeline-line absolute -right-2 top-1/2 hidden h-0.5 w-4 -translate-y-1/2 rounded-full md:block" />
                ) : null}
                <p className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  {idx + 1}
                </p>
                <p className="text-sm font-semibold leading-6 text-slate-900">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          align="center"
          eyebrow="Testimonials"
          title="Trusted by teams that value clarity, security, and delivery discipline"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="card-shell hover-rise h-full rounded-2xl">
              <CardContent className="flex h-full flex-col p-6">
                <p className="text-sm leading-7 text-slate-700">"{testimonial.quote}"</p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold text-slate-900">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="section-space bg-linear-to-r from-slate-900 via-slate-800 to-slate-900">
        <div className="site-container">
          <div className="rounded-2xl border border-white/20 bg-white/5 px-6 py-12 text-center backdrop-blur-sm md:px-10 md:py-14">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Let's build something solid.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-200 md:text-lg">
              Move forward with a partner focused on secure architecture, compliant delivery, and long-term value.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact">
                <Button size="lg" className="h-12 rounded-xl bg-white px-6 text-sm font-semibold text-slate-900 hover:bg-slate-100">
                  Start a Project
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-xl border-white/40 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
