import { Property, Testimonial, TeamMember } from "@/types";

const img = (seed: string, w = 1600) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&q=80`;

export const properties: Property[] = [
  {
    id: "haven-ridge",
    title: "Haven Ridge Residence",
    location: "Bel Air, Los Angeles",
    neighborhood: "Bel Air",
    price: 12500000,
    beds: 6,
    baths: 8,
    sqft: 9800,
    type: "Estate",
    status: "For Sale",
    featured: true,
    images: [
      img("photo-1600596542815-ffad4c1539a9"),
      img("photo-1600585154340-be6161a56a0c"),
      img("photo-1600607687939-ce8a6c25118c"),
    ],
    description:
      "A masterwork of glass and stone perched above the city, Haven Ridge frames uninterrupted skyline views from every principal room. Cantilevered terraces, a sculptural infinity pool, and a private screening room define a residence built for entertaining at scale.",
    features: ["Infinity Pool", "Home Theater", "Wine Cellar", "5-Car Garage", "Smart Home System"],
  },
  {
    id: "the-monolith",
    title: "The Monolith Penthouse",
    location: "Tribeca, New York",
    neighborhood: "Tribeca",
    price: 8950000,
    beds: 4,
    baths: 5,
    sqft: 5200,
    type: "Penthouse",
    status: "For Sale",
    featured: true,
    images: [
      img("photo-1600607687920-4e2a09cf159d"),
      img("photo-1600210492486-724fe5c67fb0"),
      img("photo-1600566753086-00f18fb6b3ea"),
    ],
    description:
      "Floor-to-ceiling glass wraps this triplex penthouse in light, with a private rooftop garden and Hudson River views. Original cast-iron columns meet a fully reimagined interior by an award-winning architecture studio.",
    features: ["Private Rooftop", "River Views", "Chef's Kitchen", "Library", "Concierge Building"],
  },
  {
    id: "azure-villa",
    title: "Azure Coastal Villa",
    location: "Malibu, California",
    neighborhood: "Malibu",
    price: 21000000,
    beds: 7,
    baths: 9,
    sqft: 11200,
    type: "Villa",
    status: "For Sale",
    featured: true,
    images: [
      img("photo-1600585154526-990dced4db0d"),
      img("photo-1600596542815-ffad4c1539a9"),
      img("photo-1582268611958-ebfd161ef9cf"),
    ],
    description:
      "Set directly on the sand, Azure Villa is a study in indoor-outdoor living — pocketing glass walls, a sunken lounge, and a private beach path. Every surface was sourced for its relationship to natural light.",
    features: ["Beachfront", "Infinity Pool", "Guest House", "Spa", "Private Dock"],
  },
  {
    id: "linden-house",
    title: "Linden House",
    location: "Lincoln Park, Chicago",
    neighborhood: "Lincoln Park",
    price: 3450000,
    beds: 5,
    baths: 4,
    sqft: 4600,
    type: "House",
    status: "For Sale",
    featured: false,
    images: [
      img("photo-1600573472550-8090b5e0745e"),
      img("photo-1600566753190-17f0baa2a6c3"),
      img("photo-1600047509807-ba8f99d2cdde"),
    ],
    description:
      "A restored Greystone with a fully modern interior, Linden House balances historic façade detail with an open-plan living core and a landscaped garden rare for the neighborhood.",
    features: ["Garden", "Restored Façade", "Heated Floors", "Home Office", "2-Car Garage"],
  },
  {
    id: "summit-loft",
    title: "Summit Loft",
    location: "SoMa, San Francisco",
    neighborhood: "SoMa",
    price: 2150000,
    beds: 2,
    baths: 2,
    sqft: 1850,
    type: "Apartment",
    status: "For Rent",
    featured: false,
    images: [
      img("photo-1600210491892-03d54c0aaf87"),
      img("photo-1598928506311-c55ded91a20c"),
      img("photo-1600121848594-d8644e57abab"),
    ],
    description:
      "An industrial-loft conversion with 14-foot ceilings and exposed steel trusses, Summit Loft sits above the city's design district with private elevator access.",
    features: ["Private Elevator", "Exposed Steel", "Rooftop Access", "Concierge", "Gym"],
  },
  {
    id: "the-arches",
    title: "The Arches Estate",
    location: "Highland Park, Dallas",
    neighborhood: "Highland Park",
    price: 6200000,
    beds: 6,
    baths: 7,
    sqft: 8400,
    type: "Estate",
    status: "Sold",
    featured: false,
    images: [
      img("photo-1600585152220-90363fe7e115"),
      img("photo-1600566752355-35792bedcfea"),
      img("photo-1600607688969-a5bfcd646154"),
    ],
    description:
      "Spanish-Revival arches frame a courtyard estate built around a central reflecting pool, with guest quarters, a tennis court, and mature oak landscaping.",
    features: ["Tennis Court", "Courtyard Pool", "Guest Quarters", "Wine Room", "Orchard"],
  },
];

export const neighborhoods = [
  { name: "Bel Air", image: img("photo-1600585154340-be6161a56a0c"), count: 14 },
  { name: "Tribeca", image: img("photo-1600210492486-724fe5c67fb0"), count: 9 },
  { name: "Malibu", image: img("photo-1582268611958-ebfd161ef9cf"), count: 11 },
  { name: "Lincoln Park", image: img("photo-1600047509807-ba8f99d2cdde"), count: 7 },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Elena Marchetti",
    role: "Buyer, Bel Air",
    quote:
      "They didn't just find us a house — they found us a way of living we hadn't imagined yet. The entire process felt curated, not transactional.",
    image: img("photo-1494790108377-be9c29b29330"),
  },
  {
    id: "t2",
    name: "James Okafor",
    role: "Seller, Tribeca",
    quote:
      "Our penthouse sold above ask within nine days. The marketing was cinematic — genuinely the best presentation I've seen for a property.",
    image: img("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    id: "t3",
    name: "Priya Nandakumar",
    role: "Buyer, Malibu",
    quote:
      "Patient, sharp, and completely unflappable during negotiation. We felt represented at every step of a very competitive bid.",
    image: img("photo-1438761681033-6461ffad8d80"),
  },
];

export const team: TeamMember[] = [
  { id: "m1", name: "Adrian Cole", role: "Founder & Principal Broker", image: img("photo-1500648767791-00dcc994a43e") },
  { id: "m2", name: "Sophie Laurent", role: "Director of Luxury Sales", image: img("photo-1573496359142-b8d87734a5a2") },
  { id: "m3", name: "Marcus Webb", role: "Head of Architecture Relations", image: img("photo-1519085360753-af0119f7cbe7") },
  { id: "m4", name: "Naomi Reyes", role: "Client Experience Lead", image: img("photo-1580489944761-15a19d654956") },
];

export const stats = [
  { label: "Years of Experience", value: 22 },
  { label: "Properties Sold", value: 640 },
  { label: "Total Sales Volume ($M)", value: 1850 },
  { label: "Client Satisfaction (%)", value: 98 },
];
