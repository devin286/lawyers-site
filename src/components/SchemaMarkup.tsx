import { Helmet } from "react-helmet-async";
import { CONTACT_INFO } from "@/constants/contact";

interface OrganizationSchemaProps {
  type?: "organization" | "localBusiness" | "legalService" | "attorney";
  name?: string;
  description?: string;
  service?: string;
  areaServed?: string[];
}

export const OrganizationSchema = ({
  type = "organization",
  name = CONTACT_INFO.brandName,
  description = `Experienced attorneys serving Kingsport, Bristol, and surrounding areas. Personal injury, bankruptcy, disability, and more.`,
  service,
  areaServed = ["Kingsport, TN", "Bristol, TN"]
}: OrganizationSchemaProps) => {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type === "organization" ? "LegalService" : type === "localBusiness" ? "Attorney" : "LegalService",
    "name": name,
    "description": description,
    "url": "https://www.deangreer.com",
    "telephone": CONTACT_INFO.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": CONTACT_INFO.locations.kingsport.address.split(',')[0],
      "addressLocality": "Kingsport",
      "addressRegion": "TN",
      "postalCode": "37664",
      "addressCountry": "US"
    },
    "areaServed": areaServed.map(area => ({
      "@type": "City",
      "name": area
    })),
    "openingHours": "Mo,Tu,We,Th,Fr 08:00-17:00",
    "image": "https://www.deangreer.com/logo.png"
  };

  if (service) {
    baseSchema["serviceType"] = service;
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(baseSchema)}
      </script>
    </Helmet>
  );
};

interface FAQSchemaProps {
  faqs: Array<{ question: string; answer: string }>;
}

export const FAQSchema = ({ faqs }: FAQSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

interface BreadcrumbSchemaProps {
  items: Array<{ name: string; url: string }>;
}

export const BreadcrumbSchema = ({ items }: BreadcrumbSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

interface ServiceSchemaProps {
  name: string;
  description: string;
  serviceType: string;
  provider?: string;
}

export const ServiceSchema = ({
  name,
  description,
  serviceType,
  provider = CONTACT_INFO.brandName
}: ServiceSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": serviceType,
    "name": name,
    "description": description,
    "provider": {
      "@type": "LegalService",
      "name": provider,
      "areaServed": [
        {
          "@type": "City",
          "name": "Kingsport, TN"
        },
        {
          "@type": "City",
          "name": "Bristol, TN"
        }
      ]
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Individuals seeking legal assistance"
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};
