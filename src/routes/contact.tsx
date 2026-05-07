import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Suvidha Elite" },
      {
        name: "description",
        content:
          "Book a verified professional or get in touch with the Suvidha Elite team. We're here to help, every day from 8am to 10pm.",
      },
      { property: "og:title", content: "Contact Us — Suvidha Elite" },
      {
        property: "og:description",
        content: "Get in touch or book a trusted home service in minutes.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <section className="border-b border-border/60 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Let's get you the right pro
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Tell us what you need — we'll match you with a verified professional
            near you, fast.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-3">
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Call us</p>
              <p className="text-sm text-muted-foreground">+91 90000 00000</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-sm text-muted-foreground">support@suvidhaelite.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Service hours</p>
              <p className="text-sm text-muted-foreground">Mon–Sun · 8am–10pm</p>
            </div>
          </div>
        </div>

        <Card className="md:col-span-2">
          <CardContent className="p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-semibold">Request received</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Thanks for reaching out. A Suvidha Elite agent will contact
                  you shortly to confirm your booking.
                </p>
                <Button className="mt-6" onClick={() => setSubmitted(false)}>
                  Submit another request
                </Button>
              </div>
            ) : (
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" required placeholder="Your name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" required placeholder="+91 9XXXXXXXXX" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@email.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="service">Service needed</Label>
                  <Input id="service" required placeholder="e.g. Plumbing, AC repair, Cleaning" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Tell us more</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Describe what you need help with…"
                  />
                </div>
                <Button type="submit" size="lg" className="justify-self-start">
                  Send request
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
