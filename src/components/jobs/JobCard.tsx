import type { Job, JobStatus } from "../../types"
import { Trash2, Building, Calendar } from "lucide-react"
import { motion } from "framer-motion"

interface Props {
  job: Job
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: JobStatus) => void
}

const JobCard = ({ job, onDelete, onStatusChange }: Props) => {
  const getStatusColor = (status: JobStatus) => {
    switch (status) {
      case "Applied": return "status-applied"
      case "Interview": return "status-interview"
      case "Offer": return "status-offer"
      case "Rejected": return "status-rejected"
      default: return "status-saved"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
      className="glass rounded-2xl p-6 card-hover border border-white/20"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{job.role}</h3>
          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <Building size={16} />
            <span className="font-medium">{job.company}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Calendar size={14} />
            <span>Applied: {job.appliedDate}</span>
          </div>
        </div>

        <div className={`status-badge ${getStatusColor(job.status)}`}>
          {job.status}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <select
          value={job.status}
          onChange={e => onStatusChange(job.id, e.target.value as JobStatus)}
          className="input-field text-sm"
        >
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onDelete(job.id)}
          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default JobCard
