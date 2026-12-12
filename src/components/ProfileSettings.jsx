
import { useState, useEffect } from 'react'

import {
  User,
  Mail,
  BriefcaseBusiness,
  MapPin,
  Target,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

import {
  getProfileInitials,
} from '../utils/settingsUtils'

// ========================================
// PROFILE SETTINGS COMPONENT
// ========================================

function ProfileSettings() {

  const {
    profile,
    updateProfile,
    resetSettingsSection,
    storageError,
  } = useSettings()

  // ========================================
  // STATE MANAGEMENT
  // ========================================

  const [formData, setFormData] = useState({
    ...profile,
  })

  const [errors, setErrors] = useState({})

  const [successMessage, setSuccessMessage] =
    useState('')

  // ========================================
  // SYNCHRONIZE PROFILE
  // ========================================

  useEffect(() => {

    setFormData({ ...profile })

  }, [profile])

  // ========================================
  // DERIVED VALUES
  // ========================================

  const initials = getProfileInitials(
    formData.fullName
  )

  const hasChanges = Object.keys(profile).some(
    key => formData[key] !== profile[key]
  )

  // ========================================
  // HANDLE FORM INPUT
  // ========================================

  const handleChange = (event) => {

    const { name, value } = event.target

    setFormData(previousData => ({

      ...previousData,

      [name]: value,

    }))

    setErrors(previousErrors => ({

      ...previousErrors,

      [name]: undefined,

    }))

    setSuccessMessage('')

  }

  // ========================================
  // SAVE PROFILE
  // ========================================

  const handleSubmit = (event) => {

    event.preventDefault()

    setSuccessMessage('')

    const result = updateProfile(formData)

    if (!result.valid) {

      setErrors(result.errors)

      return

    }

    setErrors({})

    setSuccessMessage('Profile updated successfully.')

  }

  // ========================================
  // DISCARD UNSAVED CHANGES
  // ========================================

  const handleDiscard = () => {

    setFormData({ ...profile })

    setErrors({})

    setSuccessMessage('')

  }

  // ========================================
  // RESET PROFILE
  // ========================================

  const handleReset = () => {

    const confirmed = window.confirm(
      'Reset all personal profile information? Your applications and calendar events will not be affected.'
    )

    if (!confirmed) {

      return

    }

    resetSettingsSection('profile')

    setErrors({})

    setSuccessMessage('Profile has been reset.')

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <User size={24} />

        </div>

        <div>

          <h2>Personal Profile</h2>

          <p>
            Manage your personal information
            and professional identity.
          </p>

        </div>

      </div>

      {/* Profile Avatar */}

      <div className="cf-profile-avatar-section">

        <div className="cf-profile-avatar">

          {initials}

        </div>

        <div className="cf-profile-avatar-info">

          <h3>
            {formData.fullName.trim() ||
              'CareerFlow User'}
          </h3>

          <p>
            {formData.professionalTitle.trim() ||
              'Job Seeker'}
          </p>

          <span className="cf-profile-account-label">

            <ShieldCheck size={14} />

            Local Profile

          </span>

        </div>

      </div>

      {/* Profile Form */}

      <form
        className="cf-profile-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="cf-settings-form-grid">

          {/* Full Name */}

          <div className="cf-settings-form-group">

            <label htmlFor="profile-full-name">

              <User size={16} />

              Full Name

            </label>

            <input
              id="profile-full-name"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              maxLength={100}
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName
                  ? 'profile-name-error'
                  : undefined
              }
            />

            {errors.fullName && (

              <span
                id="profile-name-error"
                className="cf-settings-field-error"
              >

                {errors.fullName}

              </span>

            )}

          </div>

          {/* Email Address */}

          <div className="cf-settings-form-group">

            <label htmlFor="profile-email">

              <Mail size={16} />

              Email Address

            </label>

            <input
              id="profile-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              maxLength={254}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email
                  ? 'profile-email-error'
                  : undefined
              }
            />

            {errors.email && (

              <span
                id="profile-email-error"
                className="cf-settings-field-error"
              >

                {errors.email}

              </span>

            )}

          </div>

          {/* Professional Title */}

          <div className="cf-settings-form-group">

            <label htmlFor="profile-professional-title">

              <BriefcaseBusiness size={16} />

              Professional Title

            </label>

            <input
              id="profile-professional-title"
              type="text"
              name="professionalTitle"
              value={formData.professionalTitle}
              onChange={handleChange}
              placeholder="e.g. Software Developer"
              maxLength={150}
              autoComplete="organization-title"
            />

          </div>

          {/* Location */}

          <div className="cf-settings-form-group">

            <label htmlFor="profile-location">

              <MapPin size={16} />

              Location

            </label>

            <input
              id="profile-location"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Toronto, Ontario"
              maxLength={150}
            />

          </div>

          {/* Career Objective */}

          <div
            className="cf-settings-form-group cf-settings-full-width"
          >

            <label htmlFor="profile-career-objective">

              <Target size={16} />

              Career Objective

            </label>

            <textarea
              id="profile-career-objective"
              name="careerObjective"
              value={formData.careerObjective}
              onChange={handleChange}
              placeholder="Describe your career goals, interests and professional aspirations..."
              rows={5}
              maxLength={1000}
              aria-invalid={
                Boolean(errors.careerObjective)
              }
              aria-describedby="profile-objective-count"
            />

            <div
              id="profile-objective-count"
              className="cf-settings-character-count"
            >

              {formData.careerObjective.length}
              {' / 1000 characters'}

            </div>

            {errors.careerObjective && (

              <span className="cf-settings-field-error">

                {errors.careerObjective}

              </span>

            )}

          </div>

        </div>

        {/* Unsaved Changes Indicator */}

        {hasChanges && (

          <div
            className="cf-settings-unsaved-message"
            role="status"
          >

            <AlertCircle size={17} />

            You have unsaved changes.

          </div>

        )}

        {/* Success Message */}

        {successMessage && !storageError && (

          <div
            className="cf-settings-success-message"
            role="status"
          >

            <CheckCircle2 size={18} />

            {successMessage}

          </div>

        )}

        {/* Storage Error */}

        {storageError && (

          <div
            className="cf-settings-error-message"
            role="alert"
          >

            <AlertCircle size={18} />

            {storageError}

          </div>

        )}

        {/* Form Actions */}

        <div className="cf-settings-form-actions">

          <button
            type="button"
            className="cf-settings-secondary-button"
            onClick={handleDiscard}
            disabled={!hasChanges}
          >

            Discard Changes

          </button>

          <button
            type="submit"
            className="cf-settings-primary-button"
            disabled={!hasChanges}
          >

            <Save size={17} />

            Save Changes

          </button>

        </div>

      </form>

      {/* Privacy Information */}

      <div className="cf-settings-info-note">

        <ShieldCheck size={20} />

        <div>

          <strong>Your profile stays on this device</strong>

          <p>
            Your personal information is stored
            in your browser. It is not sent to
            an external server or used to create
            an online account.
          </p>

        </div>

      </div>

      {/* Reset Profile */}

      <div className="cf-settings-reset-section">

        <div>

          <h3>Reset Profile</h3>

          <p>
            Remove your saved personal information
            without affecting your job applications
            or calendar events.
          </p>

        </div>

        <button
          type="button"
          className="cf-settings-danger-outline-button"
          onClick={handleReset}
        >

          <RotateCcw size={16} />

          Reset Profile

        </button>

      </div>

    </section>

  )

}

export default ProfileSettings
