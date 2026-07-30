export type PropertyCategory = 'all' | 'house' | 'apartment' | 'villa' | 'penthouse';
export type ListingType = 'all' | 'buy' | 'rent';

export interface Property {
  id: string;
  title: string;
  price: string;
  pricePeriod?: string;
  location: string;
  address?: string;
  beds: number;
  baths: number;
  sqm: number;
  imageUrl: string;
  badge?: 'EXCLUSIVE' | 'NEW ARRIVAL' | 'FOR SALE' | 'FOR RENT';
  category: 'house' | 'apartment' | 'villa' | 'penthouse';
  listingType: 'buy' | 'rent';
  isFeatured?: boolean;
}
