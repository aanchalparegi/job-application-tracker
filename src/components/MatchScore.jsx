
import {
  Target,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  Info,
} from 'lucide-react'

// ========================================
// SCORE CONFIGURATION
// ========================================

function getScoreConfig(score) {

  if (score >= 80) {
    return {
      label: 'Strong Match',
      color: '#16a34a',
      background: '#f0fdf4',
      icon: CheckCircle2,
      description:
        'Your resume shows strong alignment with the identified job requirements.',
    }
  }

  if (score >= 60) {
    return {
      label: 'Good Match',
      color: '#2563eb',
      background: '#eff6ff',
      icon: TrendingUp,
      description:
        'Your resume aligns with many requirements, with some opportunities for improvement.',
    }
  }

  if (score >= 40) {
    return {
      label: 'Moderate Match',
      color: '#d97706',
      background: '#fffbeb',
      icon: TrendingUp,
      description:
        'Your resume contains some relevant qualifications, but several requirements may need more attention.',
    }
  }

  return {
    label: 'Limited Match',
    color: '#dc2626',
    background: '#fef2f2',
    icon: AlertCircle,
    description:
      'Your resume shows limited alignment with the identified requirements. Review the missing keywords and skills.',
  }

}

// ========================================
// MATCH SCORE COMPONENT
// ========================================

function MatchScore({ score = null }) {

  const hasScore =
    typeof score === 'number' &&
    Number.isFinite(score)

  const normalizedScore = hasScore
    ? Math.min(100, Math.max(0, Math.round(score)))
    : 0

  const config = getScoreConfig(normalizedScore)

  const ScoreIcon = config.icon

  const radius = 85

  const circumference =
    2 * Math.PI * radius

  const strokeDashoffset =
    circumference -
    (normalizedScore / 100) * circumference

  const scoreColor = hasScore
    ? config.color
    : '#94a3b8'

  return (

    <section className="cf-match-score-panel">

      {/* Panel Header */}

      <div className="cf-resume-panel-header">

        <div className="cf-resume-panel-icon">
          <Target size={22} />
        </div>

        <div>

          <h2>Resume Match Score</h2>

          <p>
            Compatibility with the provided
            job description.
          </p>

        </div>

      </div>

      {/* Circular Score Indicator */}

      <div className="cf-match-score-container">

        <div
          className="cf-match-score-circle"
          role="img"
          aria-label={
            hasScore
              ? `Resume match score: ${normalizedScore} percent`
              : 'Resume match score not calculated'
          }
        >

          <svg
            viewBox="0 0 200 200"
            className="cf-match-score-svg"
            aria-hidden="true"
          >

            {/* Background Circle */}

            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="14"
            />

            {/* Progress Circle */}

            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={scoreColor}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 100 100)"
              className="cf-match-score-progress"
            />

          </svg>

          {/* Score Value */}

          <div className="cf-match-score-center">

            <strong style={{ color: scoreColor }}>

              {hasScore
                ? `${normalizedScore}%`
                : '--'}

            </strong>

            <span>Match Score</span>

          </div>

        </div>

        {/* Score Classification */}

        {hasScore ? (

          <div
            className="cf-match-score-label"
            style={{
              color: config.color,
              backgroundColor: config.background,
            }}
          >

            <ScoreIcon size={19} />

            {config.label}

          </div>

        ) : (

          <div className="cf-match-score-pending">

            Awaiting Analysis

          </div>

        )}

        {/* Score Description */}

        <p className="cf-match-score-description">

          {hasScore
            ? config.description
            : 'Upload your resume and enter a job description to calculate your match score.'}

        </p>

      </div>

      {/* Score Interpretation Guide */}

      <div className="cf-match-score-guide">

        <h3>Understanding Your Score</h3>

        <div className="cf-score-guide-row">

          <span
            className="cf-score-guide-dot"
            style={{ backgroundColor: '#16a34a' }}
          />

          <span>Strong Match</span>

          <strong>80–100%</strong>

        </div>

        <div className="cf-score-guide-row">

          <span
            className="cf-score-guide-dot"
            style={{ backgroundColor: '#2563eb' }}
          />

          <span>Good Match</span>

          <strong>60–79%</strong>

        </div>

        <div className="cf-score-guide-row">

          <span
            className="cf-score-guide-dot"
            style={{ backgroundColor: '#d97706' }}
          />

          <span>Moderate Match</span>

          <strong>40–59%</strong>

        </div>

        <div className="cf-score-guide-row">

          <span
            className="cf-score-guide-dot"
            style={{ backgroundColor: '#dc2626' }}
          />

          <span>Limited Match</span>

          <strong>0–39%</strong>

        </div>

      </div>

      {/* Score Disclaimer */}

      <div className="cf-match-score-disclaimer">

        <Info size={18} />

        <p>
          This score is an estimated text-based
          compatibility measure. It is not an
          official ATS score or a prediction
          of hiring success.
        </p>

      </div>

    </section>

  )

}

export default MatchScore
