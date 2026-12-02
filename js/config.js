/**
 * HAVEN — Real Estate Campaign Template Configuration
 * --------------------------------------------------------------------------
 * Centralized content & branding configuration.
 * Replace any text, property details, pricing, images, or contact info here
 * to adapt this template for another real estate brand or campaign.
 *
 * NOTE: All property listings, prices, locations, and testimonials below
 * are fictional placeholder content for demonstration purposes only.
 */

window.HAVEN_CONFIG = {
  brand: {
    name: "HAVEN",
    tagline: "Architectural Living & Curated Spaces",
    description:
      "A residential real estate campaign showcasing thoughtfully designed apartments, villas, and architectural neighbourhoods built for modern living.",
    copyright: "© 2026 HAVEN Real Estate .",
  },

  announcement: {
    text: "FIND A PLACE THAT FEELS LIKE HOME.",
    linkLabel: "Explore Properties",
    linkHref: "#properties"
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Properties", href: "#properties" },
    { label: "Developments", href: "#developments" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ],

  navCta: {
    label: "Enquire Now",
    href: "#contact"
  },

  hero: {
    eyebrow: "Curated Residential Campaign",
    heading: "FIND YOUR PLACE IN THE WORLD.",
    description:
      "Discover thoughtfully designed spaces, beautiful neighbourhoods, and properties that fit the way you want to live.",
    primaryCta: { label: "Explore Properties", href: "#properties" },
    secondaryCta: { label: "Book a Consultation", href: "#contact" },
    image: "assets/images/hero.jpg",
    imageAlt: "Modern luxury architectural residence with warm timber and stone facade at golden hour"
  },

  brandIntro: {
    eyebrow: "Our Philosophy",
    heading: "MORE THAN FOUR WALLS. A PLACE TO BELONG.",
    paragraphs: [
      "HAVEN is built around a simple belief: the spaces we inhabit shape how we rest, gather, and grow. Rather than treating homes as interchangeable floor plans, we curate residences defined by natural light, honest materials, and enduring architectural proportion.",
      "From boutique city apartments to tranquil garden villas, every featured space is selected to help you envision a calmer, more intentional rhythm of everyday life."
    ],
    pillars: [
      { label: "Design Focus", value: "Natural Light & Proportion" },
      { label: "Material Palette", value: "Stone, Timber & Greenery" }
    ],
    image: "assets/images/brand-intro.jpg",
    imageAlt: "Sunlit architectural living room with warm oak floors and floor-to-ceiling windows"
  },

  propertiesSection: {
    heading: "EXPLORE FEATURED SPACES.",
    
    
    filters: [
      { id: "all", label: "All Spaces" },
      { id: "apartment", label: "Apartments" },
      { id: "villa", label: "Villas" }
    ]
  },

  properties: [
    {
      id: "green-residence",
      name: "The Green Residence",
      category: "apartment",
      type: "3 BHK Apartment",
      area: "1,650 sq. ft.",
      price: "Starting from ₹85 Lakhs",
      badge: "Residence",
      summary:
        "Corner-aspect apartment concept featuring planted wrap-around balconies, cross-ventilated living rooms, and warm timber accents.",
      highlights: [
        "3 Bedrooms · 3 Bathrooms · Dual-aspect living",
        "Expansive planted terrace balcony",
        "Illustrative floor plan placeholder"
      ],
      image: "assets/images/prop-green-residence.jpg",
      imageAlt: "Boutique 3 BHK apartment exterior with stepped stone balconies and lush greenery"
    },
    {
      id: "horizon-villa",
      name: "The Horizon Villa",
      category: "villa",
      type: "4 BHK Villa",
      area: "2,800 sq. ft.",
      price: "Starting from ₹1.8 Crore",
      badge: " Villa",
      summary:
        "Cantilevered contemporary villa concept opening seamlessly onto a private stone courtyard and tranquil reflecting water edge.",
      highlights: [
        "4 Bedrooms · Double-height living pavilion",
        "Private landscaped courtyard & deck",
        "Illustrative floor plan placeholder"
      ],
      image: "assets/images/prop-horizon-villa.jpg",
      imageAlt: "Contemporary 4 BHK luxury villa with cantilevered roof and stone terrace"
    },
    {
      id: "urban-nest",
      name: "Urban Nest",
      category: "apartment",
      type: "2 BHK Apartment",
      area: "1,150 sq. ft.",
      price: "Starting from ₹62 Lakhs",
      badge: "Residence",
      summary:
        "Efficient, sunlit city residence designed for modern routines, with an open dining kitchen and quiet study alcove.",
      highlights: [
        "2 Bedrooms · Open kitchen & dining lounge",
        "Sunlit Juliet & sit-out balcony",
        "Illustrative floor plan placeholder"
      ],
      image: "assets/images/prop-urban-nest.jpg",
      imageAlt: "Warm sunlit 2 BHK apartment interior with oak dining table and balcony greenery"
    },
    {
      id: "garden-estate",
      name: "The Garden Estate",
      category: "villa",
      type: "3 BHK Villa",
      area: "2,200 sq. ft.",
      price: "Starting from ₹1.25 Crore",
      badge: "Villa",
      summary:
        "Low-slung garden home framed by mature canopy trees, shaded timber pergolas, and generous indoor-outdoor entertaining terraces.",
      highlights: [
        "3 Bedrooms · Private lawn & timber pergola",
        "Natural stone pathways & shaded veranda",
        "Illustrative floor plan placeholder"
      ],
      image: "assets/images/prop-garden-estate.jpg",
      imageAlt: "Serene 3 BHK garden villa surrounded by mature trees and manicured lawn"
    }
  ],

  highlightsSection: {
    eyebrow: "Architectural Standards",
    heading: "DESIGNED AROUND YOUR LIFE.",
    items: [
      {
        icon: "architecture",
        title: "Thoughtful Architecture",
        description:
          "Balanced proportions, passive daylighting, and timeless natural materials that age with quiet grace."
      },
      {
        icon: "living",
        title: "Comfortable Living Spaces",
        description:
          "Generous room layouts planned for real daily routines, effortless hosting, and peaceful retreat."
      },
      {
        icon: "location",
        title: "Convenient Locations",
        description:
          "Positioned within calm residential pockets that remain thoughtfully connected to everyday essentials."
      },
      {
        icon: "amenities",
        title: "Modern Amenities",
        description:
          "Curated shared lounges, landscaped walkways, and wellness-oriented spaces built into the master plan."
      }
    ]
  },

  featuredDevelopment: {
    eyebrow: "Signature Development",
    name: "THE HAVEN RESIDENCES",
    description:
      "A low-density architectural enclave uniting warm sandstone facades, shaded colonnades, and a central landscaped courtyard. Conceived as a calm sanctuary away from urban rush while keeping city life within easy reach.",
    meta: [
      { label: "Location ", value: "Greenfield Enclave · Sector 14" },
      { label: "Property Type", value: "2, 3 & 4 BHK Residences & Garden Villas" },
      { label: "Starting Price", value: "From ₹78 Lakhs " }
    ],
    ctaLabel: "Explore Development",
    ctaHref: "#contact",
    image: "assets/images/featured-development.jpg",
    imageAlt: "The Haven Residences architectural enclave with sandstone facades and courtyard water feature"
  },

  lifestyleSection: {
    eyebrow: "Neighbourhood & Living",
    heading: "THE NEIGHBOURHOOD MATTERS.",
    intro:
      "A home extends beyond its threshold. Each HAVEN campaign highlights the surrounding rhythm of trees, walkways, and community spaces that make a neighbourhood feel welcoming.",
    pillars: [
      {
        title: "Green Spaces",
        description: "Tree-lined promenades, pocket gardens, and open lawns designed for morning walks and unhurried evenings."
      },
      {
        title: "Everyday Convenience",
        description: "Thoughtful access to daily essentials, neighbourhood cafés, and essential services without unnecessary friction."
      },
      {
        title: "Community Living",
        description: "Shared courtyard pavilions and quiet seating terraces that invite natural connection among neighbours."
      },
      {
        title: "Nearby Lifestyle Destinations",
        description: "Positioned near cultural venues, artisan markets, and recreational districts (customizable per project)."
      }
    ],
    images: [
      {
        src: "assets/images/lifestyle-1.jpg",
        alt: "Tree-lined residential promenade and green park walkway in morning sunlight"
      },
      {
        src: "assets/images/lifestyle-2.jpg",
        alt: "Warm timber courtyard pavilion and community outdoor lounge"
      }
    ]
  },

  whyHaven: {
    eyebrow: "The HAVEN Approach",
    heading: "A MORE THOUGHTFUL WAY TO FIND HOME.",
    items: [
      {
        number: "01",
        title: "Curated Property Choices",
        description:
          "Every featured residence is presented with clear architectural context rather than overwhelming, cluttered directories."
      },
      {
        number: "02",
        title: "Clear Information",
        description:
          "Transparent layout summaries, indicative sizing, and structured specifications help visitors evaluate spaces with confidence."
      },
      {
        number: "03",
        title: "Personalised Assistance",
        description:
          "Dedicated consultation pathways allow prospective buyers to share preferences and receive tailored project walkthroughs."
      },
      {
        number: "04",
        title: "Customer-Focused Guidance",
        description:
          "A calm, pressure-free experience focused on matching people with spaces that genuinely suit their stage of life."
      }
    ]
  },

  testimonialsSection: {
    eyebrow: "Client Perspectives",
    heading: "STORIES OF FINDING HOME.",
   
    items: [
      {
        name: "Ananya & Rohan Mehta",
        role: "3 BHK Residence",
        rating: 5,
        quote:
          "From our very first conversation, the process felt calm and unhurried. Seeing the natural light in the courtyard immediately helped us picture our mornings here."
      },
      {
        name: "Vikramaditya Rao",
        role: "Garden Villa",
        rating: 5,
        quote:
          "Every detail—from material samples to neighbourhood orientation—was explained clearly. It felt less like a sales pitch and more like architectural guidance."
      },
      {
        name: "Meera Krishnan",
        role: "2 BHK Apartment",
        rating: 5,
        quote:
          "We appreciated how thoughtfully the layouts balanced privacy and openness. The guidance made choosing our next address effortless."
      }
    ]
  },

  enquirySection: {
    eyebrow: "Private Consultation",
    heading: "LET'S FIND YOUR NEXT ADDRESS.",
    description:
      "Share your preferences below to request a sample brochure or schedule a consultation with our advisory team.",
    
    propertyTypes: [
      "2 BHK Apartment",
      "3 BHK Apartment",
      "3 BHK Villa",
      "4 BHK Villa",
      "The Haven Residences (Development)"
    ],
    budgetRanges: [
      "₹60 Lakhs – ₹85 Lakhs",
      "₹85 Lakhs – ₹1.25 Crore",
      "₹1.25 Crore – ₹1.80 Crore",
      "₹1.80 Crore+"
    ]
  },

  banner: {
    eyebrow: "Begin Your Search",
    heading: "YOUR NEXT CHAPTER STARTS HERE.",
    description: "Discover spaces designed for the life you want to create.",
    ctaLabel: "Explore Properties",
    ctaHref: "#properties",
    image: "assets/images/banner.jpg",
    imageAlt: "Atmospheric dusk view of a modern luxury residence with warm interior glow"
  },

  footer: {
    quickLinks: [
      { label: "Home", href: "#home" },
      { label: "Properties", href: "#properties" },
      { label: "The Haven Residences", href: "#developments" },
      { label: "About HAVEN", href: "#about" },
      { label: "Enquire Now", href: "#contact" }
    ],
    propertyCategories: [
      { label: "2 BHK Apartments", href: "#properties", filter: "apartment" },
      { label: "3 BHK Apartments", href: "#properties", filter: "apartment" },
      { label: "Luxury Villas", href: "#properties", filter: "villa" },
      { label: "Garden Estates", href: "#properties", filter: "villa" }
    ],
    contact: {
      address: "42 Parkside Boulevard",
      phone: "+91 12345 67890",
      email: "hello@haven-example.com ",
      hours: "Mon – Sat · 10:00 AM – 6:30 PM"
    },
    socials: [
      { label: "Instagram", href: "#contact" },
      { label: "LinkedIn", href: "#contact" },
      { label: "Pinterest", href: "#contact" }
    ]
  }
};
