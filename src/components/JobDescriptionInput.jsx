
import {
  BriefcaseBusiness,
  FileText,
  Building2,
  ClipboardPaste,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Info,
} from 'lucide-react'

import {
  countWords,
  validateJobDescription,
} from '../utils/resumeUtils'

const MAX_CHARACTERS = 30000

function JobDescriptionInput({
  jobDescription = '',
  setJobDescription,
  jobTitle = '',
  setJobTitle,
  company = '',
  setCompany,
}) {

  const wordCount = countWords(jobDescription)

  const characterCount = jobDescription.length

  const validation =
    validateJobDescription(jobDescription)

  const hasText =
    jobDescription.trim().length > 0

  // ========================================
  // CLEAR JOB DESCRIPTION
  // ========================================

  const handleClear = () => {

    setJobDescription('')

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (
    <section className="cf-job-description-panel">

      {/* Panel Header */}

      <div className="cf-resume-panel-header">

        <div className="cf-resume-panel-icon">
          <BriefcaseBusiness size={22} />
        </div>

        <div>

          <h2>Job Description</h2>

          <p>
            Enter the job requirements to compare
            them with your resume.
          </p>

        </div>

      </div>

      {/* Optional Job Information */}

      <div className="cf-job-information-grid">

        <div className="cf-resume-form-group">

          <label htmlFor="resume-job-title">

            <BriefcaseBusiness size={16} />

            Job Title

            <span>Optional</span>

          </label>

          <input
            id="resume-job-title"
            type="text"
            value={jobTitle}
            maxLength={150}
            placeholder="e.g. Software Developer"
            onChange={(event) =>
              setJobTitle(event.target.value)
            }
          />

        </div>

        <div className="cf-resume-form-group">

          <label htmlFor="resume-company">

            <Building2 size={16} />

            Company

            <span>Optional</span>

          </label>

          <input
            id="resume-company"
            type="text"
            value={company}
            maxLength={150}
            placeholder="e.g. Microsoft"
            onChange={(event) =>
              setCompany(event.target.value)
            }
          />

        </div>

      </div>

      {/* Job Description Header */}

      <div className="cf-job-description-toolbar">

        <label htmlFor="resume-job-description">

          <FileText size={16} />

          Full Job Description

          <span className="cf-resume-required">*</span>

        </label>

        <button
          type="button"
          className="cf-job-clear-button"
          onClick={handleClear}
          disabled={!hasText}
        >

          <Trash2 size={15} />

          Clear

        </button>

      </div>

      {/* Job Description Input */}

      <div className="cf-job-textarea-wrapper">

        <textarea
          id="resume-job-description"
          className="cf-job-description-textarea"
          value={jobDescription}
          onChange={(event) =>
            setJobDescription(event.target.value)
          }
          maxLength={MAX_CHARACTERS}
          rows={14}
          aria-required="true"
          aria-invalid={hasText && !validation.valid}
          aria-describedby="job-description-validation"
          placeholder={`Paste the complete job description here...

For the best analysis, include:

• Job responsibilities
• Required qualifications
• Technical skills
• Preferred experience
• Education requirements
• Certifications`}
        />

      </div>

      {/* Word and Character Count */}

      <div className="cf-job-description-counter">

        <div className="cf-job-word-count">

          <FileText size={15} />

          <span>
            {wordCount.toLocaleString()} words
          </span>

        </div>

        <span>

          {characterCount.toLocaleString()} /{' '}

          {MAX_CHARACTERS.toLocaleString()} characters

        </span>

      </div>

      {/* Validation Feedback */}

      <div
        id="job-description-validation"
        aria-live="polite"
      >

        {hasText && !validation.valid && (

          <div className="cf-resume-error-message">

            <AlertCircle size={18} />

            <span>{validation.error}</span>

          </div>

        )}

        {validation.valid && (

          <div className="cf-job-validation-success">

            <CheckCircle2 size={18} />

            <span>
              Job description is ready for analysis.
            </span>

          </div>

        )}

      </div>

      {/* Helpful Instructions */}

      <div className="cf-job-description-tip">

        <ClipboardPaste size={20} />

        <div>

          <strong>
            Get more accurate results
          </strong>

          <p>
            Paste the complete job posting,
            including required skills, qualifications
            and responsibilities, rather than just
            the job title.
          </p>

        </div>

      </div>

      {/* Privacy Information */}

      <div className="cf-resume-privacy-note">

        <Info size={17} />

        <p>
          A minimum of 20 words is required
          to perform the resume compatibility
          analysis.
        </p>

      </div>

    </section>
  )

}

export default JobDescriptionInput
