export interface Comment {
  id: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'lead';
  notes: string;
  lastContact: string;
  comments: Comment[];
}

export type CustomerFormData = Omit<Customer, 'id' | 'comments'>;