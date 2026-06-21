export interface Property {
  id: string;
  title: string;
  location: string;
  neighborhood: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: "House" | "Villa" | "Apartment" | "Penthouse" | "Estate";
  status: "For Sale" | "For Rent" | "Sold";
  featured: boolean;
  images: string[];
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}
