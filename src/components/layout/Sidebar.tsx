import { NavLink } from "react-router-dom"
import { Home, Briefcase, FileText, BarChart3 } from "lucide-react"
import { motion } from "framer-motion"

// Custom AI Job Tracker SVG Icon
const JobTrackerIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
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

const menu = [
  { name: "Dashboard", path: "/", icon: Home },
  { name: "Jobs", path: "/jobs", icon: Briefcase },
  { name: "Resume", path: "/resume", icon: FileText },
  { name: "Analytics", path: "/analytics", icon: BarChart3 }
]

const Sidebar = () => {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-64 glass border-r border-white/20 shadow-xl relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-purple-50/50"></div>

      {/* Content */}
      <div className="relative z-10">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
              <JobTrackerIcon />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">AI JobTracker</h1>
              <p className="text-xs text-gray-500">Powered by AI</p>
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-2 px-4 py-6">
          {menu.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group card-hover ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                      : "text-gray-700 hover:bg-white/60 hover:shadow-md"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      size={20}
                      className={`transition-colors ${
                        isActive ? "text-white" : "text-gray-500 group-hover:text-blue-500"
                      }`}
                    />
                    <span className="font-medium">{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute left-0 w-1 h-8 bg-white rounded-r-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-xl"></div>
      </div>
    </motion.aside>
  )
}

export default Sidebar
