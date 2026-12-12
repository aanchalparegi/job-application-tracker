
import { useState } from 'react'
import { X, Save } from 'lucide-react'
import '../styles/Applications.css'
import { useSettings } from '../context/SettingsContext'

function ApplicationForm({ application, onSave, onClose }) {
    const { preferences } = useSettings()
    const [formData, setFormData] = useState({
    jobTitle: application?.jobTitle || '',
    company: application?.company || '',
   status: application?.status || preferences.defaultStatus,
   priority: application?.priority || preferences.defaultPriority,
    applicationDate: application?.applicationDate || '',
    location: application?.location || '',
    salary: application?.salary || '',
    employmentType: application?.employmentType || 'Full-time',
    jobUrl: application?.jobUrl || '',
    notes: application?.notes || '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.jobTitle.trim() || !formData.company.trim()) {
      alert('Please enter both job title and company.')
      return
    }

    onSave({
      ...formData,
      jobTitle: formData.jobTitle.trim(),
      company: formData.company.trim(),
    })
  }

  return (
    <div className="cf-modal-overlay">
      <div
        className="cf-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-form-title"
      >

        <div className="cf-modal-header">
          <div>
            <h2 id="application-form-title">
              {application ? 'Edit Application' : 'New Application'}
            </h2>

            <p>Enter your job application details.</p>
          </div>

          <button
            type="button"
            className="cf-icon-button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="cf-modal-body">

            <div className="cf-form-grid">

              <div className="cf-form-group">
                <label htmlFor="jobTitle">Job Title *</label>
                <input
                  id="jobTitle"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Software Developer"
                  required
                  autoFocus
                />
              </div>

              <div className="cf-form-group">
                <label htmlFor="company">Company *</label>
                <input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Microsoft"
                  required
                />
              </div>

              <div className="cf-form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
              </div>

              <div className="cf-form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>

              <div className="cf-form-group">
                <label htmlFor="applicationDate">
                  Application Date *
                </label>

                <input
                  id="applicationDate"
                  type="date"
                  name="applicationDate"
                  value={formData.applicationDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="cf-form-group">
                <label htmlFor="location">Job Location</label>
                <input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Toronto, ON"
                />
              </div>

              <div className="cf-form-group">
                <label htmlFor="salary">Salary Range</label>
                <input
                  id="salary"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. $60,000 - $80,000 CAD"
                />
              </div>

              <div className="cf-form-group">
                <label htmlFor="employmentType">
                  Employment Type
                </label>

                <select
                  id="employmentType"
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                  <option>Temporary</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="cf-form-group cf-full-width">
                <label htmlFor="jobUrl">Job Posting URL</label>
                <input
                  id="jobUrl"
                  type="url"
                  name="jobUrl"
                  value={formData.jobUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="cf-form-group cf-full-width">
                <label htmlFor="notes">Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Interview details, recruiter information, follow-ups..."
                  rows={4}
                />
              </div>

            </div>
          </div>

          <div className="cf-modal-footer">

            <button
              type="button"
              className="cf-secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="cf-primary-button"
            >
              <Save size={17} />
              {application ? 'Save Changes' : 'Add Application'}
            </button>

          </div>

        </form>
      </div>
    </div>
  )
}

export default ApplicationForm
