// Single source of truth for business details and page copy.
// Copy is carried over from the original capitalblackcar.llc site.

export const site = {
  name: "Capital Black Car Services LLC",
  shortName: "Capital Black Car",
  tagline: "Drive by Excellence, Defined by Luxury.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://capitalblackcar.llc").replace(/\/$/, ""),
  description:
    "Luxury chauffeur & black car service in Washington DC, Virginia & Maryland. Airport, corporate, weddings & more with 24/7 availability. Book now.",
  phones: {
    office: { display: "(703) 828-8428", href: "tel:+17038288428", e164: "+17038288428" },
    mobile: { display: "(571) 599-9040", href: "tel:+15715999040", e164: "+15715999040" },
    sms: "sms:+15715999040",
  },
  areaServed: ["Washington, DC", "Virginia", "Maryland"],
  geo: { latitude: 38.90253, longitude: -77.039386 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=38.90253,-77.039386",
  flightLookupUrl: "https://www.google.com/travel/flights",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/corporate-account-application", label: "Corporate" },
  { href: "/contact", label: "Contact" },
] as const;

export const highlights = [
  { title: "Professional Chauffeurs", text: "Trained, vetted, and uniformed." },
  { title: "Premium Fleet", text: "Sedans, SUVs, and executive vans." },
  { title: "Punctual Service", text: "Real-time flight tracking for arrivals." },
  { title: "24/7 Availability", text: "Day or night, holidays or weekdays." },
] as const;

export const services = [
  {
    slug: "airport-transportation",
    title: "Airport Transportation",
    text: "Seamless arrivals and departures with real-time flight tracking, meet & greet service, and on-time pickups from all major DMV airports.",
  },
  {
    slug: "corporate-transportation",
    title: "Corporate Transportation",
    text: "Reliable, professional transportation for executives and business travelers. Punctual, discreet, and always impeccably presented.",
  },
  {
    slug: "executive-chauffeur-service",
    title: "Executive Chauffeur Service",
    text: "Dedicated chauffeur service for executives who demand the highest level of comfort, privacy, and professionalism.",
  },
  {
    slug: "weddings-sporting-events-concerts",
    title: "Weddings, Sporting Events & Concerts",
    text: "Arrive in style on your most important day, or skip the parking hassle for games, concerts, and major events. Elegant vehicles and flawless coordination.",
  },
  {
    slug: "hourly-as-directed",
    title: "Hourly / As Directed",
    text: "Complete flexibility for your schedule. Your chauffeur remains at your disposal for as long as you need, wherever you need to go.",
  },
  {
    slug: "every-occasion",
    title: "Every Occasion, One Standard",
    text: "Also available: private aviation and FBO transfers, cruise port transfers, and city to city travel.",
  },
] as const;

export const difference = [
  {
    title: "Professional Chauffeurs",
    text: "Our drivers are trained, vetted, and uniformed professionals dedicated to a premium experience.",
  },
  {
    title: "Luxury Fleet",
    text: "A curated selection of premium sedans, SUVs, and executive vans, all meticulously maintained.",
  },
  {
    title: "Licensed & Fully Insured",
    text: "All vehicles and chauffeurs carry full commercial insurance and proper licensing for your peace of mind.",
  },
  {
    title: "Flight Tracking",
    text: "We monitor your flight in real time and adjust pickup times automatically for arrivals and delays.",
  },
  {
    title: "Meet & Greet Service",
    text: "Your chauffeur will be waiting at arrivals with a name sign, ready to assist with luggage.",
  },
] as const;

export const testimonials = [
  {
    title: "Exceptional!",
    quote:
      "Absolutely exceptional limo service! The vehicles are top-notch and the staff makes you feel like VIP from start to finish.",
  },
  {
    title: "Highly recommend!",
    quote: "Reliable and safe transportation in the DMV area. I always feel secure and pampered with this service.",
  },
  {
    title: "Five stars!",
    quote:
      "Their luxury fleet is impressive and the drivers are professional and courteous. Highly recommend for special occasions or business travel.",
  },
] as const;

export const servicePillars = [
  { title: "Reliable", text: "Timely arrivals and departures" },
  { title: "Safe", text: "Safe and secure transportation" },
  { title: "Luxurious", text: "VIP treatment on every ride" },
  { title: "Professional", text: "Professional chauffeurs" },
] as const;

// From the "Type of Car" options on the original booking form.
export const fleet = [
  "Mercedes Benz S-Class",
  "Cadillac Escalade",
  "Chevy Suburban",
  "Black Stretch Limousine",
  "White Stretch Limousine",
  "Luxury Mercedes Sprinter Executive",
  "Luxury Mercedes Sprinter Limousine",
  "Sprinter Party Bus",
  "Luxury Executive Grech Bus 30-55 passengers",
] as const;

export const corporateBenefits = [
  {
    title: "Priority Booking",
    text: "Access priority scheduling for airport transfers, executive travel, and roadshows, even during peak demand across the DC/DMV area.",
  },
  {
    title: "Consolidated Monthly Invoicing",
    text: "Simplify reconciliation with a single, itemized invoice summarizing all trips, riders, and cost centers every month.",
  },
  {
    title: "Dedicated Account Manager",
    text: "Work directly with a knowledgeable point of contact who understands your routes, traveler profiles, and organizational policies.",
  },
  {
    title: "Volume Discounts",
    text: "Unlock preferred pricing and custom rate structures as your monthly trip volume grows.",
  },
  {
    title: "Detailed Trip Reporting",
    text: "Gain visibility into travel activity with detailed reports by department, traveler, route, and time period.",
  },
  {
    title: "24/7 Support",
    text: "Reach our operations team around the clock for last-minute changes, VIP requests, and time-sensitive itineraries.",
  },
] as const;
