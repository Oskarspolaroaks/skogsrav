import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const KEY = "skogsrav_cookie_consent";

function apply(value: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* ignore */
  }
  window.gtag?.("consent", "update", { analytics_storage: value });
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {
      /* ignore */
    }
    if (!stored) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  if (!open) return null;

  const choose = (v: "granted" | "denied") => {
    apply(v);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-lg border border-border bg-background/95 p-5 shadow-lg backdrop-blur-sm sm:flex sm:items-center sm:gap-6"
    >
      <p className="min-w-0 text-sm text-muted-foreground">
        We use Google Analytics cookies to understand how the website is used. They are only set with your consent.{" "}
        <Link to="/cookie-policy" className="text-accent underline-offset-4 hover:underline">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-4 flex shrink-0 gap-3 sm:mt-0">
        <Button variant="outline" size="sm" onClick={() => choose("denied")}>
          Decline
        </Button>
        <Button size="sm" onClick={() => choose("granted")}>
          Accept
        </Button>
      </div>
    </div>
  );
}
