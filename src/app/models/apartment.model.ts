export interface Apartment {
  id: string;
  title: string;
  description: string;
  location: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  isFurnished: boolean;
  isVegetarianPreferred: boolean;
  amenities: string[];
  photos: string[];
  landlordId: string;
  landlordName: string;
  landlordEmail: string;
  landlordPhone: string;
  availableFrom: Date;
  createdAt: Date;
  updatedAt: Date;
  isFeatured: boolean;
}

export interface ApartmentFormData {
  title: string;
  description: string;
  location: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  isFurnished: boolean;
  isVegetarianPreferred: boolean;
  amenities: string[];
  photos: string[];
  landlordEmail: string;
  landlordPhone: string;
  availableFrom: Date;
  isFeatured?: boolean;
}

export interface SearchFilters {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  amenities?: string[];
  isFurnished?: boolean;
  isVegetarianPreferred?: boolean;
}

export type SortOption = 'price-asc' | 'price-desc' | 'date-newest' | 'date-oldest';
