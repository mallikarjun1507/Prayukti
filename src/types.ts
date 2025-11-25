export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'code' | 'smartphone' | 'cloud' | 'brain';
}

export interface ClientReview {
  id: string;
  name: string;
  company: string;
  quote: string;
  avatarUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  details: string;
}

export enum ProposalStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
