
export interface WeddingEvent {
  id: string;
  name: string;
  subTitle?: string;
  date: string;
  time: string;
  startDate: string;
  endDate: string;
  venue: string;
  address: string;
  dressCode: string;
  motif: 'haldi' | 'mehendi' | 'sangeet' | 'wedding' | 'reception' | 'pooja' | 'tilak';
  description: string;
  coordinates?: { lat: number; lng: number };
  themeColor: string;
  image: string;
  images?: string[];
  googleMapsUrl?: string;
}
