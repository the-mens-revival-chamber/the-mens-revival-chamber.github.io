import { SITE_CONFIG } from "./site-config";

/**
 * Builds the validated JSON-LD `@graph` injected into `<head>`.
 *
 * Entities declared:
 * - WebSite (with SearchAction-free clean publisher link)
 * - HealthAndBeautyBusiness (subtype of LocalBusiness — best fit for massage & bodywork)
 * - OfferCatalog + Service (Single Session + 3 Revival Membership tiers)
 * - FAQPage (powers Google rich results, AEO snippets & AI engine citations)
 * - WebPage + SpeakableSpecification (voice search & AI readout optimization)
 * - BreadcrumbList
 *
 * Verify live output anytime at https://validator.schema.org/
 */
export function buildHomeSchema() {
  const { siteUrl, brandName, address, instagramCanonical, serviceAreas } =
    SITE_CONFIG;

  const businessId = `${siteUrl}/#business`;
  const websiteId = `${siteUrl}/#website`;
  const pageId = `${siteUrl}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: brandName,
        description: SITE_CONFIG.seo.description,
        inLanguage: "en-AU",
        publisher: { "@id": businessId },
      },
      {
        "@type": "HealthAndBeautyBusiness",
        "@id": businessId,
        name: brandName,
        alternateName: "The Men's Revival Chamber — By Men, For Men",
        slogan: SITE_CONFIG.motto,
        description:
          "A dedicated men-only full-body deep tissue massage and therapeutic bodywork sanctuary in Condell Park, Sydney. Strictly for men. By appointment only.",
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${siteUrl}/og-image.jpg`,
        priceRange: "$$",
        currenciesAccepted: "AUD",
        paymentAccepted: "Credit Card, Debit Card, Stripe Online Payment",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${address.landmark}, ${address.street}`,
          addressLocality: address.suburb,
          addressRegion: address.state,
          postalCode: address.postcode,
          addressCountry: address.country,
        },
        areaServed: serviceAreas.map((area) => ({
          "@type": "AdministrativeArea",
          name: `${area}, NSW, Australia`,
        })),
        sameAs: [instagramCanonical],
        ...(SITE_CONFIG.phone ? { telephone: SITE_CONFIG.phone } : {}),
        ...(SITE_CONFIG.email ? { email: SITE_CONFIG.email } : {}),
        knowsAbout: [
          "Deep tissue massage",
          "Therapeutic bodywork",
          "Men's physical recovery",
          "Muscle tension relief",
          "Stress reduction",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Massage & Revival Membership Options",
          itemListElement: [
            {
              "@type": "Offer",
              name: SITE_CONFIG.singleSession.name,
              description:
                "Flexible single full-body deep tissue massage and therapeutic bodywork session with no ongoing commitment.",
              price: SITE_CONFIG.singleSession.price.toFixed(2),
              priceCurrency: "AUD",
              availability: "https://schema.org/InStock",
              url: `${siteUrl}/#booking`,
              itemOffered: {
                "@type": "Service",
                name: "Single Full-Body Deep Tissue Massage",
                serviceType: "Men's Deep Tissue Massage",
                audience: {
                  "@type": "PeopleAudience",
                  suggestedGender: "male",
                },
                provider: { "@id": businessId },
              },
            },
            ...SITE_CONFIG.memberships.map((tier) => ({
              "@type": "Offer",
              name: `${tier.name} (${tier.cadenceLabel})`,
              description: `${tier.shortTag}. $${tier.deposit.toFixed(2)} refundable holding deposit; $${tier.initialPayment.toFixed(2)} initial payment including first session. Automatically charged ${tier.billingCycle}.`,
              price: tier.pricePerSession.toFixed(2),
              priceCurrency: "AUD",
              availability: "https://schema.org/InStock",
              url: `${siteUrl}/#memberships`,
              itemOffered: {
                "@type": "Service",
                name: tier.name,
                serviceType: "Men's Therapeutic Bodywork Membership",
                audience: {
                  "@type": "PeopleAudience",
                  suggestedGender: "male",
                },
                provider: { "@id": businessId },
              },
            })),
          ],
        },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: `${siteUrl}/`,
        name: SITE_CONFIG.seo.title,
        description: SITE_CONFIG.seo.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
        inLanguage: "en-AU",
        dateModified: SITE_CONFIG.lastUpdated,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#hero-summary", "#about-summary", "#faq"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq-schema`,
        mainEntity: SITE_CONFIG.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
        ],
      },
    ],
  };
}

/** Breadcrumb + WebPage schema for `/privacy-policy/`. */
export function buildPrivacySchema() {
  const { siteUrl, brandName } = SITE_CONFIG;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        url: `${siteUrl}/privacy-policy/`,
        name: `Privacy Policy | ${brandName}`,
        description:
          "Privacy Policy for The Men's Revival Chamber in Condell Park, NSW. How we collect, protect, and use booking and payment data under Australian Privacy Law.",
        inLanguage: "en-AU",
        dateModified: SITE_CONFIG.lastUpdated,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Privacy Policy",
            item: `${siteUrl}/privacy-policy/`,
          },
        ],
      },
    ],
  };
}
