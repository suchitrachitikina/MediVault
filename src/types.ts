export type RecordCategory = 'Lab Report' | 'Scan' | 'Prescription' | 'Consultation' | 'Vaccination';

export interface ClinicalParameter {
  name: string;
  value: string | number;
  unit: string;
  referenceRange?: string;
  status: 'normal' | 'high' | 'low' | 'critical';
}

export interface MedicalRecord {
  id: string;
  title: string;
  category: RecordCategory;
  date: string;
  provider: string;
  doctor?: string;
  summary: string;
  statusBadge: 'All normal' | 'Action Required' | 'Stable' | 'High Values' | 'Pending';
  tags: string[];
  imageUrl?: string;
  dosageInfo?: {
    dosage: string;
    refillsRemaining: number;
    instructions: string;
  };
  metrics?: ClinicalParameter[];
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  fullContent?: string;
}

export interface TimelineEvent {
  id: string;
  monthGroup: string;
  dateStr: string;
  timeStr?: string;
  title: string;
  category: 'doctor' | 'hospital' | 'lab' | 'prescription' | 'vaccine';
  doctorOrProvider: string;
  badge?: {
    text: string;
    type: 'error' | 'warning' | 'success' | 'neutral' | 'tertiary';
  };
  metrics?: ClinicalParameter[];
  description?: string;
  recordId?: string;
  expandable?: boolean;
  expanded?: boolean;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  status: 'Active' | 'Short-term' | 'Past';
  prescribedBy: string;
  startDate: string;
  endDate?: string;
  aiExplanation: string;
  takenToday: boolean;
  adherenceLogs?: boolean[]; // last 7 days
}

export interface SharedPermission {
  id: string;
  recipient: string;
  recipientRole: string;
  isVerified?: boolean;
  sharedItems: string[];
  permission: 'View Only' | 'Download';
  expiresInText: string;
  isExpired: boolean;
  secureToken: string;
  createdDate: string;
}

export interface VisitPrepData {
  consultationWith: string;
  specialty: string;
  selectedRecordIds: string[];
  selectedMedicationIds: string[];
  patientQuestions: string;
  executiveSummary: string;
  keyMetrics: {
    label: string;
    value: string;
    unit?: string;
    status: 'normal' | 'high' | 'low' | 'controlled';
  }[];
  patientQuestionsList: string[];
  isGenerating?: boolean;
}

export interface EmergencyInfo {
  name: string;
  dob: string;
  bloodType: string;
  allergies: { allergen: string; severity: 'Severe' | 'Moderate' | 'Mild'; reaction: string }[];
  emergencyContacts: { name: string; relation: string; phone: string }[];
  chronicConditions: string[];
  primaryDoctor: { name: string; phone: string; clinic: string };
  organDonor: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  type: 'alert' | 'info' | 'prescription' | 'share';
  read: boolean;
}
