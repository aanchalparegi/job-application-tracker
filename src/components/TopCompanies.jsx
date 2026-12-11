
import {
  Building2,
  Trophy,
  Users,
  BriefcaseBusiness,
} from 'lucide-react'

import {
  getTopCompanies,
  calculatePercentage,
} from '../utils/analyticsUtils'

function TopCompanies({ applications= [] }) {

  const companies = getTopCompanies(
    applications,
    5
  )

  const maxApplications =
    companies[0]?.applications || 1

  return (
    <section className="cf-top-companies-panel">

      {/* Section Header */}

      <div className="cf-analytics-chart-header">

        <div className="cf-analytics-chart-icon">
          <Building2 size={21} />
        </div>

        <div>
          <h2>Most Targeted Companies</h2>

          <p>
            Companies ranked by application volume
          </p>
        </div>

      </div>

      {companies.length > 0 ? (

        <div className="cf-top-companies-list">

          {companies.map((company, index) => {

            const progress =
              calculatePercentage(
                company.applications,
                maxApplications
              )

            const applicationShare =
              calculatePercentage(
                company.applications,
                applications.length
              )

            return (
              <article
                key={company.name}
                className="cf-company-ranking-card"
              >

                {/* Company Information */}

                <div className="cf-company-ranking-header">

                  <span className="cf-company-rank">
                    #{index + 1}
                  </span>

                  <div className="cf-company-ranking-avatar">
                    {company.name
                      .substring(0, 2)
                      .toUpperCase()}
                  </div>

                  <div className="cf-company-ranking-info">

                    <h3>{company.name}</h3>

                    <p>
                      {applicationShare}% of applications
                    </p>

                  </div>

                  <div className="cf-company-ranking-total">

                    <strong>
                      {company.applications}
                    </strong>

                    <span>
                      {company.applications === 1
                        ? 'Application'
                        : 'Applications'}
                    </span>

                  </div>

                </div>

                {/* Application Volume Bar */}

                <div
                  className="cf-company-progress-track"
                  role="progressbar"
                  aria-label={`${company.name} relative application volume`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >

                  <div
                    className="cf-company-progress-fill"
                    style={{
                      width: `${progress}%`,
                    }}
                  />

                </div>

                {/* Company Statistics */}

                <div className="cf-company-ranking-stats">

                  <div className="cf-company-stat interview">

                    <Users size={15} />

                    <span>
                      {company.interviews}{' '}
                      {company.interviews === 1
                        ? 'Interview'
                        : 'Interviews'}
                    </span>

                  </div>

                  <div className="cf-company-stat offer">

                    <Trophy size={15} />

                    <span>
                      {company.offers}{' '}
                      {company.offers === 1
                        ? 'Offer'
                        : 'Offers'}
                    </span>

                  </div>

                  <div className="cf-company-stat rejected">

                    <span>
                      {company.rejected} Rejected
                    </span>

                  </div>

                </div>

              </article>
            )
          })}

        </div>

      ) : (

        <div className="cf-analytics-empty-chart">

          <BriefcaseBusiness size={42} />

          <h3>No company data available</h3>

          <p>
            Add job applications to discover your
            most frequently targeted companies.
          </p>

        </div>

      )}

    </section>
  )
}

export default TopCompanies
