
import {
  Lightbulb,
  TrendingUp,
  TrendingDown,
  Target,
  AlertCircle,
  CheckCircle2,
  BriefcaseBusiness,
  Building2,
  Info,
  CalendarDays,
} from 'lucide-react'

import {
  getAnalyticsSummary,
  getMonthlyGrowth,
  getTopCompanies,
  getEmploymentTypeDistribution,
  calculatePercentage,
} from '../utils/analyticsUtils'

// ========================================
// GENERATE CAREER INSIGHTS
// ========================================

function generateInsights(
  applications,
  showMonthlyGrowth
) {

  const insights = []

  const summary =
    getAnalyticsSummary(applications)

  // Empty application state

  if (summary.total === 0) {
    return [
      {
        id: 'empty',
        type: 'info',
        icon: BriefcaseBusiness,
        title: 'Start tracking your career journey',
        description:
          'Add job applications or adjust your filters to receive personalized career insights.',
      },
    ]
  }

  // ========================================
  // MONTHLY APPLICATION ACTIVITY
  // ========================================

  if (showMonthlyGrowth) {

    const growth =
      getMonthlyGrowth(applications)

    if (
      growth.previousCount > 0 &&
      growth.difference > 0
    ) {

      insights.push({
        id: 'positive-growth',
        type: 'success',
        icon: TrendingUp,
        title: 'Application activity is increasing',
        description:
          `You have submitted ${growth.currentCount} applications this month so far, compared with ${growth.previousCount} last month. Your application volume has increased by ${growth.growthRate}%.`,
      })

    } else if (
      growth.previousCount > 0 &&
      growth.difference < 0
    ) {

      insights.push({
        id: 'negative-growth',
        type: 'info',
        icon: TrendingDown,
        title: 'Monitor your application activity',
        description:
          `You have submitted ${growth.currentCount} applications this month so far, compared with ${growth.previousCount} during the entire previous month. Consider maintaining a consistent application routine.`,
      })

    } else if (
      growth.previousCount === 0 &&
      growth.currentCount > 0
    ) {

      insights.push({
        id: 'new-activity',
        type: 'success',
        icon: CalendarDays,
        title: 'Building career momentum',
        description:
          `You have recorded ${growth.currentCount} applications this month. Keep building a consistent job search routine.`,
      })

    }
  }

  // ========================================
  // INTERVIEW INSIGHTS
  // ========================================

  if (summary.interviews > 0) {

    insights.push({
      id: 'interviews',
      type: 'success',
      icon: CheckCircle2,
      title: 'Interview opportunities',
      description:
        `${summary.interviews} of your selected applications are currently at the interview stage. Prepare for upcoming interviews and research each company.`,
    })

  }

  // ========================================
  // JOB OFFER INSIGHTS
  // ========================================

  if (summary.offers > 0) {

    insights.push({
      id: 'offers',
      type: 'success',
      icon: CheckCircle2,
      title: 'Job offer progress',
      description:
        `You have ${summary.offers} applications marked as Offer. Review compensation, responsibilities, benefits and career growth opportunities before making a decision.`,
    })

  }

  // ========================================
  // RESUME OPTIMIZATION
  // ========================================

  if (
    summary.total >= 10 &&
    summary.interviews === 0 &&
    summary.offers === 0
  ) {

    insights.push({
      id: 'resume-review',
      type: 'info',
      icon: Target,
      title: 'Review your application strategy',
      description:
        'None of your selected applications are currently at the Interview or Offer stage. Consider tailoring your resume and highlighting skills that match each job description.',
    })

  }

  // ========================================
  // FOLLOW-UP RECOMMENDATIONS
  // ========================================

  if (summary.active > 0) {

    insights.push({
      id: 'follow-ups',
      type: 'info',
      icon: CalendarDays,
      title: 'Stay on top of active applications',
      description:
        `You have ${summary.active} active applications. Use your Career Calendar to schedule appropriate follow-ups and important deadlines.`,
    })

  }

  // ========================================
  // HIGH PRIORITY APPLICATIONS
  // ========================================

  const activeHighPriority =
    applications.filter(
      (application) =>
        application.priority === 'High' &&
        (
          application.status === 'Applied' ||
          application.status === 'Interview'
        )
    ).length

  if (activeHighPriority > 0) {

    insights.push({
      id: 'high-priority',
      type: 'warning',
      icon: AlertCircle,
      title: 'Focus on high-priority opportunities',
      description:
        `You have ${activeHighPriority} active high-priority applications. Allocate additional time to preparation, company research and follow-ups.`,
    })

  }

  // ========================================
  // REJECTION INSIGHTS
  // ========================================

  if (
    summary.total >= 10 &&
    summary.rejectionRate >= 50
  ) {

    insights.push({
      id: 'rejection-review',
      type: 'warning',
      icon: AlertCircle,
      title: 'Review your job search approach',
      description:
        `${summary.rejectionRate}% of your selected applications are currently marked as Rejected. Consider reviewing job requirements, resume relevance and application quality.`,
    })

  }

  // ========================================
  // COMPANY DIVERSIFICATION
  // ========================================

  const topCompanies =
    getTopCompanies(applications, 1)

  if (
    summary.total >= 5 &&
    topCompanies.length > 0
  ) {

    const topCompany = topCompanies[0]

    const companyShare =
      calculatePercentage(
        topCompany.applications,
        summary.total
      )

    if (companyShare >= 40) {

      insights.push({
        id: 'company-diversification',
        type: 'info',
        icon: Building2,
        title: 'Diversify your target companies',
        description:
          `${companyShare}% of your selected applications are directed toward ${topCompany.name}. Consider exploring other employers to broaden your opportunities.`,
      })

    }

  }

  // ========================================
  // EMPLOYMENT TYPE INSIGHTS
  // ========================================

  const employmentTypes =
    getEmploymentTypeDistribution(applications)

  if (
    summary.total >= 5 &&
    employmentTypes.length > 0
  ) {

    const topType = employmentTypes[0]

    if (
      topType.name !== 'Not Specified' &&
      topType.percentage >= 60
    ) {

      insights.push({
        id: 'employment-focus',
        type: 'info',
        icon: BriefcaseBusiness,
        title: 'Your employment preferences',
        description:
          `${topType.percentage}% of your selected applications are for ${topType.name} positions. Review whether this focus aligns with your career goals.`,
      })

    }

  }

  // ========================================
  // DEFAULT INSIGHT
  // ========================================

  if (insights.length === 0) {

    insights.push({
      id: 'general',
      type: 'info',
      icon: Lightbulb,
      title: 'Keep building your career journey',
      description:
        'Continue recording your applications and updating their statuses to discover more meaningful career insights.',
    })

  }

  return insights

}

// ========================================
// ANALYTICS INSIGHTS COMPONENT
// ========================================

function AnalyticsInsights({
  applications = [],
  showMonthlyGrowth = true,
}) {

  const insights = generateInsights(
    applications,
    showMonthlyGrowth
  )

  return (
    <section className="cf-analytics-insights-panel">

      {/* Panel Header */}

      <div className="cf-analytics-chart-header">

        <div className="cf-analytics-chart-icon cf-insights-header-icon">
          <Lightbulb size={21} />
        </div>

        <div>

          <h2>Career Insights</h2>

          <p>
            Personalized recommendations based on
            your application activity
          </p>

        </div>

      </div>

      {/* Insight Cards */}

      <div className="cf-analytics-insights-list">

        {insights.map((insight) => {

          const Icon = insight.icon

          return (

            <article
              key={insight.id}
              className={`cf-insight-card cf-insight-${insight.type}`}
            >

              <div className="cf-insight-icon">
                <Icon size={19} />
              </div>

              <div className="cf-insight-content">

                <h3>{insight.title}</h3>

                <p>{insight.description}</p>

              </div>

            </article>

          )

        })}

      </div>

      {/* Insights Footer */}

      <div className="cf-insights-footer">

        <Info size={16} />

        <span>
          These insights are automatically generated
          using rule-based analysis of your recorded
          applications. Recommendations are intended
          to support your career planning.
        </span>

      </div>

    </section>
  )
}

export default AnalyticsInsights
