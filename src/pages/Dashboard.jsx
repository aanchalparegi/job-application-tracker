
import { Link } from 'react-router-dom'

import {
  BriefcaseBusiness,
  CalendarDays,
  Trophy,
  TrendingUp,
  Plus,
  ArrowRight,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

import { useApplications } from '../context/ApplicationContext'
import StatCard from '../components/StatCard'
import '../styles/Dashboard.css'

function Dashboard() {
  const { applications, statistics } = useApplications()

  const offerRate =
    statistics.total > 0
      ? ((statistics.offers / statistics.total) * 100).toFixed(1)
      : '0.0'

  // Application status distribution
  const statusData = [
    {
      name: 'Applied',
      value: statistics.applied,
      color: '#6366f1',
    },
    {
      name: 'Interview',
      value: statistics.interviews,
      color: '#f59e0b',
    },
    {
      name: 'Rejected',
      value: statistics.rejected,
      color: '#ef4444',
    },
    {
      name: 'Offer',
      value: statistics.offers,
      color: '#22c55e',
    },
  ].filter((item) => item.value > 0)

  // Application activity for the last six months
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const today = new Date()

    const date = new Date(
      today.getFullYear(),
      today.getMonth() - 5 + index,
      1
    )

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const monthKey = `${year}-${month}`

    const count = applications.filter((application) =>
      application.applicationDate?.startsWith(monthKey)
    ).length

    return {
      month: date.toLocaleDateString('en-US', {
        month: 'short',
      }),
      applications: count,
    }
  })

  // Five most recently added applications
  const recentApplications = [...applications]
    .reverse()
    .slice(0, 5)

  return (
    <div className="cf-dashboard">

      {/* Page Header */}

      <div className="cf-dashboard-header">

        <div>
          <p className="cf-eyebrow">YOUR CAREER WORKSPACE</p>

          <h1>Career Dashboard</h1>

          <p className="cf-dashboard-subtitle">
            Track your progress and stay on top of your job search.
          </p>
        </div>

        <Link
          to="/applications"
          className="cf-primary-button"
        >
          <Plus size={19} />
          Manage Applications
        </Link>

      </div>

      {/* Statistics Cards */}

      <div className="cf-stats-grid">

        <StatCard
          title="Total Applications"
          value={statistics.total}
          icon={BriefcaseBusiness}
          color="#6366f1"
          description="All tracked applications"
        />

        <StatCard
          title="Interviews"
          value={statistics.interviews}
          icon={CalendarDays}
          color="#f59e0b"
          description="Current interview stage"
        />

        <StatCard
          title="Job Offers"
          value={statistics.offers}
          icon={Trophy}
          color="#22c55e"
          description="Applications with offers"
        />

        <StatCard
          title="Offer Rate"
          value={`${offerRate}%`}
          icon={TrendingUp}
          color="#0ea5e9"
          description="Offers / total applications"
        />

      </div>

      {/* Charts */}

      <div className="cf-charts-grid">

        <section className="cf-chart-card">

          <div className="cf-section-header">
            <h2>Application Activity</h2>
            <p>Applications over the last six months</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>

            <AreaChart data={monthlyData}>

              <defs>
                <linearGradient
                  id="applicationGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#6366f1"
                    stopOpacity={0.3}
                  />

                  <stop
                    offset="95%"
                    stopColor="#6366f1"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="applications"
                name="Applications"
                stroke="#6366f1"
                strokeWidth={3}
                fill="url(#applicationGradient)"
              />

            </AreaChart>

          </ResponsiveContainer>

        </section>

        <section className="cf-chart-card">

          <div className="cf-section-header">
            <h2>Application Status</h2>
            <p>Overview of your current pipeline</p>
          </div>

          {statusData.length > 0 ? (

            <ResponsiveContainer width="100%" height={280}>

              <PieChart>

                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                >

                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}

                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>

            </ResponsiveContainer>

          ) : (

            <div className="cf-empty-chart">
              <BriefcaseBusiness size={40} />
              <p>No application data yet.</p>
              <span>Add applications to see your statistics.</span>
            </div>

          )}

        </section>

      </div>

      {/* Recent Applications */}

      <section className="cf-recent-card">

        <div className="cf-recent-header">

          <div className="cf-section-header">
            <h2>Recent Applications</h2>
            <p>Your latest added job applications</p>
          </div>

          <Link
            to="/applications"
            className="cf-view-all"
          >
            View All
            <ArrowRight size={16} />
          </Link>

        </div>

        {recentApplications.length > 0 ? (

          <div className="cf-table-wrapper">

            <table className="cf-recent-table">

              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Date Applied</th>
                </tr>
              </thead>

              <tbody>

                {recentApplications.map((application) => (

                  <tr key={application.id}>

                    <td>{application.jobTitle}</td>

                    <td>{application.company}</td>

                    <td>
                      <span
                        className={`status-badge ${application.status.toLowerCase()}`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`priority-badge ${(application.priority || 'Medium').toLowerCase()}`}
                      >
                        {application.priority || 'Medium'}
                      </span>
                    </td>

                    <td>
                      {application.applicationDate || 'Not provided'}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="cf-empty-chart">
            <BriefcaseBusiness size={40} />
            <p>No applications yet.</p>

            <Link
              to="/applications"
              className="cf-primary-button"
            >
              Get Started
            </Link>
          </div>

        )}

      </section>

    </div>
  )
}

export default Dashboard
