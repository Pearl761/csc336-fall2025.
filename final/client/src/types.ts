export interface Destination {
  id: number;
  name: string;
  country: string;
  type: DestinationType;
  imageUrl: string;
  reason: string;
  season?: string;
}

export enum DestinationType {
  City = 'City',
  Beach = 'Beach',
  Nature = 'Nature',
  Museum = 'Museum',
  Adventure = 'Adventure',
  Relaxation = 'Relaxation'
}

export const COUNTRIES = [
  "France", "Japan", "Italy", "USA", "Australia", 
  "Brazil", "Canada", "China", "Germany", "Greece", 
  "Iceland", "India", "Mexico", "New Zealand", "Spain", 
  "Thailand", "United Kingdom"
];