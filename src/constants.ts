export const BUSINESS_DETAILS = {
  name: "Conterbury Roofing Ltd",
  address: "3810 16 St SE, Calgary, AB T2G 3R7, Canada",
  phone: "+1 403-234-8582",
  phoneRaw: "+14032348582",
  whatsapp: "+14032348582", // Assuming same as phone
  email: "info@conterburyroofing.com",
  openingHours: "Mon - Sat: 8:00 AM - 6:00 PM, Emergency: 24/7",
  location: {
    lat: 51.0211,
    lng: -114.0258
  }
};

export const SERVICES = [
  {
    id: "repair",
    title: "Roof Repair",
    description: "Fixing leaks, missing shingles, and storm damage quickly to prevent further structural issues.",
    icon: "Hammer",
    image: "https://images.unsplash.com/photo-1632759162353-09983ed6457a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "installation",
    title: "New Installation",
    description: "Premium roofing installations using the highest quality materials for long-lasting protection.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "emergency",
    title: "Emergency Service",
    description: "24/7 emergency response for critical leaks and storm damage. We arrive fast when you need us most.",
    icon: "ShieldAlert",
    image: "https://images.unsplash.com/photo-1628744448839-47702d049626?q=80&w=1200&auto=format&fit=crop"
  }
];

export const TESTIMONIALS = [
  {
    name: "Jason P.",
    review: "Jason & his crew did an excellent job on my very old flat roof. I wouldn't hesitate to hire them again.",
    stars: 5,
    source: "HomeStars"
  },
  {
    name: "Sarah M.",
    review: "Excellent work done on a 125-year-old roof… very satisfied with the results.",
    stars: 5,
    source: "Google"
  },
  {
    name: "Robert D.",
    review: "Jason was responsive and explained everything clearly. Work completed exactly as promised.",
    stars: 5,
    source: "Canadian Roofing Company"
  }
];
