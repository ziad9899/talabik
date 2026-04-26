export type FieldType =
  | 'text'
  | 'phone'
  | 'number'
  | 'textarea'
  | 'select'
  | 'date'
  | 'image';

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  enabled: boolean;
  options?: string[];
  builtin?: boolean;
}

export type CategoryId =
  | 'design'
  | 'photography'
  | 'maintenance'
  | 'contracting'
  | 'marketing'
  | 'rental'
  | 'general';

export interface BusinessProfile {
  name: string;
  phone: string;
  category: CategoryId;
}

export type SubmissionStatus = 'new' | 'in_review' | 'contacted' | 'completed';

export interface Submission {
  id: string;
  createdAt: number;
  status: SubmissionStatus;
  values: Record<string, string>;
  serviceLabel?: string;
  customerName?: string;
}

export interface AppState {
  onboarded: boolean;
  profile: BusinessProfile | null;
  fields: FormField[];
  submissions: Submission[];
}
