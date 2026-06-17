
export type UserRole = 'organizer' | 'exhibitor' | 'visitor';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  phone?: string;
  company?: string;
  position?: string;
  bio?: string;
  createdAt: string;
}

export type ExhibitionStatus = 'draft' | 'upcoming' | 'ongoing' | 'ended';

export interface Exhibition {
  id: string;
  title: string;
  theme: string;
  description: string;
  coverImage: string;
  startTime: string;
  endTime: string;
  organizerId: string;
  threshold: string;
  status: ExhibitionStatus;
  visitorCount: number;
  boothClickCount: number;
  cardExchangeCount: number;
  category: string;
  location: string;
  createdAt: string;
}

export type BoothStatus = 'pending' | 'approved' | 'rejected';

export interface Booth {
  id: string;
  exhibitionId: string;
  exhibitorId: string;
  boothNumber: string;
  companyName: string;
  logo?: string;
  banner?: string;
  description: string;
  videoUrl?: string;
  contactEmail: string;
  contactPhone: string;
  website?: string;
  industry: string;
  visitCount: number;
  productViewCount: number;
  status: BoothStatus;
  createdAt: string;
}

export interface SampleFormField {
  name: string;
  type: 'text' | 'textarea' | 'select' | 'number';
  label: string;
  required: boolean;
  options?: string[];
}

export interface Product {
  id: string;
  boothId: string;
  name: string;
  description: string;
  images: string[];
  price?: string;
  category: string;
  hasSample: boolean;
  sampleFormFields?: SampleFormField[];
  viewCount: number;
  createdAt: string;
}

export type CardExchangeStatus = 'pending' | 'accepted' | 'rejected';

export interface CardExchange {
  id: string;
  fromUserId: string;
  toUserId: string;
  boothId?: string;
  status: CardExchangeStatus;
  message?: string;
  createdAt: string;
  respondedAt?: string;
}

export type SampleRequestStatus = 'pending' | 'processing' | 'shipped' | 'completed' | 'rejected';

export interface SampleRequest {
  id: string;
  productId: string;
  boothId: string;
  visitorId: string;
  formData: Record<string, string>;
  status: SampleRequestStatus;
  remark?: string;
  createdAt: string;
}

export type LiveSessionStatus = 'scheduled' | 'ongoing' | 'ended';

export interface LiveSession {
  id: string;
  exhibitionId: string;
  title: string;
  speaker: string;
  description: string;
  startTime: string;
  endTime: string;
  liveUrl?: string;
  coverImage?: string;
  appointmentCount: number;
  status: LiveSessionStatus;
  createdAt: string;
}

export interface LiveAppointment {
  id: string;
  sessionId: string;
  userId: string;
  reminded: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  boothId: string;
  visitorId: string;
  exhibitionId: string;
  rating: number;
  content: string;
  response?: string;
  createdAt: string;
}

export interface DailyVisitData {
  date: string;
  visits: number;
}

export interface BoothRankingData {
  name: string;
  visits: number;
}
