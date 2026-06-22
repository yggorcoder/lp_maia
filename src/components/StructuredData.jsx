import { config, getSiteUrl } from "../lib/config";

const structuredData = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${getSiteUrl()}/#software`,
  name: config.fullName,
  alternateName: config.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: getSiteUrl(),
  description: config.seo.description,
  offers: config.pricing.plans.map((plan) => ({
    "@type": "Offer",
    name: `Plano ${plan.name}`,
    price: plan.price,
    priceCurrency: "BRL",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: plan.price,
      priceCurrency: "BRL",
      unitText: "MONTH",
    },
  })),
  featureList: config.services.footerList,
  inLanguage: "pt-BR",
  sameAs: config.social.instagram?.url ? [config.social.instagram.url] : [],
});

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
    />
  );
}
