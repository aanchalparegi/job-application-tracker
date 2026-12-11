
import { useState, useMemo } from 'react'

import {
  ChartNoAxesCombined,
  BriefcaseBusiness,
  Users,
  Trophy,
  Activity,
  Info,
} from 'lucide-react'

import { useApplications } from '../context/ApplicationContext'

import StatCard from '../components/StatCard'
import AnalyticsFilters from '../components/AnalyticsFilters'
import AnalyticsCharts from '../components/AnalyticsCharts'
import TopCompanies from '../components/TopCompanies'
import AnalyticsInsights from '../components/AnalyticsInsights'

import {
  filterApplications,
  getAnalyticsSummary,
  getApplicationDate,
} from '../utils/analyticsUtils'

import '../styles/Analytics.css'

const MONTH_RANGE_MAP = {
  all: 12,
  '7days': 2,
  '30days': 2,
  '3months': 4,
  '6months': 7,
  '12months': 13,
}

function Analytics() {

  const { applications } = useApplications()

  const [dateRange, setDateRange] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const filteredApplications = useMemo(() => {
    return filterApplications(
      applications,
      dateRange,
      statusFilter,
      priorityFilter
    )
  }, [
    applications,
    dateRange,
    statusFilter,
    priorityFilter,
  ])

  const summary = useMemo(() => {
    return getAnalyticsSummary(filteredApplications)
  }, [filteredApplications])

  const numberOfMonths =
    MONTH_RANGE_MAP[dateRange] || 12

  const showMonthlyGrowth =
    dateRange === 'all' &&
    statusFilter === 'all' &&
    priorityFilter === 'all'

  const undatedApplications = useMemo(() => {
    return applications.filter(
      (application) =>
        !getApplicationDate(application)
    ).length
  }, [applications])

  return (
    <div className="cf-analytics-page">

      {/* Page Header */}

      <header className="cf-analytics-header">

        <div className="cf-analytics-heading">

          <div className="cf-analytics-heading-icon">
            <ChartNoAxesCombined size={28} />
          </div>

          <div>
            <h1>Career Analytics</h1>

            <p>
              Understand your job search performance,
              discover trends and make data-driven
              career decisions.
            </p>
          </div>

        </div>

        <div className="cf-analytics-live-indicator">
          <span className="cf-analytics-live-dot" />
          Live Analytics
        </div>

      </header>

      {/* Analytics Filters */}

      <AnalyticsFilters
        dateRange={dateRange}
        setDateRange={setDateRange}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        filteredCount={filteredApplications.length}
        totalCount={applications.length}
      />

      {/* Key Performance Indicators */}

      <section
        className="cf-analytics-kpi-grid"
        aria-label="Application statistics"
      >

        <StatCard
          title="Total Applications"
          value={summary.total}
          icon={BriefcaseBusiness}
          color="#6366f1"
          description="Applications matching your filters"
        />

        <StatCard
          title="Current Interview Share"
          value={`${summary.interviewRate}%`}
          icon={Users}
          color="#f59e0b"
          description={`${summary.interviews} at interview stage`}
        />

        <StatCard
          title="Current Offer Share"
          value={`${summary.offerRate}%`}
          icon={Trophy}
          color="#22c55e"
          description={`${summary.offers} applications marked as Offer`}
        />

        <StatCard
          title="Active Applications"
          value={summary.active}
          icon={Activity}
          color="#0891b2"
          description={`${summary.activeRate}% of selected applications`}
        />

      </section>

      {/* Analytics Information */}

      <div className="cf-analytics-info-banner">

        <Info size={20} />

        <div>

          <strong>
            Understanding your analytics
          </strong>

          <p>
            Statistics are calculated from your
            recorded applications and update when
            you change your filters. Interview and
            offer percentages represent current
            application statuses, not historical
            conversion rates.
          </p>

          {undatedApplications > 0 && (
            <p>
              {undatedApplications} saved
              {undatedApplications === 1
                ? ' application has'
                : ' applications have'}{' '}
              a missing or invalid application date.
              These records are excluded from
              date-specific filters and monthly
              activity charts.
            </p>
          )}

        </div>

      </div>

      {/* Interactive Analytics Charts */}

      <AnalyticsCharts
        applications={filteredApplications}
        numberOfMonths={numberOfMonths}
      />

      {/* Company Rankings and Career Insights */}

      <div className="cf-analytics-bottom-grid">

        <TopCompanies
          applications={filteredApplications}
        />

        <AnalyticsInsights
          applications={filteredApplications}
          showMonthlyGrowth={showMonthlyGrowth}
        />

      </div>

      {/* Analytics Footer */}

      <footer className="cf-analytics-footer">

        <ChartNoAxesCombined size={16} />

        <span>
          CareerFlow AI Analytics · Based on your
          recorded application data
        </span>

      </footer>

    </div>
  )
}

export default Analytics
