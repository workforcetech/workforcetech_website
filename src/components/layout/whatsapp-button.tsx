import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppButton() {
  const message = encodeURIComponent("Hi Workforce Tech, I'd like to find out more about your services.");

  return (
    <a
      href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-elevated transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="size-6" fill="currentColor" strokeWidth={0} />
    </a>
  );
}