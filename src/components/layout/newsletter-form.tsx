"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <p className="flex items-center gap-2 rounded-md bg-white/5 px-3 py-2.5 text-sm text-emerald-400">
        <CheckCircle2 className="size-4 shrink-0" />
        You&apos;re subscribed. Look out for our next insight.
      </p>
    );
  }

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
      <Input
        type="email"
        required
        placeholder="you@company.com"
        aria-label="Email address"
        className="border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-emerald-400/50"
      />
      <Button type="submit" className="bg-emerald-500 text-navy-950 hover:bg-emerald-400">
        Subscribe
      </Button>
    </form>
  );
}