import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Target, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Suvidha Elite" },
      {
        name: "description",
        content:
          "Suvidha Elite is on a mission to make trusted home services accessible to every family — through verified pros, fair pricing, and quality you can count on.",
      },
      { property: "og:title", content: "About Us — Suvidha Elite" },
      {
        property: "og:description",
        content:
          "Our mission is simple — make hiring trusted professionals effortless for every home.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Heart, title: "Customer first", desc: "Every decision starts with your peace of mind." },
  { icon: Target, title: "Quality, always", desc: "We hold our pros to a high, consistent bar." },
  { icon: Users, title: "Empowering pros", desc: "We help skilled workers grow and earn fairly." },
  { icon: Award, title: "Trust by design", desc: "Verified profiles, ratings, and a service guarantee." },
];

function AboutPage() {
  return (
    <div>
      <section className="border-b border-border/60 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Built on trust. Powered by quality.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Suvidha Elite connects households with verified professionals across
            essential home services — making everyday life easier, one booking
            at a time.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2 className="text-2xl font-bold">Our story</h2>
          <p className="mt-3 text-muted-foreground">
            We started Suvidha Elite with a simple belief: finding a trusted
            professional shouldn't be stressful. Whether it's a midnight plumbing
            emergency, a deep clean before guests arrive, or a quick electrical
            fix — every household deserves dependable help, on time and at a fair
            price.
          </p>
          <p className="mt-3 text-muted-foreground">
            Today, we serve thousands of families with a growing network of
            background-verified, trained, and rated professionals — across
            cleaning, electrical, plumbing, AC, painting, carpentry, and more.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border bg-background p-6">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div
          className="rounded-2xl border p-10 text-center md:p-14"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--primary) 12%, var(--background)) 0%, var(--background) 100%)",
          }}
        >
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Join thousands of happy homes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Experience the easiest way to book trusted professionals.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link to="/contact">Book a Service</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
