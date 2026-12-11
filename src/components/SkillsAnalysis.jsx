
import {
  CheckCircle2,
  AlertCircle,
  Brain,
  Target,
  Info,
  Search,
} from 'lucide-react'

// ========================================
// SKILLS ANALYSIS COMPONENT
// ========================================

function SkillsAnalysis({
  matchedSkills = [],
  missingSkills = [],
}) {

  const totalSkills =
    matchedSkills.length + missingSkills.length

  const coverage = totalSkills > 0
    ? Math.round(
        (matchedSkills.length / totalSkills) * 100
      )
    : 0

  return (

    <section className="cf-skills-analysis-panel">

      {/* Panel Header */}

      <div className="cf-resume-panel-header">

        <div className="cf-resume-panel-icon">
          <Brain size={22} />
        </div>

        <div>

          <h2>Skills Analysis</h2>

          <p>
            Compare your resume skills with
            the identified job requirements.
          </p>

        </div>

      </div>

      {/* Skills Statistics */}

      <div className="cf-skills-stat-grid">

        <div className="cf-skills-stat">

          <div className="cf-skills-stat-icon matched">
            <CheckCircle2 size={22} />
          </div>

          <strong>{matchedSkills.length}</strong>

          <span>Matched Skills</span>

        </div>

        <div className="cf-skills-stat">

          <div className="cf-skills-stat-icon missing">
            <AlertCircle size={22} />
          </div>

          <strong>{missingSkills.length}</strong>

          <span>Missing Skills</span>

        </div>

        <div className="cf-skills-stat">

          <div className="cf-skills-stat-icon coverage">
            <Target size={22} />
          </div>

          <strong>
            {totalSkills > 0
              ? `${coverage}%`
              : '--'}
          </strong>

          <span>Skill Coverage</span>

        </div>

      </div>

      {/* Skill Coverage Progress Bar */}

      <div className="cf-skills-coverage">

        <div className="cf-skills-coverage-header">

          <span>Overall Skill Coverage</span>

          <strong>
            {totalSkills > 0
              ? `${coverage}%`
              : 'N/A'}
          </strong>

        </div>

        <div
          className="cf-skills-progress-track"
          role="progressbar"
          aria-label="Overall skill coverage"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={
            totalSkills > 0 ? coverage : undefined
          }
        >

          <div
            className="cf-skills-progress-fill"
            style={{
              width: `${coverage}%`,
            }}
          />

        </div>

        <p>

          {totalSkills > 0
            ? `${matchedSkills.length} of ${totalSkills} identified job skills were found in your resume.`
            : 'No job skills have been identified yet.'}

        </p>

      </div>

      {/* Matched Skills Section */}

      <div className="cf-skills-section">

        <div className="cf-skills-section-header">

          <CheckCircle2
            size={20}
            className="cf-matched-skills-icon"
          />

          <h3>Matched Skills</h3>

          <span className="cf-skills-count matched">

            {matchedSkills.length}

          </span>

        </div>

        <p className="cf-skills-section-description">

          Skills identified in both your resume
          and the job description.

        </p>

        {matchedSkills.length > 0 ? (

          <div className="cf-skills-tag-list">

            {matchedSkills.map((skill) => (

              <span
                key={skill}
                className="cf-skill-tag matched"
              >

                <CheckCircle2 size={15} />

                {skill}

              </span>

            ))}

          </div>

        ) : (

          <div className="cf-skills-empty">

            <Search size={24} />

            <p>No matching skills identified.</p>

          </div>

        )}

      </div>

      {/* Missing Skills Section */}

      <div className="cf-skills-section">

        <div className="cf-skills-section-header">

          <AlertCircle
            size={20}
            className="cf-missing-skills-icon"
          />

          <h3>Missing Skills</h3>

          <span className="cf-skills-count missing">

            {missingSkills.length}

          </span>

        </div>

        <p className="cf-skills-section-description">

          Skills identified in the job description
          but not detected in your resume.

        </p>

        {missingSkills.length > 0 ? (

          <div className="cf-skills-tag-list">

            {missingSkills.map((skill) => (

              <span
                key={skill}
                className="cf-skill-tag missing"
              >

                <AlertCircle size={15} />

                {skill}

              </span>

            ))}

          </div>

        ) : (

          <div className="cf-skills-empty">

            <CheckCircle2 size={24} />

            <p>

              {totalSkills > 0
                ? 'All identified job skills were found in your resume.'
                : 'No missing skills have been identified yet.'}

            </p>

          </div>

        )}

      </div>

      {/* Improvement Tip */}

      {missingSkills.length > 0 && (

        <div className="cf-skills-improvement-tip">

          <Target size={20} />

          <div>

            <strong>
              Improve your skill coverage
            </strong>

            <p>
              Review the missing skills and add
              relevant experience, projects or
              certifications if you genuinely
              possess those qualifications.
            </p>

          </div>

        </div>

      )}

      {/* Analysis Disclaimer */}

      <div className="cf-resume-privacy-note">

        <Info size={17} />

        <p>
          Skill matching is based on detected
          text. A missing skill does not
          necessarily mean you lack that skill.
          Matching results may not capture
          every qualification or equivalent term.
        </p>

      </div>

    </section>

  )

}

export default SkillsAnalysis
