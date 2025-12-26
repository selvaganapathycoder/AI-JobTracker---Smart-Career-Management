import { useJobs } from "../hooks/useJobs"
import { motion } from "framer-motion"
import { TrendingUp, Briefcase, Calendar, Target } from "lucide-react"

const Dashboard = () => {
  const { jobs } = useJobs()

  const stats = {
    applied: jobs.filter(j => j.status === "Applied").length,
    interview: jobs.filter(j => j.status === "Interview").length,
    offer: jobs.filter(j => j.status === "Offer").length,
    rejected: jobs.filter(j => j.status === "Rejected").length,
    total: jobs.length
  }

  const recentJobs = jobs.slice(0, 3)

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
          <h1 className="text-4xl font-bold gradient-text mb-2">Dashboard</h1>
          <p className="text-gray-600">Track your job search progress and insights</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary"
        >
          Add New Job
        </motion.button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Applications"
          value={stats.total}
          icon={Briefcase}
          color="from-blue-500 to-blue-600"
          trend="+12%"
        />
        <StatsCard
          title="Interviews"
          value={stats.interview}
          icon={Target}
          color="from-green-500 to-green-600"
          trend="+8%"
        />
        <StatsCard
          title="Offers"
          value={stats.offer}
          icon={TrendingUp}
          color="from-purple-500 to-purple-600"
          trend="+25%"
        />
        <StatsCard
          title="Response Rate"
          value={stats.total > 0 ? Math.round((stats.interview / stats.total) * 100) : 0}
          icon={Calendar}
          color="from-orange-500 to-orange-600"
          trend="This week"
          suffix="%"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <motion.div variants={itemVariants} className="glass rounded-2xl p-6 card-hover">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            Recent Activity
          </h2>

          <div className="space-y-4">
            {recentJobs.length > 0 ? (
              recentJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-white/20"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">{job.role}</h3>
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </div>
                  <div className={`status-badge status-${job.status.toLowerCase()}`}>
                    {job.status}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-8">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No jobs added yet</p>
                <p className="text-sm text-gray-400">Start by adding your first job application</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="glass rounded-2xl p-6 card-hover">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg">
              <Target className="w-5 h-5 text-white" />
            </div>
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary text-left p-4 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="font-semibold">Add Job Application</p>
                  <p className="text-sm text-gray-600">Track a new job opportunity</p>
                </div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary text-left p-4 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-semibold">View Analytics</p>
                  <p className="text-sm text-gray-600">Analyze your job search progress</p>
                </div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary text-left p-4 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="font-semibold">Resume Analysis</p>
                  <p className="text-sm text-gray-600">Get AI-powered resume feedback</p>
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

const StatsCard = ({
  title,
  value,
  icon: Icon,
  color,
  trend,
  suffix = ""
}: {
  title: string
  value: number
  icon: any
  color: string
  trend: string
  suffix?: string
}) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="glass rounded-2xl p-6 card-hover border border-white/20"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 bg-gradient-to-r ${color} rounded-xl`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <span className="text-sm font-medium text-green-600">{trend}</span>
    </div>
    <div>
      <p className="text-gray-600 text-sm mb-1">{title}</p>
      <p className="text-3xl font-bold text-gray-800">{value}{suffix}</p>
    </div>
  </motion.div>
)

export default Dashboard
