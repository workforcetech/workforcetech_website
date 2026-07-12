import { Calendar, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function ContactSidebar() {
  const whatsappMessage = encodeURIComponent(
    "Hi Workforce Tech, I'd like to find out more about your services."
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground">Contact details</h3>
        <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary">
          <Mail className="size-4 shrink-0 text-primary" /> {siteConfig.contact.email}
        </a>
        <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary">
          <Phone className="size-4 shrink-0 text-primary" /> {siteConfig.contact.phoneDisplay}
        </a>
        <span className="flex items-start gap-3 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
          {siteConfig.contact.address.streetAddress}, {siteConfig.contact.address.addressLocality}{" "}
          {siteConfig.contact.address.postalCode}, United Kingdom
        </span>
      </div>

      <a
        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-50 p-6 transition hover:bg-emerald-100"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
          <MessageCircle className="size-5" fill="currentColor" strokeWidth={0} />
        </span>
        <div>
          <p className="font-semibold text-foreground">Chat on WhatsApp</p>
          <p className="text-sm text-muted-foreground">Usually replies within the hour</p>
        </div>
      </a>

      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Calendar className="size-5" />
        </span>
        <div>
          <p className="font-semibold text-foreground">Prefer to talk it through?</p>
          <p className="text-sm text-muted-foreground">
            Mention it in the form and we&rsquo;ll send you a link to book a call directly.
          </p>
        </div>
      </div>
    </div>
  );
}
