"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { servicesNav, industriesNav } from "@/lib/data/nav";
import { getIcon } from "@/lib/icon-map";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const simpleLinks = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/90 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm"
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6 py-3">
        <Logo />

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[720px] grid-cols-2 gap-1 p-4">
                  {servicesNav.map((item) => {
                    const service = services.find((s) => `/services/${s.slug}` === item.href);
                    const Icon = getIcon(service?.icon ?? "Compass");
                    return (
                      <NavigationMenuLink
                        key={item.href}
                        render={<Link href={item.href} />}
                        className="!items-start gap-3 !p-3"
                      >
                        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Icon className="size-4" />
                        </span>
                        <span className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold text-foreground">{item.label}</span>
                          <span className="text-xs leading-relaxed text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                      </NavigationMenuLink>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between border-t border-border px-5 py-3">
                  <span className="text-xs text-muted-foreground">
                    Every service, delivered end-to-end.
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    View all services <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Industries</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[560px] grid-cols-2 gap-1 p-4">
                  {industriesNav.map((item) => (
                    <NavigationMenuLink key={item.href} render={<Link href={item.href} />} className="!p-3">
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </NavigationMenuLink>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-border px-5 py-3">
                  <span className="text-xs text-muted-foreground">
                    Sector expertise built on real delivery experience.
                  </span>
                  <Link
                    href="/industries"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    View all industries <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {simpleLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink render={<Link href={link.href} />} className="px-2.5 py-1.5 text-sm font-medium">
                  {link.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button render={<Link href="/careers" />} variant="ghost" size="sm">
            Find Jobs
          </Button>
          <Button render={<Link href="/contact#hire-talent" />} variant="outline" size="sm">
            Hire Talent
          </Button>
          <Button render={<Link href="/contact" />} size="sm" className="h-9 px-4">
            Book a Consultation
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <nav className="mt-10 flex flex-col gap-1 px-4">
                <MobileSection title="Services" items={servicesNav} onNavigate={() => setMobileOpen(false)} />
                <MobileSection title="Industries" items={industriesNav} onNavigate={() => setMobileOpen(false)} />
                <div className="mt-2 flex flex-col gap-1 border-t border-border pt-4">
                  {simpleLinks.map((link) => (
                    <SheetClose key={link.href} render={<Link href={link.href} />} className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
                      {link.label}
                    </SheetClose>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  <SheetClose render={<Link href="/careers" className={buttonVariants({ variant: "outline" })} />}>
                    Find Jobs
                  </SheetClose>
                  <SheetClose render={<Link href="/contact" className={buttonVariants({})} />}>
                    Book a Consultation
                  </SheetClose>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileSection({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  return (
    <div className="border-b border-border pb-3">
      <p className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </p>
      <div className="flex flex-col">
        {items.map((item) => (
          <SheetClose
            key={item.href}
            render={<Link href={item.href} onClick={onNavigate} />}
            className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
          >
            {item.label}
          </SheetClose>
        ))}
      </div>
    </div>
  );
}