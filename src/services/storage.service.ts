import type { Job } from "../types"

const KEY = "jobs"

export const storage = {
  getJobs(): Job[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]")
  },

  saveJobs(jobs: Job[]) {
    localStorage.setItem(KEY, JSON.stringify(jobs))
  }
}
