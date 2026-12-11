
import {
  Lightbulb,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Target,
  FileText,
  Info,
  ArrowRight,
} from 'lucide-react'

// ========================================
// PRIORITY CONFIGURATION
// ========================================

const PRIORITY_CONFIG = {

  High: {
    label: 'High Priority',
    color: '#dc2626',
    background: '#fef2f2',
    icon: AlertCircle,
  },

  Medium: {
    label: 'Medium Priority',
    color: '#d97706',
    background: '#fffbeb',
    icon: TrendingUp,
  },

  Low: {
    label: 'Low Priority',
    color: '#2563eb',
    background: '#eff6ff',
    icon: Info,
  },

}

const PRIORITY_ORDER = {
  High: 1,
  Medium: 2,
  Low: 3,
}

// ========================================
// RECOMMENDATION CARD
// ========================================

function RecommendationCard({
  recommendation,
  index,
}) {

  const config =
    PRIORITY_CONFIG[recommendation.priority] ||
    PRIORITY_CONFIG.Low

  const PriorityIcon = config.icon

  return (

    <article className="cf-recommendation-card">

      <div className="cf-recommendation-header">

        <div className="cf-recommendation-number">

          {String(index + 1).padStart(2, '0')}

        </div>

        <div className="cf-recommendation-title">

          <h3>{recommendation.title}</h3>

          {recommendation.category && (

            <span className="cf-recommendation-category">

              {recommendation.category}

            </span>

          )}

        </div>

        <span
          className="cf-recommendation-priority"
          style={{
            color: config.color,
            backgroundColor: config.background,
          }}
        >

          <PriorityIcon size={14} />

          {config.label}

        </span>

      </div>

      {/* Recommendation Description */}

      <p className="cf-recommendation-description">

        {recommendation.description}

      </p>

      {/* Actionable Suggestions */}

      {Array.isArray(recommendation.actions) &&
        recommendation.actions.length > 0 && (

          <div className="cf-recommendation-actions">

            <h4>

              <Target size={16} />

              Suggested Actions

            </h4>

            <ul>

              {recommendation.actions.map(
                (action, actionIndex) => (

                  <li key={actionIndex}>

                    <ArrowRight size={15} />

                    <span>{action}</span>

                  </li>

                )
              )}

            </ul>

          </div>

        )}

      {/* Example */}

      {recommendation.example && (

        <div className="cf-recommendation-example">

          <div className="cf-recommendation-example-header">

            <FileText size={16} />

            <strong>Example</strong>

          </div>

          <p>{recommendation.example}</p>

        </div>

      )}

    </article>

  )

}

// ========================================
// MAIN RECOMMENDATIONS COMPONENT
// ========================================

function ResumeRecommendations({
  recommendations = [],
}) {

  const sortedRecommendations = [
    ...recommendations,
  ].sort((a, b) => {

    return (
      (PRIORITY_ORDER[a.priority] || 3) -
      (PRIORITY_ORDER[b.priority] || 3)
    )

  })

  const highPriorityCount =
    recommendations.filter(
      (item) => item.priority === 'High'
    ).length

  const mediumPriorityCount =
    recommendations.filter(
      (item) => item.priority === 'Medium'
    ).length

  const lowPriorityCount =
    recommendations.filter(
      (item) => item.priority === 'Low'
    ).length

  return (

    <section className="cf-resume-recommendations-panel">

      {/* Panel Header */}

      <div className="cf-resume-panel-header">

        <div className="cf-resume-panel-icon">

          <Lightbulb size={22} />

        </div>

        <div>

          <h2>Resume Recommendations</h2>

          <p>
            Actionable suggestions to improve
            your resume for this opportunity.
          </p>

        </div>

      </div>

      {/* Recommendation Statistics */}

      {recommendations.length > 0 && (

        <div className="cf-recommendation-summary">

          <div className="cf-recommendation-summary-item high">

            <AlertCircle size={21} />

            <strong>{highPriorityCount}</strong>

            <span>High Priority</span>

          </div>

          <div className="cf-recommendation-summary-item medium">

            <TrendingUp size={21} />

            <strong>{mediumPriorityCount}</strong>

            <span>Medium Priority</span>

          </div>

          <div className="cf-recommendation-summary-item low">

            <Info size={21} />

            <strong>{lowPriorityCount}</strong>

            <span>Low Priority</span>

          </div>

        </div>

      )}

      {/* Recommendations List */}

      {sortedRecommendations.length > 0 ? (

        <div className="cf-recommendations-list">

          {sortedRecommendations.map(
            (recommendation, index) => (

              <RecommendationCard
                key={recommendation.id || index}
                recommendation={recommendation}
                index={index}
              />

            )
          )}

        </div>

      ) : (

        <div className="cf-recommendations-empty">

          <Lightbulb size={42} />

          <h3>No Recommendations Available</h3>

          <p>
            Run a resume analysis to receive
            improvement suggestions based on
            your resume and job description.
          </p>

        </div>

      )}

      {/* Resume Best Practices */}

      <div className="cf-resume-best-practices">

        <div className="cf-best-practices-header">

          <CheckCircle2 size={21} />

          <h3>Resume Best Practices</h3>

        </div>

        <ul>

          <li>
            <CheckCircle2 size={16} />
            Tailor your resume to each job opportunity.
          </li>

          <li>
            <CheckCircle2 size={16} />
            Use clear and relevant action verbs.
          </li>

          <li>
            <CheckCircle2 size={16} />
            Quantify achievements whenever possible.
          </li>

          <li>
            <CheckCircle2 size={16} />
            Highlight relevant projects and experience.
          </li>

          <li>
            <CheckCircle2 size={16} />
            Maintain consistent and readable formatting.
          </li>

          <li>
            <CheckCircle2 size={16} />
            Include only skills and qualifications
            you genuinely possess.
          </li>

        </ul>

      </div>

      {/* Disclaimer */}

      <div className="cf-resume-privacy-note">

        <Info size={17} />

        <p>
          Recommendations are guidance, not
          guarantees of employment. Review all
          suggestions carefully before making
          changes to your resume.
        </p>

      </div>

    </section>

  )

}

export default ResumeRecommendations
