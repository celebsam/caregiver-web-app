import type { IdType, JobCategory, WorkingArrangement } from "@/types";

export const JOB_CATEGORIES: JobCategory[] = [
  "House Manager",
  "Housekeeper / Cleaner",
  "Nanny / Childcare Assistant",
  "Cook / Chef",
  "Laundry Assistant",
  "Driver",
  "Elderly Care Assistant",
  "General Domestic Staff",
];

export const WORKING_ARRANGEMENTS: WorkingArrangement[] = [
  "Live-in",
  "Live-out",
  "Full-time",
  "Part-time",
  "Daily",
  "Weekend",
];

export const ID_TYPES: IdType[] = [
  "NIN Slip / Card",
  "International Passport",
  "Driver's Licence",
  "Voter's Card (PVC)",
];

export const NIGERIAN_STATES = [
  "Lagos",
  "Abuja (FCT)",
  "Rivers",
  "Oyo",
  "Ogun",
  "Kano",
  "Enugu",
  "Delta",
  "Edo",
  "Kaduna",
  "Anambra",
  "Akwa Ibom",
  "Cross River",
  "Imo",
  "Kwara",
  "Osun",
  "Ondo",
  "Plateau",
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
