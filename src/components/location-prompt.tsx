import { useEffect, useState } from "react";
import { MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const KEY = "suvidha:location-prompt";

export function LocationPrompt() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "granted" | "denied">("idle");

  useEffect(() => {
    try {
      const seen = localStorage.getItem(KEY);
      if (!seen) {
        const t = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(t);
      }
    } catch {}
  }, []);

  const close = (value: "granted" | "denied" | "dismissed") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setOpen(false);
  };

  const allow = () => {
    if (!("geolocation" in navigator)) {
      setStatus("denied");
      close("denied");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setStatus("granted");
        close("granted");
      },
      () => {
        setStatus("denied");
        close("denied");
      },
      { timeout: 10000 },
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-background/60 backdrop-blur-sm animate-in fade-in"
        onClick={() => close("dismissed")}
      />
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        <button
          aria-label="Close"
          onClick={() => close("dismissed")}
          className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Allow location access</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              We use your location to show verified professionals available near
              you and provide accurate arrival times.
            </p>
          </div>
        </div>
        {status === "denied" && (
          <p className="mt-4 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
            Location access was denied. You can still browse services manually.
          </p>
        )}
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => close("dismissed")}>
            Not now
          </Button>
          <Button onClick={allow}>Allow location</Button>
        </div>
      </div>
    </div>
  );
}
