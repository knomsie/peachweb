import Layout from "@/components/layout";
import { PageHero } from "@/components/site-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { companyInfo } from "@/lib/constants";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Please provide a bit more detail"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message sent",
      description: "Thanks for reaching out. We will contact you shortly.",
    });
    form.reset();
  }

  return (
    <Layout>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation about your next secure delivery milestone"
        description="Tell us about your challenge, timeline, and compliance context. We will respond with clear next steps."
      />

      <section className="section-space bg-soft">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="card-shell rounded-2xl">
              <CardContent className="p-7 md:p-8">
                <h2 className="text-2xl font-bold text-slate-900">Contact details</h2>
                <div className="mt-6 space-y-4 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-900">Email:</span> {companyInfo.email}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Location:</span> {companyInfo.location}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Delivery model:</span> Remote-first consultancy
                  </p>
                </div>
                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-sm font-semibold text-slate-900">What to include</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Current challenge and target outcome
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Relevant security or compliance requirements
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Desired timeline and stakeholders
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="card-shell rounded-2xl">
              <CardContent className="p-7 md:p-8">
                <h2 className="text-2xl font-bold text-slate-900">Start a conversation</h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl" placeholder="Your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl" placeholder="you@company.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company</FormLabel>
                          <FormControl>
                            <Input className="h-11 rounded-xl" placeholder="Company name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea className="min-h-[140px] rounded-xl" placeholder="Tell us about your project" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="h-11 w-full rounded-xl text-sm font-semibold btn-premium">
                      Start a conversation
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
