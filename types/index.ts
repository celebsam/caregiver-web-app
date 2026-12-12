export type JobCategory =
  | "House Manager"
  | "Housekeeper / Cleaner"
  | "Nanny / Childcare Assistant"
  | "Cook / Chef"
  | "Laundry Assistant"
  | "Driver"
  | "Elderly Care Assistant"
  | "General Domestic Staff";

export type WorkingArrangement =
  | "Live-in"
  | "Live-out"
  | "Full-time"
  | "Part-time"
  | "Daily"
  | "Weekend";

export type IdType =
  | "NIN Slip / Card"
  | "International Passport"
  | "Driver's Licence"
  | "Voter's Card (PVC)";

export type VerificationStatus =
  | "Pending Verification"
  | "Verified"
  | "Verification Failed";

export type ProfileStatus =
  | "Pending Review"
  | "Approved"
  | "Rejected"
  | "Deactivated"
  | "Corrections Requested";

export interface Candidate {
  id: string;
  // Public fields
  firstName: string;
  displayName: string;
  profilePhoto?: string;
  jobCategory: JobCategory;
  currentState: string;
  currentCity: string;
  preferredState: string;
  preferredCity: string;
  experienceYears: number;
  previousExperience: string;
  skills: string[];
  shortIntro: string;
  preferredArrangement: WorkingArrangement[];
  expectedSalaryMin: number;
  expectedSalaryMax: number;
  availability: string;
  verificationStatus: VerificationStatus;
  profileStatus: ProfileStatus;
  createdAt: string;

  // Private fields (Admin only - never exposed on public cards/profiles)
  fullLegalName: string;
  phone: string;
  email?: string;
  dateOfBirth?: string;
  gender?: string;
  idType: IdType;
  idNumberMasked: string;
  idDocumentUrl?: string;
  references?: string;
  adminNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  correctionNote?: string;
}

export type JobPostStatus = "Pending Approval" | "Approved" | "Removed";

export interface EmployerJobPost {
  id: string;
  employerName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  workerCategory: JobCategory;
  numberOfWorkers: number;
  jobDescription: string;
  preferredArrangement: WorkingArrangement[];
  daysAndHours: string;
  salaryOfferedMin: number;
  salaryOfferedMax: number;
  preferredExperience: string;
  preferredSkills: string[];
  accommodationAvailable: boolean;
  expectedResumptionDate: string;
  status: JobPostStatus;
  createdAt: string;
}

export type EnquiryType = "Candidate Enquiry" | "General Contact";
export type EnquiryStatus = "New" | "In Progress" | "Resolved";

export interface Enquiry {
  id: string;
  type: EnquiryType;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  candidateId?: string;
  candidateName?: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  adminNote?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  adminName: string;
  adminRole: "Super Admin" | "Authorised Verifier" | "Standard Admin";
  action: string;
  targetType: "Candidate" | "Employer" | "Enquiry" | "ID Document";
  targetId: string;
  details: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Authorised Verifier" | "Standard Admin";
  canViewIdDocuments: boolean;
}

export interface CandidateFilters {
  search: string;
  state: string;
  jobCategory: string;
  arrangement: string;
  minSalary: number;
  maxSalary: number;
  minExperience: number;
  availability: string;
}
