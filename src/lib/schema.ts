import type { CityPageData } from "@/data/city-page-data";

export function buildCitySchemas(data: CityPageData) {
  const url = `https://homeimprovement.bid/${data.slug}`;
  const image = "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=1600&q=80";

  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "homeimprovement.bid",
      url: "https://homeimprovement.bid",
      slogan: "Get Connected. Get Quotes.",
      areaServed: `${data.city}, ${data.stateCode}`
    },
    {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "RoofingContractor"],
      name: `homeimprovement.bid ${data.city} Roofing Lead Network`,
      image,
      telephone: data.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: "123 Placeholder Ave",
        addressLocality: data.city,
        addressRegion: data.stateCode,
        postalCode: "45202",
        addressCountry: "US"
      },
      areaServed: data.neighborhoods,
      url
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Roofing lead generation and quote matching",
      areaServed: `${data.city}, ${data.state}`,
      provider: {
        "@type": "Organization",
        name: "homeimprovement.bid"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://homeimprovement.bid/" },
        { "@type": "ListItem", position: 2, name: `${data.city} Roofing`, item: url }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: image,
      description: `${data.city} Ohio roofing service hero image`
    }
  ];
}
