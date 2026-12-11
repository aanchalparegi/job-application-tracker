
import { useState, useRef } from 'react'

import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react'

import {
  validateResumeFile,
  extractResumeText,
} from '../utils/resumeUtils'

// ========================================
// RESUME UPLOADER COMPONENT
// ========================================

function ResumeUploader({
  resume,
  onResumeUpload,
  onResumeRemove,
}) {

  const fileInputRef = useRef(null)
  const processingRef = useRef(false)

  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  // ========================================
  // PROCESS SELECTED FILE
  // ========================================

  const processFile = async (file) => {

    if (!file || processingRef.current) {
      return
    }

    setError('')

    const validation = validateResumeFile(file)

    if (!validation.valid) {
      setError(validation.error)
      return
    }

    processingRef.current = true
    setIsProcessing(true)
    setShowPreview(false)

    try {

      const extractedResume =
        await extractResumeText(file)

      onResumeUpload(extractedResume)

    } catch (error) {

      setError(
        error.message ||
        'Unable to process your resume.'
      )

    } finally {

      processingRef.current = false
      setIsProcessing(false)

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }

    }

  }

  // ========================================
  // FILE INPUT HANDLER
  // ========================================

  const handleFileChange = (event) => {

    const file = event.target.files?.[0]

    event.target.value = ''

    if (file) {
      processFile(file)
    }

  }

  // ========================================
  // DRAG AND DROP HANDLERS
  // ========================================

  const handleDragOver = (event) => {

    event.preventDefault()

    if (!isProcessing) {
      setIsDragging(true)
    }

  }

  const handleDragLeave = (event) => {

    event.preventDefault()

    if (!event.currentTarget.contains(
      event.relatedTarget
    )) {
      setIsDragging(false)
    }

  }

  const handleDrop = (event) => {

    event.preventDefault()

    setIsDragging(false)

    if (isProcessing) {
      return
    }

    const files = event.dataTransfer.files

    if (files.length > 1) {
      setError('Please upload one resume at a time.')
      return
    }

    const file = files[0]

    if (file) {
      processFile(file)
    }

  }

  // ========================================
  // REMOVE RESUME
  // ========================================

  const handleRemove = () => {

    if (isProcessing) {
      return
    }

    onResumeRemove()

    setError('')
    setShowPreview(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (
    <section className="cf-resume-upload-panel">

      {/* Panel Header */}

      <div className="cf-resume-panel-header">

        <div className="cf-resume-panel-icon">
          <FileText size={22} />
        </div>

        <div>

          <h2>Upload Your Resume</h2>

          <p>
            Upload your resume to begin the
            compatibility analysis.
          </p>

        </div>

      </div>

      {/* Hidden File Input */}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx"
        onChange={handleFileChange}
        disabled={isProcessing}
        hidden
      />

      {/* Processing State */}

      {isProcessing ? (

        <div
          className="cf-resume-processing"
          role="status"
          aria-live="polite"
        >

          <Loader2
            size={42}
            className="cf-resume-spinner"
          />

          <h3>Processing your resume...</h3>

          <p>
            Extracting and preparing your
            resume text.
          </p>

        </div>

      ) : resume ? (

        /* Successfully Uploaded Resume */

        <div className="cf-resume-upload-success">

          <div className="cf-resume-file-card">

            <div className="cf-resume-file-icon">
              <FileText size={28} />
            </div>

            <div className="cf-resume-file-info">

              <h3>{resume.fileName}</h3>

              <p>
                {resume.fileType} ·{' '}
                {resume.formattedSize}
              </p>

              <span className="cf-resume-success-label">

                <CheckCircle2 size={14} />

                Successfully processed

              </span>

            </div>

            <button
              type="button"
              className="cf-resume-remove-button"
              onClick={handleRemove}
              aria-label="Remove resume"
              title="Remove resume"
            >
              <Trash2 size={18} />
            </button>

          </div>

          {/* Resume Statistics */}

          <div className="cf-resume-file-stats">

            <div className="cf-resume-file-stat">

              <strong>
                {resume.wordCount.toLocaleString()}
              </strong>

              <span>Words</span>

            </div>

            <div className="cf-resume-file-stat">

              <strong>
                {resume.characterCount.toLocaleString()}
              </strong>

              <span>Characters</span>

            </div>

            {resume.pageCount !== null && (

              <div className="cf-resume-file-stat">

                <strong>{resume.pageCount}</strong>

                <span>Pages</span>

              </div>

            )}

          </div>

          {/* Resume Actions */}

          <div className="cf-resume-file-actions">

            <button
              type="button"
              className="cf-resume-preview-button"
              onClick={() =>
                setShowPreview(!showPreview)
              }
              aria-expanded={showPreview}
            >

              {showPreview ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}

              {showPreview
                ? 'Hide Preview'
                : 'Preview Extracted Text'}

            </button>

            <button
              type="button"
              className="cf-resume-replace-button"
              onClick={() =>
                fileInputRef.current?.click()
              }
            >

              <UploadCloud size={17} />

              Replace Resume

            </button>

          </div>

          {/* Extracted Resume Preview */}

          {showPreview && (

            <div className="cf-resume-text-preview">

              <h4>Extracted Resume Text</h4>

              <pre>{resume.text}</pre>

            </div>

          )}

        </div>

      ) : (

        /* Drag and Drop Upload Area */

        <div
          className={`cf-resume-dropzone ${
            isDragging
              ? 'cf-resume-dropzone-active'
              : ''
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >

          <div className="cf-resume-upload-icon">
            <UploadCloud size={42} />
          </div>

          <h3>Drag and drop your resume here</h3>

          <p>or browse files from your device</p>

          <button
            type="button"
            className="cf-resume-browse-button"
            onClick={() =>
              fileInputRef.current?.click()
            }
          >
            <UploadCloud size={17} />

            Browse Files

          </button>

          <span className="cf-resume-file-requirements">

            PDF or DOCX · Maximum 10 MB

          </span>

        </div>

      )}

      {/* Error Message */}

      {error && (

        <div
          className="cf-resume-error-message"
          role="alert"
        >

          <AlertCircle size={19} />

          <span>{error}</span>

        </div>

      )}

      {/* Privacy Information */}

      <div className="cf-resume-privacy-note">

        <ShieldCheck size={17} />

        <p>
          Resume text extraction takes place
          locally in your browser. Your file is
          not uploaded to an external server
          during this step.
        </p>

      </div>

    </section>
  )

}

export default ResumeUploader
