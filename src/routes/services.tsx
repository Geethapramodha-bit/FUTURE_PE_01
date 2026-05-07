import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Plug,
  Wrench,
  Brush,
  Snowflake,
  Paintbrush,
  Hammer,
  Sparkles,
  Truck,
  Shield,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Suvidha Elite" },
      {
        name: "description",
        content:
          "Browse verified professionals for electrical, plumbing, cleaning, AC, painting, carpentry, pest control, and more. Book trusted experts in minutes.",
      },
      { property: "og:title", content: "Our Services — Suvidha Elite" },
      {
        property: "og:description",
        content:
          "Verified pros for every home and daily need. Transparent pricing and quality guaranteed.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Plug,
    name: "Electrical Services",
    desc: "Switches, wiring, fan and light installation, MCB issues, and emergency electrical fixes by certified electricians.",
  },
  {
    icon: Wrench,
    name: "Plumbing Services",
    desc: "Leak repair, tap and pipe fitting, bathroom installations, blockage clearing — same-day plumbing help.",
  },
  {
    icon: Brush,
    name: "Home Cleaning",
    desc: "Deep cleaning, kitchen and bathroom cleaning, sofa and carpet shampoo — spotless results, every time.",
  },
  {
    icon: Snowflake,
    name: "AC Repair & Service",
    desc: "Installation, gas refilling, deep service, and repairs for split, window, and cassette ACs.",
  },
  {
    icon: Paintbrush,
    name: "Painting",
    desc: "Interior and exterior painting, texture finishes, and wall touch-ups by skilled painters.",
  },
  {
    icon: Hammer,
    name: "Carpentry",
    desc: "Furniture repair, modular fittings, door and window fixes, and custom woodwork on demand.",
  },
  {
    icon: Sparkles,
    name: "Pest Control",
    desc: "Safe, family-friendly treatments for cockroaches, termites, rodents, and mosquitoes.",
  },
  {
    icon: Truck,
    name: "Packers & Movers",
    desc: "Reliable home shifting with packing, loading, transport, and unpacking — handled end-to-end.",
  },
  {
    icon: Shield,
    name: "Appliance Repair",
    desc: "Washing machine, refrigerator, microwave, and geyser repair by trained technicians.",
  },
];

function ServicesPage() {
  return (
    <div>
      <section className="border-b border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Verified professionals for every home and daily need. Transparent
            pricing, punctual service, quality guaranteed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Card key={s.name} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
              <CardContent className="p-6">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  Book now <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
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
            Don't see what you need?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Tell us what's on your list — we'll connect you with the right pro.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link to="/contact">Request a Service</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
