
import {
  format,
  subDays,
  subMonths,
  startOfMonth,
  eachMonthOfInterval,
  parseISO,
  isValid,
} from 'date-fns'

// ========================================
// STATUS AND PRIORITY COLORS
// ========================================

export const STATUS_COLORS = {
  Applied: '#6366f1',
  Interview: '#f59e0b',
  Offer: '#22c55e',
  Rejected: '#ef4444',
  Unknown: '#94a3b8',
}

export const PRIORITY_COLORS = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#22c55e',
  Unknown: '#94a3b8',
}

// ========================================
// DATE RANGE OPTIONS
// ========================================

export const DATE_RANGE_OPTIONS = [
  { value: 'all', label: 'All Time' },
  { value: '7days', label: 'Last 7 Days' },
  { value: '30days', label: 'Last 30 Days' },
  { value: '3months', label: 'Last 3 Months' },
  { value: '6months', label: 'Last 6 Months' },
  { value: '12months', label: 'Last 12 Months' },
]

// ========================================
// DATE VALIDATION
// ========================================

export function getApplicationDate(application) {
  if (!application.applicationDate) {
    return null
  }

  const date = parseISO(application.applicationDate)

  return isValid(date) ? date : null
}

// ========================================
// FILTER APPLICATIONS
// ========================================

export function filterApplications(
  applications,
  dateRange = 'all',
  status = 'all',
  priority = 'all'
) {
  const today = new Date()
  const todayKey = format(today, 'yyyy-MM-dd')

  let startDate = null

  switch (dateRange) {
    case '7days':
      startDate = subDays(today, 6)
      break

    case '30days':
      startDate = subDays(today, 29)
      break

    case '3months':
      startDate = subMonths(today, 3)
      break

    case '6months':
      startDate = subMonths(today, 6)
      break

    case '12months':
      startDate = subMonths(today, 12)
      break

    default:
      startDate = null
  }

  const startKey = startDate
    ? format(startDate, 'yyyy-MM-dd')
    : null

  return applications.filter((application) => {
    const applicationDate =
      getApplicationDate(application)

    const dateKey = applicationDate
      ? format(applicationDate, 'yyyy-MM-dd')
      : null

    const matchesDate = !startKey || (
      dateKey &&
      dateKey >= startKey &&
      dateKey <= todayKey
    )

    const matchesStatus =
      status === 'all' ||
      application.status === status

    const matchesPriority =
      priority === 'all' ||
      application.priority === priority

    return (
      matchesDate &&
      matchesStatus &&
      matchesPriority
    )
  })
}

// ========================================
// PERCENTAGE CALCULATION
// ========================================

export function calculatePercentage(
  value,
  total
) {
  if (total === 0) {
    return 0
  }

  return Number(
    ((value / total) * 100).toFixed(1)
  )
}

// ========================================
// SUMMARY STATISTICS
// ========================================

export function getAnalyticsSummary(applications) {
  const total = applications.length

  const applied = applications.filter(
    (application) => application.status === 'Applied'
  ).length

  const interviews = applications.filter(
    (application) => application.status === 'Interview'
  ).length

  const offers = applications.filter(
    (application) => application.status === 'Offer'
  ).length

  const rejected = applications.filter(
    (application) => application.status === 'Rejected'
  ).length

  const highPriority = applications.filter(
    (application) => application.priority === 'High'
  ).length

  const active = applied + interviews

  return {
    total,
    applied,
    interviews,
    offers,
    rejected,
    active,
    highPriority,

    interviewRate: calculatePercentage(
      interviews,
      total
    ),

    offerRate: calculatePercentage(
      offers,
      total
    ),

    rejectionRate: calculatePercentage(
      rejected,
      total
    ),

    activeRate: calculatePercentage(
      active,
      total
    ),
  }
}

// ========================================
// STATUS DISTRIBUTION
// ========================================

export function getStatusDistribution(applications) {
  const counts = {
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0,
    Unknown: 0,
  }

  applications.forEach((application) => {
    const status = Object.hasOwn(
      counts,
      application.status
    )
      ? application.status
      : 'Unknown'

    counts[status]++
  })

  return Object.entries(counts)
    .map(([name, value]) => ({
      name,
      value,
      color: STATUS_COLORS[name],
      percentage: calculatePercentage(
        value,
        applications.length
      ),
    }))
    .filter((item) => item.value > 0)
}

// ========================================
// PRIORITY DISTRIBUTION
// ========================================

export function getPriorityDistribution(applications) {
  const counts = {
    High: 0,
    Medium: 0,
    Low: 0,
    Unknown: 0,
  }

  applications.forEach((application) => {
    const priority = Object.hasOwn(
      counts,
      application.priority
    )
      ? application.priority
      : 'Unknown'

    counts[priority]++
  })

  return Object.entries(counts)
    .map(([name, value]) => ({
      name,
      value,
      color: PRIORITY_COLORS[name],
      percentage: calculatePercentage(
        value,
        applications.length
      ),
    }))
    .filter((item) => item.value > 0)
}

// ========================================
// EMPLOYMENT TYPE DISTRIBUTION
// ========================================

export function getEmploymentTypeDistribution(
  applications
) {
  const counts = new Map()

  applications.forEach((application) => {
    const type =
      application.employmentType?.trim() ||
      'Not Specified'

    counts.set(
      type,
      (counts.get(type) || 0) + 1
    )
  })

  return Array.from(counts.entries())
    .map(([name, value]) => ({
      name,
      value,
      percentage: calculatePercentage(
        value,
        applications.length
      ),
    }))
    .sort((a, b) => b.value - a.value)
}

// ========================================
// MONTHLY APPLICATION ACTIVITY
// ========================================

export function getMonthlyActivity(
  applications,
  numberOfMonths = 6
) {
  const today = new Date()

  const monthCount = Math.max(
    1,
    Math.min(120, Math.floor(numberOfMonths) || 6)
  )

  const startDate = startOfMonth(
    subMonths(today, monthCount - 1)
  )

  const months = eachMonthOfInterval({
    start: startDate,
    end: today,
  })

  const monthlyCounts = new Map(
    months.map((month) => [
      format(month, 'yyyy-MM'),
      0,
    ])
  )

  applications.forEach((application) => {
    const date = getApplicationDate(application)

    if (!date || date > today) {
      return
    }

    const monthKey = format(date, 'yyyy-MM')

    if (monthlyCounts.has(monthKey)) {
      monthlyCounts.set(
        monthKey,
        monthlyCounts.get(monthKey) + 1
      )
    }
  })

  return months.map((month) => {
    const monthKey = format(month, 'yyyy-MM')

    return {
      month: format(month, 'MMM yyyy'),
      monthKey,
      applications: monthlyCounts.get(monthKey),
    }
  })
}

// ========================================
// TOP TARGETED COMPANIES
// ========================================

export function getTopCompanies(
  applications,
  limit = 5
) {
  const companies = new Map()

  applications.forEach((application) => {
    const company = application.company?.trim()

    if (!company) {
      return
    }

    const key = company
      .toLowerCase()
      .replace(/\s+/g, ' ')

    if (!companies.has(key)) {
      companies.set(key, {
        name: company,
        applications: 0,
        interviews: 0,
        offers: 0,
        rejected: 0,
      })
    }

    const companyData = companies.get(key)

    companyData.applications++

    if (application.status === 'Interview') {
      companyData.interviews++
    }

    if (application.status === 'Offer') {
      companyData.offers++
    }

    if (application.status === 'Rejected') {
      companyData.rejected++
    }
  })

  return Array.from(companies.values())
    .sort(
      (a, b) =>
        b.applications - a.applications ||
        a.name.localeCompare(b.name)
    )
    .slice(0, limit)
}

// ========================================
// MONTHLY GROWTH
// ========================================

export function getMonthlyGrowth(applications) {
  const today = new Date()

  const currentMonth = format(
    today,
    'yyyy-MM'
  )

  const previousMonth = format(
    subMonths(today, 1),
    'yyyy-MM'
  )

  let currentCount = 0
  let previousCount = 0

  applications.forEach((application) => {
    const date = getApplicationDate(application)

    if (!date || date > today) {
      return
    }

    const monthKey = format(date, 'yyyy-MM')

    if (monthKey === currentMonth) {
      currentCount++
    }

    if (monthKey === previousMonth) {
      previousCount++
    }
  })

  const difference =
    currentCount - previousCount

  const growthRate = previousCount > 0
    ? Number(
        (
          (difference / previousCount) *
          100
        ).toFixed(1)
      )
    : null

  return {
    currentCount,
    previousCount,
    difference,
    growthRate,
  }
}

// ========================================
// APPLICATION LOCATION DISTRIBUTION
// ========================================

export function getLocationDistribution(
  applications,
  limit = 5
) {
  const locations = new Map()

  applications.forEach((application) => {
    const location = application.location?.trim()

    if (!location) {
      return
    }

    const key = location
      .toLowerCase()
      .replace(/\s+/g, ' ')

    if (!locations.has(key)) {
      locations.set(key, {
        name: location,
        value: 0,
      })
    }

    locations.get(key).value++
  })

  return Array.from(locations.values())
    .sort(
      (a, b) =>
        b.value - a.value ||
        a.name.localeCompare(b.name)
    )
    .slice(0, limit)
}
