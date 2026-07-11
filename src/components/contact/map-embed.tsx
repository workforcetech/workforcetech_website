import { siteConfig } from "@/lib/site-config";

export function MapEmbed() {
  const query = encodeURIComponent(
    `${siteConfig.contact.address.streetAddress}, ${siteConfig.contact.address.addressLocality} ${siteConfig.contact.address.postalCode}, United Kingdom`
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <iframe
        title="Workforce Tech office location"
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        width="100%"
        height="360"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
