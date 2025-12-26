export type JobStatus =
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected"

export interface Job {
  id: string
  company: string
  role: string
  status: JobStatus
  appliedDate: string
}
