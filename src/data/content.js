export const SITE_CONTENT = {
  brand: {
    name: 'RJ International Travels',
    tag: 'IATA Accredited Travel Agency',
    shortTag: 'IATA Accredited',
    logoSrc: '/images/rj-logo.jpg',
    logoAlt: 'RJ International Travels Logo',
    copyright: '© 2026 RJ International Travels. All rights reserved.',
  },

  contactInfo: {
    phoneDisplay: '+1 780 300 7373',
    phoneHref: 'tel:+17803007373',
    whatsappDisplay: '+91 95921 07373',
    whatsappHref: 'https://wa.me/919592107373',
    footerWhatsappHref: 'https://wa.me/17803007373',
    facebookHref: 'https://www.facebook.com/share/1DZuqMaMxh/?mibextid=wwXIfr',
    emails: [
      { label: 'info@rjit.ca', href: 'mailto:info@rjit.ca' },
      { label: 'bookings@rjit.ca', href: 'mailto:bookings@rjit.ca' },
    ],
    offices: [
      { name: 'Edmonton Office', location: 'Edmonton, Alberta, Canada' },
      { name: 'Moga / Jagraon', location: 'Punjab, India' },
    ],
    hours: 'Mon–Sat 9AM–7PM MT',
  },

  navbar: {
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Flights', href: '#flights', serviceId: 'flights' },
      {
        label: 'Visa Assistance',
        href: '#visa-assistance',
        serviceId: 'visa-assistance',
      },
      { label: 'Hotels', href: '#hotels', serviceId: 'hotels' },
      {
        label: 'Travel Services',
        href: '#travel-services',
        serviceId: 'travel-services',
      },
      { label: 'About Us', href: '#trust' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Get a Quote',
    ctaHref: '#quote',
  },

  hero: {
    eyebrow: 'RJ International Travels',
    headlineLead: 'Your Journey,',
    headlineAccent: 'Crafted Personally',
    subtitle:
      'International flights, visa assistance, hotels and complete trip planning — handled by a real Canada-based agent who answers the phone.',
    trustBadges: [
      'IATA Accredited',
      'Personalized Service',
      'Canada Based',
      '24/7 Support',
    ],
    backgroundImage: '/images/hero/hero-1-flights.jpg',
    backgroundAlt:
      'International jetliner wing soaring above twilight clouds in navy and gold',
    carouselIntervalMs: 1600,
    backgroundImages: [
      {
        src: '/images/hero/hero-1-flights.jpg',
        alt: 'International jetliner wing soaring above twilight clouds in navy and gold',
      },
      {
        src: '/images/hero/hero-2-europe.jpg',
        alt: 'Panoramic dusk view of Paris and the Eiffel Tower in warm gold under a navy sky',
      },
      {
        src: '/images/hero/hero-3-canada.jpg',
        alt: 'Twilight view of the Canadian Rockies and emerald alpine lake',
      },
      {
        src: '/images/hero/hero-4-dubai.jpg',
        alt: 'Dubai waterfront skyline glowing in gold beneath a deep navy evening sky',
      },
    ],
  },

  quoteForm: {
    id: 'quote',
    label: 'Plan Your Trip',
    title: 'Get a personalized quote',
    note: 'Reply within 24 hours · No obligation',
    privacyNote:
      "We'll only use your details to prepare your quote. Your privacy is respected.",
    submitLabel: 'Get My Quote',
    submittingLabel: 'Sending Request...',
    passengersOptions: [
      '1 Passenger',
      '2 Passengers',
      '3 Passengers',
      '4 Passengers',
      '5 Passengers',
      '6 Passengers',
      '7 Passengers',
      '8 Passengers',
      '9 Passengers',
    ],
    travelClasses: ['Economy', 'Premium Economy', 'Business', 'First'],
    helpWithOptions: [
      'Flight Booking',
      'Hotel',
      'Visa Assistance',
      'Complete Travel Planning',
      'Other',
    ],
  },

  services: {
    id: 'services',
    label: 'Our Services',
    title: 'Travel, Simplified.',
    subtitle:
      'One agency, one dedicated agent, every part of your journey covered.',
    items: [
      {
        id: 'flights',
        slug: 'flights',
        navLabel: 'Flights',
        icon: 'Plane',
        title: 'International Flights',
        tagline: '800+ Airlines · Multi-City · Group Bookings',
        description:
          'Best fares across 800+ airlines. Multi-city, group bookings and hard-to-find routes with a real agent on your side.',
        details:
          'Whether you are flying between Canada, India, the United States, the Middle East, or Europe, our agents search fares across 800+ airlines to build reliable itineraries — including multi-city stopovers, family and group bookings, and hard-to-find routes.',
        highlights: [
          'Access to fares across 800+ international and regional airlines',
          'Multi-city itineraries and custom connection planning',
          'Family and group booking coordination',
          'Direct support from a Canada-based agent for changes or rebooking',
        ],
        interactionType: 'International Query',
        ctaLabel: 'Request Flight Quote',
      },
      {
        id: 'visa-assistance',
        slug: 'visa-assistance',
        navLabel: 'Visa Assistance',
        icon: 'FileCheck2',
        title: 'Visa Assistance',
        tagline: 'Checklists · Scheduling · Application Review',
        description:
          'End-to-end visa support — documentation checklist, appointment scheduling and application review for major destinations.',
        details:
          'Navigating visa paperwork can be stressful. We guide you step by step with tailored document checklists, appointment scheduling assistance, and pre-submission application reviews so nothing gets missed.',
        highlights: [
          'Clear, destination-specific documentation checklist',
          'Embassy and visa center appointment scheduling support',
          'Careful application and supporting document review',
          'Guidance aligned with your confirmed flight and travel dates',
        ],
        interactionType: 'Visa Query',
        ctaLabel: 'Get Visa Assistance',
      },
      {
        id: 'hotels',
        slug: 'hotels',
        navLabel: 'Hotels',
        icon: 'Building2',
        title: 'Hotels & Accommodation',
        tagline: 'Downtown Hubs · Boutique Resorts · Curated Stays',
        description:
          'Curated stays that match your budget and style — from downtown hubs to boutique resorts, everywhere you fly.',
        details:
          'From convenient airport and downtown stays to family-friendly accommodations and boutique resorts, we arrange lodging tailored to your budget, arrival schedule, and travel plans.',
        highlights: [
          'Curated stays matched to your budget and preferred neighborhoods',
          'Downtown business hubs, family suites, and boutique resorts',
          'Coordinated check-in timing with your flight arrivals',
          'Single-point booking alongside your airfare and transfers',
        ],
        interactionType: 'Hotel Query',
        ctaLabel: 'Inquire About Hotels',
      },
      {
        id: 'travel-services',
        slug: 'travel-services',
        navLabel: 'Travel Services',
        icon: 'Compass',
        title: 'Personalized Travel Assistance',
        tagline: 'Itineraries · Transfers · Insurance · 24/7 Support',
        description:
          'Complete trip planning — itineraries, transfers, insurance and 24/7 support so you can travel with confidence.',
        details:
          'Enjoy one dedicated Canada-based agent handling your complete journey from planning to return — coordinating custom itineraries, airport transfers, travel insurance options, and round-the-clock support.',
        highlights: [
          'Complete custom trip itineraries from departure to return',
          'Airport transfers and ground coordination',
          'Travel insurance guidance for peace of mind',
          '24/7 support with a real agent who answers the phone',
        ],
        interactionType: 'International Query',
        ctaLabel: 'Plan My Complete Trip',
      },
    ],
  },

  destinations: {
    id: 'destinations',
    label: 'Popular Destinations',
    title: 'Where Will You Go Next?',
    tag: 'Destination',
    items: [
      {
        id: 'india',
        name: 'India',
        cities: 'Delhi · Mumbai · Amritsar',
        prefillValue: 'India (Delhi / Mumbai / Amritsar)',
        image:
          'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80',
        alt: 'Taj Mahal at sunrise in India',
      },
      {
        id: 'canada',
        name: 'Canada',
        cities: 'Toronto · Vancouver · Edmonton',
        prefillValue: 'Canada (Toronto / Vancouver / Edmonton)',
        image:
          'https://images.unsplash.com/photo-1593444470909-72b01f1ea83e?auto=format&fit=crop&w=900&q=80',
        alt: 'Canadian Rockies and turquoise lake in Canada',
      },
      {
        id: 'united-states',
        name: 'United States',
        cities: 'New York · Los Angeles · San Francisco',
        prefillValue: 'United States (New York / Los Angeles / San Francisco)',
        image:
          'https://images.unsplash.com/photo-1496588152823-86ff7695e68f?auto=format&fit=crop&w=900&q=80',
        alt: 'New York City skyline in the United States',
      },
      {
        id: 'middle-east',
        name: 'Middle East',
        cities: 'Dubai · Doha · Abu Dhabi',
        prefillValue: 'Middle East (Dubai / Doha / Abu Dhabi)',
        image:
          'https://images.unsplash.com/photo-1459787915554-b34915863013?auto=format&fit=crop&w=900&q=80',
        alt: 'Dubai skyline and modern architecture in the Middle East',
      },
      {
        id: 'europe',
        name: 'Europe',
        cities: 'London · Paris · Rome',
        prefillValue: 'Europe (London / Paris / Rome)',
        image:
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
        alt: 'Paris cityscape with the Eiffel Tower in Europe',
      },
    ],
  },

  trust: {
    id: 'trust',
    label: 'About Us',
    title: 'A Real Canada-Based Agent Who Answers the Phone',
    description:
      'RJ International Travels is an IATA Accredited, Canada-based travel agency built around personalized service. From accessing fares across 800+ airlines to end-to-end visa assistance, hotels, and complete trip planning, you work directly with a dedicated agent — backed by 24/7 support.',
    pillars: [
      {
        title: 'IATA Accredited',
        description:
          'Recognized international accreditation for reliable flight ticketing and travel bookings.',
      },
      {
        title: '800+ Airlines',
        description:
          'Access to routes, multi-city itineraries, group bookings, and hard-to-find connections.',
      },
      {
        title: 'Canada Based',
        description:
          'Handled by a real Canada-based agent who answers the phone and knows your itinerary.',
      },
      {
        title: 'Personalized Service & 24/7 Support',
        description:
          'One dedicated agent from first quote through return home, with 24/7 support when it matters.',
      },
    ],
  },

  contact: {
    id: 'contact',
    label: 'Get in Touch',
    title: "Let's Plan Your Next Journey",
    subtitle:
      'Reach our team in Canada or India by phone, WhatsApp, or email — or send your trip details using the quote form.',
  },

  footer: {
    description:
      'Your personal Canada-based travel agency for international flights, visa assistance, hotels and complete trip planning.',
    quickLinksTitle: 'Quick Links',
    quickLinks: [
      { label: 'Home', href: '#top' },
      { label: 'Services', href: '#services' },
      { label: 'Destinations', href: '#destinations' },
      { label: 'Contact', href: '#contact' },
      { label: 'Get a Quote', href: '#quote' },
    ],
    agentPortalLink: {
      label: 'Agent Portal',
      to: '/enquiry',
    },
    helpTitle: "We're Here to Help",
  },

  createLead: {
    title: 'Send Us an Enquiry',
    interactionTypes: [
      'International Query',
      'Domestic Query',
      'Visa Query',
      'Hotel Query',
      'Group Booking',
      'Existing Booking Change',
      'Cancellation / Refund',
      'Other',
    ],
    initialStatuses: [
      'Pending Quote',
      'Quoted',
      'Follow-up',
      'Booked',
      'Closed Won',
      'Closed Lost',
    ],
    priorities: [
      { value: 'Low !', label: 'Low !', colorClass: 'text-emerald-600' },
      { value: 'Medium !!', label: 'Medium !!', colorClass: 'text-amber-600' },
      { value: 'High !!!', label: 'High !!!', colorClass: 'text-orange-600' },
      { value: 'Urgent !!!!', label: 'Urgent !!!!', colorClass: 'text-red-600' },
    ],
    followUpIntervals: [
      '+1 hour',
      '+2 hours',
      '+4 hours',
      'Tomorrow',
      '+2 days',
      '+1 week',
      'Custom',
    ],
    placeLeadOptions: ['Assign to Self', 'Add to Queue'],
    contactTypeGroups: [
      {
        groupLabel: 'Call',
        options: ['IB', 'OB', 'WA'],
      },
      {
        groupLabel: 'Chat',
        options: ['Chat', 'Internal'],
      },
    ],
  },
};
