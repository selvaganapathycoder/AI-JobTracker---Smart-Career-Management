import { useState } from "react"
import type { JobStatus } from "../../types"
import { motion } from "framer-motion"
import { Plus, Building, Briefcase } from "lucide-react"

interface Props {
  onAdd: (job: {
    company: string
    role: string
    status: JobStatus
  }) => void
}

const JobForm = ({ onAdd }: Props) => {
  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [status, setStatus] = useState<JobStatus>("Applied")
  const [isExpanded, setIsExpanded] = useState(false)

  const submit = () => {
    if (!company.trim() || !role.trim()) return
    onAdd({ company: company.trim(), role: role.trim(), status })
    setCompany("")
    setRole("")
    setStatus("Applied")
    setIsExpanded(false)
  }

  return (
    <motion.div
      layout
      className="glass rounded-2xl border border-white/20 overflow-hidden"
    >
      <motion.div
        layout
        className="p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Add New Job Application</h3>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="btn-secondary"
          >
            {isExpanded ? "Cancel" : "Add Job"}
          </motion.button>
        </div>

        <motion.div
          layout
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                className="input-field pl-10"
                placeholder="Company name"
                value={company}
                onChange={e => setCompany(e.target.value)}
                onKeyPress={e => e.key === "Enter" && submit()}
              />
            </div>

            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                className="input-field pl-10"
                placeholder="Job title/role"
                value={role}
                onChange={e => setRole(e.target.value)}
                onKeyPress={e => e.key === "Enter" && submit()}
              />
            </div>

            <select
              className="input-field"
              value={status}
              onChange={e => setStatus(e.target.value as JobStatus)}
            >
              <option value="Saved">💾 Saved</option>
              <option value="Applied">📤 Applied</option>
              <option value="Interview">🎯 Interview</option>
              <option value="Offer">🎉 Offer</option>
              <option value="Rejected">❌ Rejected</option>
            </select>
          </div>

          <div className="flex justify-end gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsExpanded(false)}
              className="btn-secondary"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={submit}
              disabled={!company.trim() || !role.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Job Application
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default JobForm
