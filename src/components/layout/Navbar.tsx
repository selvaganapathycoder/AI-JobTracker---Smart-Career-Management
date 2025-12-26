import { Bell, User, Search, Settings } from "lucide-react"
import { motion } from "framer-motion"

// Custom AI Job Tracker SVG Icon
const JobTrackerIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-5 h-5"
  >
    {/* Briefcase/Suitcase shape */}
    <path
      d="M4 8C4 6.89543 4.89543 6 6 6H18C19.1046 6 20 6.89543 20 8V16C20 17.1046 19.1046 18 18 18H6C4.89543 18 4 17.1046 4 16V8Z"
      fill="currentColor"
      opacity="0.9"
    />
    <path
      d="M8 4C8 3.44772 8.44772 3 9 3H15C15.5523 3 16 3.44772 16 4V6H8V4Z"
      fill="currentColor"
      opacity="0.8"
    />

    {/* Handle */}
    <path
      d="M10 2C10 1.44772 10.4477 1 11 1H13C13.5523 1 14 1.44772 14 2V3H10V2Z"
      fill="currentColor"
      opacity="0.7"
    />

    {/* AI Circuit Nodes */}
    <circle cx="7" cy="10" r="1.5" fill="currentColor" opacity="0.6"/>
    <circle cx="17" cy="10" r="1.5" fill="currentColor" opacity="0.6"/>
    <circle cx="12" cy="14" r="1.5" fill="currentColor" opacity="0.6"/>

    {/* Circuit Connections */}
    <path
      d="M7 10L12 14L17 10"
      stroke="currentColor"
      strokeWidth="1.5"
      opacity="0.5"
      strokeLinecap="round"
    />
    <path
      d="M9 12L12 14L15 12"
      stroke="currentColor"
      strokeWidth="1.5"
      opacity="0.4"
      strokeLinecap="round"
    />

    {/* AI Brain Wave */}
    <path
      d="M10 8C11 7 13 7 14 8"
      stroke="currentColor"
      strokeWidth="1.5"
      opacity="0.3"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
)

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-16 glass border-b border-white/20 flex items-center justify-between px-8 mb-6 rounded-2xl mx-4 mt-4 shadow-lg"
    >
      <div className="flex items-center gap-4">
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
        >
          <div className="p-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-md">
            <JobTrackerIcon />
          </div>
          <motion.h1
            className="font-bold text-xl gradient-text"
            whileHover={{ scale: 1.05 }}
          >
            AI Job Application Tracker
          </motion.h1>
        </motion.div>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search jobs, companies..."
            className="input-field pl-10"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-full hover:bg-white/60 transition-colors relative"
        >
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
            3
          </span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-full hover:bg-white/60 transition-colors"
        >
          <Settings size={20} className="text-gray-600" />
        </motion.button>

        <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center shadow-lg"
          >
            <User size={20} />
          </motion.div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-800">Welcome back!</p>
            <p className="text-xs text-gray-500">Guest User</p>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Navbar
