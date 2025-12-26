import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import { useJobs } from "../hooks/useJobs"

const Analytics = () => {
  const { jobs } = useJobs()

  const stats = {
    Applied: jobs.filter(j => j.status === "Applied").length,
    Interview: jobs.filter(j => j.status === "Interview").length,
    Offer: jobs.filter(j => j.status === "Offer").length,
    Rejected: jobs.filter(j => j.status === "Rejected").length
  }

  const chartData = Object.keys(stats).map(key => ({
    name: key,
    count: stats[key as keyof typeof stats]
  }))

  const conversionRate =
    stats.Applied === 0
      ? 0
      : Math.round((stats.Interview / stats.Applied) * 100)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <KPI title="Applied" value={stats.Applied} />
        <KPI title="Interviews" value={stats.Interview} />
        <KPI title="Offers" value={stats.Offer} />
        <KPI title="Rejected" value={stats.Rejected} />
      </div>

      {/* Conversion Insight */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-2">Interview Conversion Rate</h3>
        <p className="text-3xl font-bold text-blue-600">
          {conversionRate}%
        </p>
        <p className="text-sm text-gray-500">
          From Applied → Interview
        </p>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4">Application Pipeline</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Analytics

const KPI = ({ title, value }: { title: string; value: number }) => (
  <div className="bg-white p-4 rounded-xl shadow">
    <p className="text-gray-500 text-sm">{title}</p>
    <p className="text-2xl font-bold mt-1">{value}</p>
  </div>
)
