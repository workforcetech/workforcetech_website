import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { LinkedInIcon, XSocialIcon } from "@/components/icons/social-icons";
import { footerNav } from "@/lib/data/nav";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="flex flex-col gap-5">
          <Logo invert />
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            {siteConfig.description}
          </p>
          <div className="flex flex-col gap-2.5 text-sm text-white/70">
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-4 shrink-0" /> {siteConfig.contact.email}
            </a>
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-4 shrink-0" /> {siteConfig.contact.phoneDisplay}
            </a>
            <span className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {siteConfig.contact.address.streetAddress}, {siteConfig.contact.address.addressLocality}{" "}
              {siteConfig.contact.address.postalCode}, United Kingdom
            </span>
          </div>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Workforce Tech on LinkedIn"
              className="flex size-9 items-center justify-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <a
              href={siteConfig.social.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Workforce Tech on X"
              className="flex size-9 items-center justify-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <XSocialIcon className="size-4" />
            </a>
          </div>
        </div>

        <FooterColumn title="Company" links={footerNav.company} />
        <FooterColumn title="Services" links={footerNav.services} />
        <FooterColumn title="Industries" links={footerNav.industries} />

        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/50">Stay informed</p>
          <p className="text-sm leading-relaxed text-white/60">
            Insights on cloud, data, AI and hiring — straight to your inbox. No noise.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. Registered in England &amp; Wales. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            {footerNav.legal.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold uppercase tracking-wide text-white/50">{title}</p>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-white/70 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}