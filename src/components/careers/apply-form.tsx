"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ApplyForm({ jobTitle }: { jobTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-50 p-10 text-center">
        <CheckCircle2 className="size-10 text-emerald-600" />
        <h3 className="text-lg font-semibold text-foreground">Application received</h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Thanks for applying for {jobTitle}. Our talent team reviews every application and will
          be in touch within 5 working days if there&rsquo;s a fit.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-7">
      <h3 className="font-heading text-xl font-semibold text-foreground">Apply for this role</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="full-name">Full name</Label>
          <Input id="full-name" name="full-name" required placeholder="Jordan Smith" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="jordan@email.com" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="phone">Phone number</Label>
        <Input id="phone" name="phone" type="tel" placeholder="+44 7700 900000" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="resume">Upload your CV / résumé</Label>
        <label
          htmlFor="resume"
          className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-muted/40 px-6 py-8 text-center transition-colors hover:border-primary/40 hover:bg-primary/5"
        >
          <UploadCloud className="size-6 text-primary" />
          <span className="text-sm font-medium text-foreground">
            {fileName ?? "Click to upload, or drag and drop"}
          </span>
          <span className="text-xs text-muted-foreground">PDF or Word, up to 5MB</span>
          <input
            id="resume"
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className="sr-only"
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? null)}
          />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="note">Anything else we should know?</Label>
        <Textarea id="note" name="note" rows={3} placeholder="Notice period, visa status, salary expectations..." />
      </div>

      <Button type="submit" size="lg" className="mt-1">
        Submit Application
      </Button>
      <p className="text-xs text-muted-foreground">
        By applying, you agree to our{" "}
        <a href="/legal/privacy-policy" className="underline hover:text-primary">
          Privacy Policy
        </a>
        . We&rsquo;ll only use your details to progress this application.
      </p>
    </form>
  );
}