
import {
  SlidersHorizontal,
  BriefcaseBusiness,
  Flag,
  Table2,
  LayoutGrid,
  CheckCircle2,
  ShieldCheck,
  RotateCcw,
  Info,
  AlertCircle,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

import {
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from '../utils/settingsUtils'

// ========================================
// VIEW OPTIONS
// ========================================

const APPLICATION_VIEWS = [
  {
    value: 'table',
    title: 'Table View',
    description:
      'Display applications in an organized table.',
    icon: Table2,
  },
  {
    value: 'card',
    title: 'Card View',
    description:
      'Display applications as individual visual cards.',
    icon: LayoutGrid,
  },
]

// ========================================
// VIEW PREVIEW COMPONENT
// ========================================

function ViewPreview({ view }) {

  if (view === 'table') {

    return (

      <div
        className="cf-preference-table-preview"
        aria-hidden="true"
      >

        <div className="cf-preview-table-header">

          <span />
          <span />
          <span />

        </div>

        {[1, 2, 3].map(row => (

          <div
            className="cf-preview-table-row"
            key={row}
          >

            <span />
            <span />
            <span />

          </div>

        ))}

      </div>

    )

  }

  return (

    <div
      className="cf-preference-card-preview"
      aria-hidden="true"
    >

      {[1, 2, 3, 4].map(card => (

        <div
          className="cf-preview-application-card"
          key={card}
        >

          <div className="cf-preview-card-avatar" />

          <span />

          <span />

          <div className="cf-preview-card-badge" />

        </div>

      ))}

    </div>

  )

}

// ========================================
// VIEW OPTION COMPONENT
// ========================================

function ViewOption({
  option,
  selected,
  onSelect,
}) {

  const Icon = option.icon

  return (

    <button
      type="button"
      className={`cf-preference-view-option ${
        selected ? 'selected' : ''
      }`}
      aria-pressed={selected}
      onClick={() => onSelect(option.value)}
    >

      <ViewPreview view={option.value} />

      <div className="cf-preference-view-details">

        <div className="cf-preference-view-title">

          <Icon size={19} />

          <strong>{option.title}</strong>

          {selected && (

            <CheckCircle2
              size={19}
              className="cf-theme-selected-icon"
            />

          )}

        </div>

        <p>{option.description}</p>

      </div>

    </button>

  )

}

// ========================================
// MAIN APPLICATION PREFERENCES
// ========================================

function ApplicationPreferences() {

  const {
    preferences,
    updatePreferences,
    resetSettingsSection,
    storageError,
  } = useSettings()

  // ========================================
  // RESET PREFERENCES
  // ========================================

  const handleReset = () => {

    const confirmed = window.confirm(
      'Restore the default application preferences? Existing applications will not be affected.'
    )

    if (!confirmed) {

      return

    }

    resetSettingsSection('preferences')

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <SlidersHorizontal size={24} />

        </div>

        <div>

          <h2>Application Preferences</h2>

          <p>
            Customize the default behavior of
            your job application tracker.
          </p>

        </div>

      </div>

      {/* Default Application Settings */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Default Application Settings</h3>

          <p>
            Choose the initial values for
            newly created applications.
          </p>

        </div>

        <div className="cf-settings-form-grid">

          {/* Default Status */}

          <div className="cf-settings-form-group">

            <label htmlFor="default-application-status">

              <BriefcaseBusiness size={17} />

              Default Application Status

            </label>

            <select
              id="default-application-status"
              className="cf-settings-select"
              value={preferences.defaultStatus}
              onChange={event => {

                updatePreferences({
                  defaultStatus: event.target.value,
                })

              }}
            >

              {STATUS_OPTIONS.map(status => (

                <option
                  key={status}
                  value={status}
                >

                  {status}

                </option>

              ))}

            </select>

            <p className="cf-settings-field-description">

              Initial status assigned to
              new job applications.

            </p>

          </div>

          {/* Default Priority */}

          <div className="cf-settings-form-group">

            <label htmlFor="default-application-priority">

              <Flag size={17} />

              Default Priority

            </label>

            <select
              id="default-application-priority"
              className="cf-settings-select"
              value={preferences.defaultPriority}
              onChange={event => {

                updatePreferences({
                  defaultPriority: event.target.value,
                })

              }}
            >

              {PRIORITY_OPTIONS.map(priority => (

                <option
                  key={priority}
                  value={priority}
                >

                  {priority}

                </option>

              ))}

            </select>

            <p className="cf-settings-field-description">

              Initial priority assigned to
              new job applications.

            </p>

          </div>

        </div>

      </div>

      {/* Default Application View */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Default Application View</h3>

          <p>
            Choose how your applications
            are displayed when opening
            the Applications page.
          </p>

        </div>

        <div className="cf-preference-view-grid">

          {APPLICATION_VIEWS.map(option => (

            <ViewOption
              key={option.value}
              option={option}
              selected={
                preferences.defaultView === option.value
              }
              onSelect={value => {

                updatePreferences({
                  defaultView: value,
                })

              }}
            />

          ))}

        </div>

      </div>

      {/* Safety Preferences */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Safety Preferences</h3>

          <p>
            Manage safeguards for application
            deletion.
          </p>

        </div>

        <div className="cf-settings-toggle-list">

          <div className="cf-settings-toggle-row">

            <div className="cf-settings-toggle-information">

              <div className="cf-settings-toggle-icon">

                <ShieldCheck size={22} />

              </div>

              <div>

                <h3>Confirm Before Deleting</h3>

                <p>
                  Ask for confirmation before
                  permanently deleting an
                  individual job application.
                </p>

              </div>

            </div>

            <button
              type="button"
              role="switch"
              aria-label="Confirm before deleting"
              aria-checked={
                preferences.confirmBeforeDelete
              }
              className={`cf-settings-toggle ${
                preferences.confirmBeforeDelete
                  ? 'enabled'
                  : ''
              }`}
              onClick={() => {

                updatePreferences({

                  confirmBeforeDelete:
                    !preferences.confirmBeforeDelete,

                })

              }}
            >

              <span className="cf-settings-toggle-thumb" />

            </button>

          </div>

        </div>

        {!preferences.confirmBeforeDelete && (

          <div
            className="cf-settings-warning-note"
            role="status"
          >

            <AlertCircle size={20} />

            <div>

              <strong>
                Delete confirmation is disabled
              </strong>

              <p>
                Individual applications may be
                permanently deleted without
                an additional confirmation.
              </p>

            </div>

          </div>

        )}

      </div>

      {/* Current Preferences Summary */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Current Preferences</h3>

          <p>
            Review your selected application defaults.
          </p>

        </div>

        <div className="cf-preferences-summary">

          <div className="cf-preference-summary-row">

            <span>Default Status</span>

            <strong>
              {preferences.defaultStatus}
            </strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Default Priority</span>

            <strong>
              {preferences.defaultPriority}
            </strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Default View</span>

            <strong>

              {preferences.defaultView === 'table'
                ? 'Table View'
                : 'Card View'}

            </strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Delete Confirmation</span>

            <strong>

              {preferences.confirmBeforeDelete
                ? 'Enabled'
                : 'Disabled'}

            </strong>

          </div>

        </div>

      </div>

      {/* Automatic Saving */}

      {storageError ? (

        <div
          className="cf-settings-error-message"
          role="alert"
        >

          <AlertCircle size={18} />

          {storageError}

        </div>

      ) : (

        <div className="cf-settings-info-note">

          <Info size={20} />

          <div>

            <strong>
              Preferences are saved automatically
            </strong>

            <p>
              Your default settings apply to
              future application actions once
              integrated. Existing application
              records remain unchanged.
            </p>

          </div>

        </div>

      )}

      {/* Reset Preferences */}

      <div className="cf-settings-reset-section">

        <div>

          <h3>Reset Application Preferences</h3>

          <p>
            Restore the original application
            defaults without modifying your
            saved applications.
          </p>

        </div>

        <button
          type="button"
          className="cf-settings-danger-outline-button"
          onClick={handleReset}
        >

          <RotateCcw size={16} />

          Reset Preferences

        </button>

      </div>

    </section>

  )

}

export default ApplicationPreferences
