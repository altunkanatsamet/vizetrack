export type Language = "tr" | "en";

export interface Country {
  code: string;
  name: string;
  nameEn: string;
  flag: string;
  schengen?: boolean;
}

export type TravelPurpose = "tourist" | "business" | "student" | "family";

export type EmploymentStatus =
  | "employed"
  | "self-employed"
  | "student"
  | "retired"
  | "unemployed";

export interface ApplicationProfile {
  passportCountryCode: string;
  destinationCountryCode: string;
  purpose: TravelPurpose;
  employmentStatus: EmploymentStatus;
}

export type DocumentCategory = "personal" | "financial" | "travel" | "employment";

export type DocumentStatus = "missing" | "complete" | "expiring";

export interface UploadedFile {
  uri: string;
  name: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

export interface DocumentItem {
  id: string;
  category: DocumentCategory;
  title: string;
  description: string;
  requirements: string[];
  status: DocumentStatus;
  file?: UploadedFile;
  note?: string;
  documentDate?: string;
  aiAnalysis?: DocumentAiAnalysis;
}

export interface DocumentAiAnalysis {
  summary: string;
  looksValid: boolean;
  concerns: string[];
  analyzedAt: string;
}

export type ApplicationStatus =
  | "not_started"
  | "documents_in_progress"
  | "documents_ready"
  | "appointment_booked"
  | "biometrics"
  | "decision";

export interface Appointment {
  id: string;
  date: string;
  time: string;
  location: string;
  consulate: string;
  notifyNewSlots: boolean;
  reminderNotificationId?: string | null;
}

export type TimelineStepKey =
  | "application_started"
  | "documents_ready"
  | "appointment_booked"
  | "biometrics"
  | "decision";

export interface TimelineStep {
  key: TimelineStepKey;
  title: string;
  description: string;
  status: "completed" | "active" | "upcoming";
  date?: string;
  manualDate?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  isError?: boolean;
}

export interface CommunityEntry {
  id: string;
  countryCode: string;
  consulate: string;
  purpose: TravelPurpose;
  processingDays: number;
  result: "approved" | "rejected";
  submittedDate: string;
  notes?: string;
  isUserSubmitted?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  accountType: "individual" | "corporate";
}

export interface NotificationPreferences {
  appointmentReminders: boolean;
  documentExpiry: boolean;
  newSlotAlerts: boolean;
}

export interface RejectionRiskAssessment {
  riskLevel: "low" | "medium" | "high";
  summary: string;
  weakPoints: string[];
  improvements: string[];
  assessedAt: string;
}

export interface CoverLetterDraft {
  content: string;
  generatedAt: string;
}

export type AiErrorKind = "network" | "missing_key" | "rate_limit" | "unknown";

export interface AiServiceError {
  kind: AiErrorKind;
  message: string;
}
