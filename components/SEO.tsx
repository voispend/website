import Head from "next/head";

type SEOProps = {
  title: string;
  description: string;
  canonical?: string;
  image?: string; // absolute URL preferred
};

export function SEO({
  title,
  description,
  canonical = "https://voispend.com/",
  image = "https://voispend.com/assets/og-voispend.jpg"
}: SEOProps) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VOISPEND",
    url: "https://voispend.com/",
    logo: "https://voispend.com/assets/logo.png",
    sameAs: ["https://x.com/voispend", "https://www.linkedin.com/company/voispend"]
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "VOISPEND",
    url: "https://voispend.com/",
    applicationCategory: "FinanceApplication",
    operatingSystem: "iOS, Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    description: "Voice-based expense tracker with receipt scan and smart reports.",
    image
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta name="theme-color" content="#0ea5a3" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
    </Head>
  );
}
