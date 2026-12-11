
import { useState, useRef } from 'react'

import {
  Sparkles,
  FileText,
  Brain,
  ShieldCheck,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Target,
  Lightbulb,
  Info,
} from 'lucide-react'

import ResumeUploader from '../components/ResumeUploader'
import JobDescriptionInput from '../components/JobDescriptionInput'
import ResumeAnalysisResults from '../components/ResumeAnalysisResults'

import {
  validateJobDescription,
} from '../utils/resumeUtils'

import {
  analyzeResume,
} from '../utils/resumeMatching'

import '../styles/ResumeLab.css'

// ========================================
// MAIN RESUME LAB PAGE
// ========================================

function ResumeLab() {

  // ========================================
  // STATE MANAGEMENT
  // ========================================

  const [resume, setResume] = useState(null)

  const [jobDescription, setJobDescription] =
    useState('')

  const [jobTitle, setJobTitle] = useState('')

  const [company, setCompany] = useState('')

  const [analysis, setAnalysis] = useState(null)

  const [error, setError] = useState('')

  const resultsRef = useRef(null)

  // ========================================
  // INPUT VALIDATION
  // ========================================

  const jobValidation =
    validateJobDescription(jobDescription)

  const hasResume =
    Boolean(resume?.text?.trim())

  const hasValidJobDescription =
    jobValidation.valid

  const canAnalyze =
    hasResume && hasValidJobDescription

  const hasInput = Boolean(
    resume ||
    jobDescription ||
    jobTitle ||
    company ||
    analysis
  )

  // ========================================
  // INVALIDATE PREVIOUS ANALYSIS
  // ========================================

  const clearPreviousAnalysis = () => {

    setAnalysis(null)

    setError('')

  }

  // ========================================
  // RESUME HANDLERS
  // ========================================

  const handleResumeUpload = (uploadedResume) => {

    setResume(uploadedResume)

    clearPreviousAnalysis()

  }

  const handleResumeRemove = () => {

    setResume(null)

    clearPreviousAnalysis()

  }

  // ========================================
  // JOB DESCRIPTION HANDLERS
  // ========================================

  const handleJobDescriptionChange = (value) => {

    setJobDescription(value)

    clearPreviousAnalysis()

  }

  const handleJobTitleChange = (value) => {

    setJobTitle(value)

    clearPreviousAnalysis()

  }

  const handleCompanyChange = (value) => {

    setCompany(value)

    clearPreviousAnalysis()

  }

  // ========================================
  // RUN RESUME ANALYSIS
  // ========================================

  const handleAnalyze = () => {

    setError('')

    if (!hasResume) {

      setError('Please upload your resume first.')

      return

    }

    if (!hasValidJobDescription) {

      setError(jobValidation.error)

      return

    }

    try {

      const result = analyzeResume(
        resume.text,
        jobDescription
      )

      setAnalysis(result)

      requestAnimationFrame(() => {

        resultsRef.current?.scrollIntoView({

          behavior: window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches
            ? 'auto'
            : 'smooth',

          block: 'start',

        })

      })

    } catch (error) {

      setAnalysis(null)

      setError(
        error.message ||
        'Unable to complete resume analysis.'
      )

    }

  }

  // ========================================
  // RESET RESUME LAB
  // ========================================

  const handleReset = () => {

    if (!hasInput) {
      return
    }

    const confirmed = window.confirm(
      'Clear your resume, job description and analysis results?'
    )

    if (!confirmed) {
      return
    }

    setResume(null)

    setJobDescription('')

    setJobTitle('')

    setCompany('')

    setAnalysis(null)

    setError('')

    setUploaderKey(previousKey => previousKey + 1)

  }

  const [uploaderKey, setUploaderKey] = useState(0)

  // ========================================
  // RENDER PAGE
  // ========================================

  return (

    <div className="cf-resume-lab-page">

      {/* Page Header */}

      <header className="cf-resume-lab-header">

        <div className="cf-resume-lab-heading">

          <div className="cf-resume-lab-heading-icon">

            <Sparkles size={30} />

          </div>

          <div>

            <h1>AI Resume Lab</h1>

            <p>
              Analyze your resume, discover skill
              gaps and tailor your qualifications
              to your next career opportunity.
            </p>

          </div>

        </div>

        <button
          type="button"
          className="cf-resume-reset-button"
          onClick={handleReset}
          disabled={!hasInput}
        >

          <RotateCcw size={17} />

          Reset Lab

        </button>

      </header>

      {/* Analysis Engine Information */}

      <div className="cf-resume-engine-banner">

        <div className="cf-resume-engine-icon">

          <Brain size={26} />

        </div>

        <div className="cf-resume-engine-content">

          <h3>Intelligent Resume Matching</h3>

          <p>
            Compare your resume against a job
            description using skill detection,
            keyword analysis and weighted
            compatibility scoring.
          </p>

        </div>

        <span className="cf-resume-engine-badge">

          <span className="cf-resume-engine-dot" />

          Local Analysis Engine v1.0

        </span>

      </div>

      {/* Feature Overview */}

      <div className="cf-resume-feature-grid">

        <div className="cf-resume-feature-card">

          <div className="cf-resume-feature-icon purple">

            <Target size={23} />

          </div>

          <div>

            <h3>Compatibility Score</h3>

            <p>
              Measure text-based alignment
              with job requirements.
            </p>

          </div>

        </div>

        <div className="cf-resume-feature-card">

          <div className="cf-resume-feature-icon blue">

            <Brain size={23} />

          </div>

          <div>

            <h3>Skills Gap Analysis</h3>

            <p>
              Discover matched and
              undetected job skills.
            </p>

          </div>

        </div>

        <div className="cf-resume-feature-card">

          <div className="cf-resume-feature-icon amber">

            <Lightbulb size={23} />

          </div>

          <div>

            <h3>Recommendations</h3>

            <p>
              Receive actionable resume
              improvement suggestions.
            </p>

          </div>

        </div>

        <div className="cf-resume-feature-card">

          <div className="cf-resume-feature-icon green">

            <ShieldCheck size={23} />

          </div>

          <div>

            <h3>Private Processing</h3>

            <p>
              Analyze your documents
              directly in your browser.
            </p>

          </div>

        </div>

      </div>

      {/* Analysis Workflow */}

      <div className="cf-resume-workflow">

        <div className="cf-resume-workflow-step">

          <span
            className={`cf-workflow-number ${
              hasResume ? 'completed' : 'active'
            }`}
          >

            {hasResume
              ? <CheckCircle2 size={20} />
              : '1'}

          </span>

          <div>

            <strong>Upload Resume</strong>

            <span>
              {hasResume
                ? 'Completed'
                : 'PDF or DOCX'}
            </span>

          </div>

        </div>

        <ArrowRight
          size={20}
          className="cf-workflow-arrow"
        />

        <div className="cf-resume-workflow-step">

          <span
            className={`cf-workflow-number ${
              hasValidJobDescription
                ? 'completed'
                : hasResume
                  ? 'active'
                  : ''
            }`}
          >

            {hasValidJobDescription
              ? <CheckCircle2 size={20} />
              : '2'}

          </span>

          <div>

            <strong>Job Description</strong>

            <span>
              {hasValidJobDescription
                ? 'Completed'
                : 'Enter job requirements'}
            </span>

          </div>

        </div>

        <ArrowRight
          size={20}
          className="cf-workflow-arrow"
        />

        <div className="cf-resume-workflow-step">

          <span
            className={`cf-workflow-number ${
              analysis
                ? 'completed'
                : canAnalyze
                  ? 'active'
                  : ''
            }`}
          >

            {analysis
              ? <CheckCircle2 size={20} />
              : '3'}

          </span>

          <div>

            <strong>Analyze Resume</strong>

            <span>
              {analysis
                ? 'Completed'
                : 'Generate results'}
            </span>

          </div>

        </div>

      </div>

      {/* Resume and Job Description Inputs */}

      <div className="cf-resume-input-grid">

        <ResumeUploader
          key={uploaderKey}
          resume={resume}
          onResumeUpload={handleResumeUpload}
          onResumeRemove={handleResumeRemove}
        />

        <JobDescriptionInput
          jobDescription={jobDescription}
          setJobDescription={handleJobDescriptionChange}
          jobTitle={jobTitle}
          setJobTitle={handleJobTitleChange}
          company={company}
          setCompany={handleCompanyChange}
        />

      </div>

      {/* Analysis Action Panel */}

      <section className="cf-resume-analyze-panel">

        <div className="cf-resume-analyze-info">

          <div className="cf-resume-analyze-icon">

            <Sparkles size={26} />

          </div>

          <div>

            <h3>
              Ready to analyze your resume?
            </h3>

            <p>
              {canAnalyze
                ? 'Your resume and job description are ready.'
                : 'Complete both sections to enable resume analysis.'}
            </p>

          </div>

        </div>

        <button
          type="button"
          className="cf-resume-analyze-button"
          onClick={handleAnalyze}
          disabled={!canAnalyze}
        >

          <Sparkles size={20} />

          {analysis
            ? 'Analyze Again'
            : 'Analyze Resume'}

          <ArrowRight size={18} />

        </button>

      </section>

      {/* Analysis Error */}

      {error && (

        <div
          className="cf-resume-error-message"
          role="alert"
        >

          <AlertCircle size={20} />

          <span>{error}</span>

        </div>

      )}

      {/* Analysis Results */}

      <div
        ref={resultsRef}
        className="cf-resume-results-container"
      >

        <ResumeAnalysisResults
          analysis={analysis}
          resume={resume}
          jobTitle={jobTitle}
          company={company}
        />

      </div>

      {/* Analysis Limitations */}

      <div className="cf-resume-limitations">

        <Info size={20} />

        <div>

          <strong>
            About the analysis engine
          </strong>

          <p>
            This version uses a local rule-based
            matching algorithm with skill
            recognition and keyword coverage.
            It does not use a trained AI model
            or an external AI service.
          </p>

          <p>
            Results are intended to support
            your own review of job requirements
            and should not be treated as
            official ATS scores.
          </p>

        </div>

      </div>

      {/* Page Footer */}

      <footer className="cf-resume-lab-footer">

        <ShieldCheck size={17} />

        <span>
          CareerFlow AI Resume Lab ·
          Private browser-based processing
        </span>

      </footer>

    </div>

  )

}

export default ResumeLab
