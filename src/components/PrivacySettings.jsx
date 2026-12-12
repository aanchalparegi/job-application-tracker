
import { useState } from 'react'

import {
  ShieldCheck,
  Shield,
  Lock,
  Database,
  FileText,
  BriefcaseBusiness,
  CalendarDays,
  User,
  Trash2,
  RotateCcw,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Info,
  Server,
  Eye,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

import {
  useApplications,
} from '../context/ApplicationContext'

import {
  useEvents,
} from '../context/EventContext'

import {
  restoreWorkspaceData,
  createDefaultSettings,
} from '../utils/settingsUtils'

// ========================================
// PRIVACY FEATURES
// ========================================

const PRIVACY_FEATURES = [
  {
    title: 'Local Data Storage',
    description:
      'Your applications, events and preferences are stored in your browser.',
    icon: Database,
  },
  {
    title: 'Private Resume Processing',
    description:
      'Resume documents are processed locally without being uploaded to an external server.',
    icon: FileText,
  },
  {
    title: 'No External AI Requests',
    description:
      'The current resume matching engine runs locally without sending your resume to an external AI service.',
    icon: ShieldCheck,
  },
  {
    title: 'No Cloud Synchronization',
    description:
      'Your workspace data is not currently synchronized with a remote database.',
    icon: Server,
  },
  {
    title: 'User-Controlled Data',
    description:
      'You can export your saved workspace information and manage your personal data.',
    icon: Lock,
  },
]

// ========================================
// PRIVACY FEATURE COMPONENT
// ========================================

function PrivacyFeature({
  title,
  description,
  icon: Icon,
}) {

  return (

    <div className="cf-privacy-feature">

      <div className="cf-privacy-feature-icon">

        <Icon size={22} />

      </div>

      <div className="cf-privacy-feature-content">

        <h3>{title}</h3>

        <p>{description}</p>

      </div>

      <CheckCircle2
        size={20}
        className="cf-privacy-check-icon"
      />

    </div>

  )

}

// ========================================
// DATA CONTROL COMPONENT
// ========================================

function DataControl({
  title,
  description,
  icon: Icon,
  buttonLabel,
  onClick,
  disabled = false,
}) {

  return (

    <div className="cf-privacy-data-control">

      <div className="cf-privacy-data-icon">

        <Icon size={22} />

      </div>

      <div className="cf-privacy-data-content">

        <h3>{title}</h3>

        <p>{description}</p>

      </div>

      <button
        type="button"
        className="cf-settings-danger-outline-button"
        onClick={onClick}
        disabled={disabled}
      >

        <Trash2 size={16} />

        {buttonLabel}

      </button>

    </div>

  )

}

// ========================================
// MAIN PRIVACY SETTINGS
// ========================================

function PrivacySettings() {

  const {
    settings,
    restoreSettings,
    storageError,
  } = useSettings()

  const {
    applications,
    setApplications,
  } = useApplications()

  const {
    events,
    setEvents,
  } = useEvents()

  // ========================================
  // STATE MANAGEMENT
  // ========================================

  const [successMessage, setSuccessMessage] =
    useState('')

  const [errorMessage, setErrorMessage] =
    useState('')

  const [
    showResetConfirmation,
    setShowResetConfirmation,
  ] = useState(false)

  const [confirmationText, setConfirmationText] =
    useState('')

  // ========================================
  // CLEAR STATUS MESSAGES
  // ========================================

  const clearMessages = () => {

    setSuccessMessage('')

    setErrorMessage('')

  }

  // ========================================
  // APPLY WORKSPACE CHANGES
  // ========================================

  const applyWorkspaceChanges = (
    nextData,
    successText
  ) => {

    clearMessages()

    try {

      // Verify context functions

      if (
        typeof setApplications !== 'function' ||
        typeof setEvents !== 'function' ||
        typeof restoreSettings !== 'function'
      ) {

        throw new Error(
          'Workspace management is not configured correctly.'
        )

      }

      // Validate and persist workspace changes

      const savedData = restoreWorkspaceData(
        nextData
      )

      // Synchronize application context

      setApplications(
        savedData.applications
      )

      // Synchronize calendar context

      setEvents(
        savedData.events
      )

      // Synchronize settings context

      restoreSettings(
        savedData.settings
      )

      // Display success message

      setSuccessMessage(successText)

      return true

    } catch (error) {

      console.error(
        'Workspace management error:',
        error
      )

      setErrorMessage(

        error.message ||

        'Unable to save workspace changes.'

      )

      return false

    }

  }

  // ========================================
  // DELETE ALL APPLICATIONS
  // ========================================

  const handleDeleteApplications = () => {

    clearMessages()

    if (applications.length === 0) {

      return

    }

    const confirmed = window.confirm(

      `Permanently delete all ${applications.length} ` +

      'job applications?\n\n' +

      'Calendar events will remain, but their ' +

      'application links will be removed.\n\n' +

      'Export a backup before continuing. ' +

      'This action cannot be undone directly.'

    )

    if (!confirmed) {

      return

    }

    // Preserve calendar events and remove links

    const updatedEvents = events.map(event => ({

      ...event,

      applicationId: '',

    }))

    applyWorkspaceChanges(

      {

        applications: [],

        events: updatedEvents,

        settings,

      },

      'All job applications have been removed. ' +

      'Calendar events have been preserved.'

    )

  }

  // ========================================
  // DELETE ALL CALENDAR EVENTS
  // ========================================

  const handleDeleteEvents = () => {

    clearMessages()

    if (events.length === 0) {

      return

    }

    const confirmed = window.confirm(

      `Permanently delete all ${events.length} ` +

      'calendar events and reminders?\n\n' +

      'Your job applications and settings ' +

      'will remain unchanged.\n\n' +

      'Export a backup before continuing.'

    )

    if (!confirmed) {

      return

    }

    applyWorkspaceChanges(

      {

        applications,

        events: [],

        settings,

      },

      'All calendar events and reminders ' +

      'have been removed.'

    )

  }

  // ========================================
  // CLEAR PERSONAL PROFILE
  // ========================================

  const handleClearProfile = () => {

    clearMessages()

    const confirmed = window.confirm(

      'Remove your personal profile information?\n\n' +

      'Your applications, calendar events and ' +

      'other preferences will remain unchanged.'

    )

    if (!confirmed) {

      return

    }

    const defaultSettings =
      createDefaultSettings()

    const updatedSettings = {

      ...settings,

      profile: defaultSettings.profile,

    }

    applyWorkspaceChanges(

      {

        applications,

        events,

        settings: updatedSettings,

      },

      'Personal profile information has been cleared.'

    )

  }

  // ========================================
  // RESET SETTINGS
  // ========================================

  const handleResetSettings = () => {

    clearMessages()

    const confirmed = window.confirm(

      'Reset all settings to their default values?\n\n' +

      'This includes your profile, appearance, ' +

      'notification and application preferences.\n\n' +

      'Your applications and calendar events ' +

      'will not be deleted.'

    )

    if (!confirmed) {

      return

    }

    applyWorkspaceChanges(

      {

        applications,

        events,

        settings: createDefaultSettings(),

      },

      'Settings have been restored to their default values.'

    )

  }

  // ========================================
  // OPEN WORKSPACE RESET CONFIRMATION
  // ========================================

  const handleOpenReset = () => {

    clearMessages()

    setConfirmationText('')

    setShowResetConfirmation(true)

  }

  // ========================================
  // CANCEL WORKSPACE RESET
  // ========================================

  const handleCancelReset = () => {

    setConfirmationText('')

    setShowResetConfirmation(false)

  }

  // ========================================
  // COMPLETE WORKSPACE RESET
  // ========================================

  const handleCompleteReset = () => {

    if (confirmationText !== 'DELETE') {

      return

    }

    clearMessages()

    const resetSuccessful = applyWorkspaceChanges(

      {

        applications: [],

        events: [],

        settings: createDefaultSettings(),

      },

      'Your CareerFlow workspace has been reset successfully.'

    )

    if (resetSuccessful) {

      setConfirmationText('')

      setShowResetConfirmation(false)

    }

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <ShieldCheck size={24} />

        </div>

        <div>

          <h2>Privacy & Security</h2>

          <p>
            Understand and manage how your
            personal information is handled.
          </p>

        </div>

      </div>

      {/* Privacy Overview */}

      <div className="cf-privacy-overview">

        <div className="cf-privacy-overview-icon">

          <ShieldCheck size={32} />

        </div>

        <div>

          <h3>Local-First Privacy</h3>

          <p>
            CareerFlow AI currently processes
            and stores workspace information
            locally in your browser.
          </p>

        </div>

      </div>

      {/* Privacy Features */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>How Your Data Is Handled</h3>

          <p>
            Understand the privacy features
            of the current application.
          </p>

        </div>

        <div className="cf-privacy-features-list">

          {PRIVACY_FEATURES.map(feature => (

            <PrivacyFeature
              key={feature.title}
              {...feature}
            />

          ))}

        </div>

      </div>

      {/* Privacy Limitations */}

      <div className="cf-settings-warning-note">

        <Eye size={21} />

        <div>

          <strong>Browser storage limitations</strong>

          <p>
            Local storage is not encrypted by
            CareerFlow AI. Anyone with access
            to your browser profile may be
            able to access your saved data.
            Clearing browser data may also
            remove your workspace.
          </p>

        </div>

      </div>

      {/* Individual Data Controls */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Manage Personal Data</h3>

          <p>
            Remove specific categories of
            information from your workspace.
          </p>

        </div>

        <div className="cf-privacy-data-controls">

          <DataControl
            title="Delete All Applications"
            description={`Remove all ${applications.length} saved job applications while preserving calendar events.`}
            icon={BriefcaseBusiness}
            buttonLabel="Delete Applications"
            onClick={handleDeleteApplications}
            disabled={applications.length === 0}
          />

          <DataControl
            title="Delete All Calendar Events"
            description={`Remove all ${events.length} calendar events and associated reminders.`}
            icon={CalendarDays}
            buttonLabel="Delete Events"
            onClick={handleDeleteEvents}
            disabled={events.length === 0}
          />

          <DataControl
            title="Clear Personal Profile"
            description="Remove your name, email, location and other profile information."
            icon={User}
            buttonLabel="Clear Profile"
            onClick={handleClearProfile}
          />

        </div>

      </div>

      {/* Reset Settings */}

      <div className="cf-settings-reset-section">

        <div>

          <h3>Reset All Settings</h3>

          <p>
            Restore your profile, appearance,
            notification and application
            preferences to their defaults.
          </p>

        </div>

        <button
          type="button"
          className="cf-settings-danger-outline-button"
          onClick={handleResetSettings}
        >

          <RotateCcw size={16} />

          Reset Settings

        </button>

      </div>

      {/* Danger Zone */}

      <div className="cf-privacy-danger-zone">

        <div className="cf-danger-zone-header">

          <AlertTriangle size={25} />

          <div>

            <h3>Danger Zone</h3>

            <p>
              Permanent workspace deletion.
            </p>

          </div>

        </div>

        <div className="cf-danger-zone-content">

          <h3>Reset Entire Workspace</h3>

          <p>
            Delete all job applications,
            calendar events, profile
            information and saved preferences.
          </p>

          <div className="cf-danger-zone-details">

            <span>

              <BriefcaseBusiness size={16} />

              {applications.length} applications

            </span>

            <span>

              <CalendarDays size={16} />

              {events.length} calendar events

            </span>

            <span>

              <User size={16} />

              Personal profile

            </span>

            <span>

              <RotateCcw size={16} />

              All preferences

            </span>

          </div>

          <p className="cf-danger-zone-warning">

            This action cannot be undone
            directly through the application.
            Export a backup before continuing.

          </p>

          {!showResetConfirmation && (

            <button
              type="button"
              className="cf-settings-danger-button"
              onClick={handleOpenReset}
            >

              <Trash2 size={17} />

              Reset Entire Workspace

            </button>

          )}

        </div>

        {/* Typed Confirmation */}

        {showResetConfirmation && (

          <div className="cf-danger-confirmation">

            <div className="cf-danger-confirmation-heading">

              <AlertTriangle size={22} />

              <h3>Confirm Workspace Reset</h3>

            </div>

            <p>

              To confirm that you understand
              this action is permanent, type
              {' '}

              <strong>DELETE</strong>

              {' '}below.

            </p>

            <div className="cf-settings-form-group">

              <label htmlFor="workspace-reset-confirmation">

                Confirmation

              </label>

              <input
                id="workspace-reset-confirmation"
                type="text"
                value={confirmationText}
                onChange={event =>
                  setConfirmationText(
                    event.target.value
                  )
                }
                placeholder="Type DELETE"
                autoComplete="off"
                autoFocus
              />

            </div>

            <div className="cf-settings-form-actions">

              <button
                type="button"
                className="cf-settings-secondary-button"
                onClick={handleCancelReset}
              >

                Cancel

              </button>

              <button
                type="button"
                className="cf-settings-danger-button"
                disabled={
                  confirmationText !== 'DELETE'
                }
                onClick={handleCompleteReset}
              >

                <Trash2 size={17} />

                Permanently Reset Workspace

              </button>

            </div>

          </div>

        )}

      </div>

      {/* Success Message */}

      {successMessage && !storageError && (

        <div
          className="cf-settings-success-message"
          role="status"
        >

          <CheckCircle2 size={19} />

          {successMessage}

        </div>

      )}

      {/* Error Message */}

      {(errorMessage || storageError) && (

        <div
          className="cf-settings-error-message"
          role="alert"
        >

          <AlertCircle size={19} />

          {errorMessage || storageError}

        </div>

      )}

      {/* Future Security Features */}

      <div className="cf-settings-info-note">

        <Shield size={21} />

        <div>

          <strong>Future security improvements</strong>

          <p>
            Account authentication, protected
            backend APIs and user-specific
            database access are planned for
            later development phases.
          </p>

        </div>

      </div>

      {/* Backup Recommendation */}

      <div className="cf-settings-info-note">

        <Info size={21} />

        <div>

          <strong>Backup recommendation</strong>

          <p>
            Visit Data & Backup to export
            your workspace before performing
            permanent deletion actions.
            Previously downloaded backup files
            are not removed by a workspace reset.
          </p>

        </div>

      </div>

    </section>

  )

}

export default PrivacySettings
