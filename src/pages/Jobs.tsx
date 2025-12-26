import { useState } from "react"
import { useJobs } from "../hooks/useJobs"
import JobForm from "../components/jobs/JobForm"
import JobCard from "../components/jobs/JobCard"
import type { Job } from "../types"
import { motion } from "framer-motion"
import { Plus, Filter, Search, Briefcase } from "lucide-react"

const Jobs = () => {
  const { jobs, addJob, deleteJob, updateStatus } = useJobs()
  const [filter, setFilter] = useState<Job["status"] | "All">("All")
  const [search, setSearch] = useState("")

  const handleAdd = (data: {
    company: string
    role: string
    status: Job["status"]
  }) => {
    addJob({
      id: crypto.randomUUID(),
      company: data.company,
      role: data.role,
      status: data.status,
      appliedDate: new Date().toLocaleDateString()
    })
  }

  const filteredJobs = jobs.filter(job => {
    const matchesFilter = filter === "All" || job.status === filter
    const matchesSearch = job.company.toLowerCase().includes(search.toLowerCase()) ||
                         job.role.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Job Applications</h1>
          <p className="text-gray-600">Manage and track all your job applications</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Add Job
        </motion.button>
      </motion.div>

      {/* Filters and Search */}
      <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10 w-full"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as Job["status"] | "All")}
              className="input-field"
            >
              <option value="All">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Job Form */}
      <motion.div variants={itemVariants}>
        <JobForm onAdd={handleAdd} />
      </motion.div>

      {/* Jobs List */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-3 mb-6">
          <Briefcase className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-800">
            Your Applications ({filteredJobs.length})
          </h2>
        </div>

        {filteredJobs.length === 0 ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-2xl p-12 text-center"
          >
            <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No jobs found</h3>
            <p className="text-gray-500 mb-6">
              {jobs.length === 0
                ? "Start by adding your first job application above"
                : "Try adjusting your search or filter criteria"
              }
            </p>
            {jobs.length === 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Add Your First Job
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                variants={itemVariants}
                custom={index}
              >
                <JobCard
                  job={job}
                  onDelete={deleteJob}
                  onStatusChange={updateStatus}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default Jobs
