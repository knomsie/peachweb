import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { projectCaseStudies } from "@/lib/site-content";

export default function Projects() {
  return (
    <Layout>
      <PageHero
        eyebrow="Projects"
        title="Case studies in secure delivery, integration, and automation"
        description="Selected work that demonstrates how we solve complex delivery challenges with clear governance and measurable outcomes."
      />

      <Section>
        <SectionHeader
          title="Featured client outcomes"
          description="Each project includes a defined problem, practical solution, and delivery result tied to business objectives."
        />

        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          {projectCaseStudies.map((project) => (
            <Card key={project.name} className="card-shell rounded-2xl">
              <CardContent className="space-y-6 p-7">
                <div>
                  <h3 className="text-2xl font-bold leading-tight text-slate-900">{project.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{project.overview}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Problem</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{project.problem}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Solution</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{project.solution}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Tech stack</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="rounded-full border border-border bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">Outcome</p>
                  <p className="mt-2 text-sm font-medium leading-7 text-slate-800">{project.outcome}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
