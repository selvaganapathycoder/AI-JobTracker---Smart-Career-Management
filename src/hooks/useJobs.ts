import { useEffect, useState } from "react"
import type { Job, JobStatus } from "../types"
import { storage } from "../services/storage.service"

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([])

  useEffect(() => {
    setJobs(storage.getJobs())
  }, [])

  const sync = (data: Job[]) => {
    setJobs(data)
    storage.saveJobs(data)
  }

  const addJob = (job: Job) => {
    sync([...jobs, job])
  }

  const deleteJob = (id: string) => {
    sync(jobs.filter(j => j.id !== id))
  }

  const updateStatus = (id: string, status: JobStatus) => {
    sync(
      jobs.map(j =>
        j.id === id ? { ...j, status } : j
      )
    )
  }

  return { jobs, addJob, deleteJob, updateStatus }
}
