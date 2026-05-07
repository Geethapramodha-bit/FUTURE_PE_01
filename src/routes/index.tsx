import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Clock,
  BadgeCheck,
  Sparkles,
  Wrench,
  Plug,
  Brush,
  Hammer,
  Paintbrush,
  Snowflake,
  ArrowRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suvidha Elite — Trusted Professionals, One Tap Away" },
      {
        name: "description",
        content:
          "Book verified electricians, plumbers, cleaners, and more. Fast, affordable, and 100% trusted home services with Suvidha Elite.",
      },
      { property: "og:title", content: "Suvidha Elite — Trusted Professionals, One Tap Away" },
      {
        property: "og:description",
        content:
          "Verified pros for every home need. Transparent pricing, on-time service, and quality you can rely on.",
      },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Plug, name: "Electricians", desc: "Wiring, repairs & installations." },
  { icon: Wrench, name: "Plumbers", desc: "Leaks, fittings & emergencies." },
  { icon: Brush, name: "Cleaners", desc: "Deep cleaning, done right." },
  { icon: Snowflake, name: "AC Service", desc: "Repair, install & maintenance." },
  { icon: Paintbrush, name: "Painters", desc: "Interiors that feel brand new." },
  { icon: Hammer, name: "Carpenters", desc: "Custom fixes & furniture." },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Background-verified pros",
    desc: "Every professional is vetted, trained, and rated by real customers.",
  },
  {
    icon: Clock,
    title: "On-time, every time",
    desc: "Same-day bookings and punctual arrivals, guaranteed.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent pricing",
    desc: "No hidden fees. Know the cost before the work starts.",
  },
  {
    icon: Sparkles,
    title: "Service quality promise",
    desc: "Not satisfied? We'll make it right — at no extra cost.",
  },
];

const testimonials = [
  {
    quote:
      "Booked an electrician within minutes — friendly, professional, and fairly priced. Suvidha Elite is now my go-to.",
    name: "Priya S.",
    role: "Homeowner, Bengaluru",
  },
  {
    quote:
      "The cleaning team was outstanding. My apartment looks brand new. Easy booking and zero hassle.",
    name: "Rahul M.",
    role: "Tenant, Mumbai",
  },
  {
    quote:
      "Plumber arrived on time and fixed the issue in one visit. Transparent pricing — exactly what they quoted.",
    name: "Anita K.",
    role: "Homeowner, Delhi",
  },
];

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 0%, color-mix(in oklab, var(--primary) 15%, transparent) 0%, transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3 w-3" /> Trusted by 10,000+ households
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              Trusted Professionals.
              <br />
              <span className="text-primary">One Tap Away.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              From electricians to cleaners — book verified experts for every
              home and daily need. Fast, affordable, and quality-assured.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/contact">
                  Book a Service <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Services for every home need
            </h2>
            <p className="mt-2 text-muted-foreground">
              Verified professionals across the categories you use most.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Card
              key={s.name}
              className="group transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardContent className="flex items-start gap-4 p-6">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Why customers choose Suvidha Elite
            </h2>
            <p className="mt-2 text-muted-foreground">
              Built on trust, powered by quality. Here's what makes us different.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border bg-background p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Loved by thousands of homes
          </h2>
          <p className="mt-2 text-muted-foreground">
            Real reviews from real customers across India.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardContent className="p-6">
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">
                  "{t.quote}"
                </p>
                <div className="mt-6">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div
          className="overflow-hidden rounded-2xl border p-10 md:p-14"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--primary) 12%, var(--background)) 0%, var(--background) 100%)",
          }}
        >
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Need help today? Book in 60 seconds.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Tell us what you need — we'll match you with a verified pro near
                you, fast.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button asChild size="lg">
                <Link to="/contact">Book a Service</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/services">Browse Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
