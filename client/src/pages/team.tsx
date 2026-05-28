import Layout from "@/components/layout";
import { PageHero, Section, SectionHeader } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { teamProfiles } from "@/lib/site-content";

export default function Team() {
  return (
    <Layout>
      <PageHero
        eyebrow="Team"
        title="Leadership focused on technical quality and delivery accountability"
        description="Sparkling Peach is led by experienced practitioners who combine strategic clarity with hands-on execution."
      />

      <Section>
        <SectionHeader title="Leadership" description="A compact executive team with deep engineering and delivery experience." />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {teamProfiles.map((profile) => (
            <Card key={profile.name} className="card-shell rounded-2xl">
              <CardContent className="p-7">
                <div className="flex items-center gap-5">
                  <Avatar className="h-16 w-16 border border-border">
                    <AvatarFallback className="bg-linear-to-br from-primary to-indigo-500 text-lg font-semibold text-white">
                      {profile.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{profile.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">{profile.role}</p>
                  </div>
                </div>
                <p className="mt-6 text-sm leading-7 text-slate-600">{profile.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section soft>
        <SectionHeader
          title="Extended network"
          description="We collaborate with a vetted UK network of specialist partners when engagements require niche expertise."
        />
      </Section>
    </Layout>
  );
}
