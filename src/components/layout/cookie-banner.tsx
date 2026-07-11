"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";

const CONSENT_KEY = "wt-cookie-consent";

function hasConsented() {
  return typeof window !== "undefined" && Boolean(window.localStorage.getItem(CONSENT_KEY));
}

export function CookieBanner() {
  const mounted = useMounted();
  const [dismissed, setDismissed] = useState(false);

  if (!mounted || dismissed || hasConsented()) return null;

  function respond(value: "accepted" | "rejected") {
    window.localStorage.setItem(CONSENT_KEY, value);
    setDismissed(true);
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/95 p-4 shadow-elevated backdrop-blur sm:p-5"
    >
      <div className="container-page flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-muted-foreground">
          We use cookies to improve your experience and understand how our site is used. See our{" "}
          <Link href="/legal/cookie-policy" className="font-medium text-primary underline-offset-2 hover:underline">
            Cookie Policy
          </Link>{" "}
          for details.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={() => respond("rejected")}>
            Reject non-essential
          </Button>
          <Button size="sm" onClick={() => respond("accepted")}>
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}