
export enum ServiceType {
  REFRIGERATION = 'REFRIGERATION',
  ELECTRICAL = 'ELECTRICAL',
  MAINTENANCE = 'MAINTENANCE'
}

export interface ServiceRequest {
  id: string;
  type: ServiceType;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  date: string;
  description: string;
}

export interface UserProfile {
  name: string;
  email: string;
  history: ServiceRequest[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
