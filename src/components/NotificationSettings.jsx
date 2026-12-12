
import {
  Bell,
  BellOff,
  CalendarDays,
  Clock,
  AlertCircle,
  ClipboardCheck,
  RotateCcw,
  Info,
  ShieldCheck,
  Mail,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

import {
  REMINDER_OPTIONS,
} from '../utils/settingsUtils'

// ========================================
// NOTIFICATION TYPES
// ========================================

const NOTIFICATION_TYPES = [
  {
    key: 'interviewReminders',
    title: 'Interview Reminders',
    description:
      'Receive reminders for upcoming job interviews.',
    icon: CalendarDays,
    color: '#6366f1',
    background: '#eef2ff',
  },
  {
    key: 'followUpReminders',
    title: 'Follow-up Reminders',
    description:
      'Remember to follow up with recruiters and employers.',
    icon: Clock,
    color: '#d97706',
    background: '#fffbeb',
  },
  {
    key: 'deadlineReminders',
    title: 'Application Deadline Reminders',
    description:
      'Keep track of approaching application deadlines.',
    icon: AlertCircle,
    color: '#dc2626',
    background: '#fef2f2',
  },
  {
    key: 'assessmentReminders',
    title: 'Assessment Reminders',
    description:
      'Stay prepared for technical tests and assessments.',
    icon: ClipboardCheck,
    color: '#16a34a',
    background: '#f0fdf4',
  },
]

// ========================================
// NOTIFICATION TOGGLE
// ========================================

function NotificationToggle({
  title,
  description,
  icon: Icon,
  color,
  background,
  checked,
  disabled = false,
  onChange,
}) {

  return (

    <div
      className={`cf-settings-toggle-row ${
        disabled ? 'disabled' : ''
      }`}
    >

      <div className="cf-settings-toggle-information">

        <div
          className="cf-settings-toggle-icon"
          style={{
            color,
            background,
          }}
        >

          <Icon size={21} />

        </div>

        <div>

          <h3>{title}</h3>

          <p>{description}</p>

        </div>

      </div>

      <button
        type="button"
        role="switch"
        aria-label={title}
        aria-checked={checked}
        disabled={disabled}
        className={`cf-settings-toggle ${
          checked ? 'enabled' : ''
        }`}
        onClick={() => onChange(!checked)}
      >

        <span className="cf-settings-toggle-thumb" />

      </button>

    </div>

  )

}

// ========================================
// MAIN NOTIFICATION SETTINGS
// ========================================

function NotificationSettings() {

  const {
    notifications,
    updateNotifications,
    resetSettingsSection,
    storageError,
  } = useSettings()

  // ========================================
  // DERIVED VALUES
  // ========================================

  const enabledCount =
    NOTIFICATION_TYPES.filter(
      item => notifications[item.key]
    ).length

  const reminderLabel =
    REMINDER_OPTIONS.find(
      option =>
        option.value === notifications.reminderDays
    )?.label || '1 day before'

  // ========================================
  // RESET NOTIFICATION SETTINGS
  // ========================================

  const handleReset = () => {

    const confirmed = window.confirm(
      'Restore the default notification preferences?'
    )

    if (!confirmed) {

      return

    }

    resetSettingsSection('notifications')

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <Bell size={24} />

        </div>

        <div>

          <h2>Notifications & Reminders</h2>

          <p>
            Manage your career reminders
            and notification preferences.
          </p>

        </div>

      </div>

      {/* Notification Overview */}

      <div className="cf-notification-overview">

        <div className="cf-notification-overview-icon">

          {notifications.enabled

            ? <Bell size={27} />

            : <BellOff size={27} />

          }

        </div>

        <div className="cf-notification-overview-content">

          <h3>

            {notifications.enabled

              ? 'Notifications Enabled'

              : 'Notifications Disabled'}

          </h3>

          <p>

            {notifications.enabled

              ? `${enabledCount} of ${NOTIFICATION_TYPES.length} reminder categories enabled.`

              : 'Your reminder preferences are currently paused.'}

          </p>

        </div>

        <span
          className={`cf-notification-status ${
            notifications.enabled
              ? 'active'
              : 'inactive'
          }`}
        >

          {notifications.enabled
            ? 'Active'
            : 'Paused'}

        </span>

      </div>

      {/* Master Notification Control */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>General Notifications</h3>

          <p>
            Control all in-app career reminders.
          </p>

        </div>

        <div className="cf-settings-toggle-list">

          <NotificationToggle
            title="Enable Notifications"
            description="Allow CareerFlow AI to display in-app career reminders."
            icon={Bell}
            color="#6366f1"
            background="#eef2ff"
            checked={notifications.enabled}
            onChange={value => {

              updateNotifications({
                enabled: value,
              })

            }}
          />

        </div>

      </div>

      {/* Individual Notification Categories */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Reminder Categories</h3>

          <p>
            Choose which types of career
            reminders you want to receive.
          </p>

        </div>

        <div className="cf-settings-toggle-list">

          {NOTIFICATION_TYPES.map(item => (

            <NotificationToggle
              key={item.key}
              title={item.title}
              description={item.description}
              icon={item.icon}
              color={item.color}
              background={item.background}
              checked={notifications[item.key]}
              disabled={!notifications.enabled}
              onChange={value => {

                updateNotifications({
                  [item.key]: value,
                })

              }}
            />

          ))}

        </div>

      </div>

      {/* Reminder Timing */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Reminder Timing</h3>

          <p>
            Choose how far in advance
            reminders should appear.
          </p>

        </div>

        <div className="cf-reminder-timing-card">

          <div className="cf-reminder-timing-icon">

            <Clock size={24} />

          </div>

          <div className="cf-reminder-timing-content">

            <label htmlFor="reminder-period">

              Remind Me

            </label>

            <p>
              Applies to enabled reminder categories.
            </p>

          </div>

          <select
            id="reminder-period"
            className="cf-settings-select"
            value={notifications.reminderDays}
            disabled={!notifications.enabled}
            onChange={event => {

              updateNotifications({
                reminderDays:
                  Number(event.target.value),
              })

            }}
          >

            {REMINDER_OPTIONS.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label}

              </option>

            ))}

          </select>

        </div>

      </div>

      {/* Reminder Summary */}

      <div className="cf-settings-info-note">

        <Info size={20} />

        <div>

          <strong>Current reminder preferences</strong>

          <p>

            {notifications.enabled

              ? `${enabledCount} reminder categories enabled. Preferred reminder timing: ${reminderLabel.toLowerCase()}.`

              : 'Notifications are disabled. Your individual reminder preferences have been preserved.'}

          </p>

        </div>

      </div>

      {/* Future Email Integration */}

      <div className="cf-notification-future-card">

        <div className="cf-notification-future-icon">

          <Mail size={24} />

        </div>

        <div className="cf-notification-future-content">

          <h3>Email Notifications</h3>

          <p>
            Receive career reminders through
            email after backend and email
            integration are implemented.
          </p>

        </div>

        <span className="cf-settings-coming-soon">

          Coming Soon

        </span>

      </div>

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

      {/* Privacy and Limitations */}

      <div className="cf-settings-info-note">

        <ShieldCheck size={20} />

        <div>

          <strong>Local notification preferences</strong>

          <p>
            Your preferences are saved automatically
            in your browser. In-app reminder delivery
            requires integration with the Career Calendar.
            Background and email notifications are
            not available in this version.
          </p>

        </div>

      </div>

      {/* Reset Notifications */}

      <div className="cf-settings-reset-section">

        <div>

          <h3>Reset Notifications</h3>

          <p>
            Restore the default notification
            categories and reminder timing.
          </p>

        </div>

        <button
          type="button"
          className="cf-settings-danger-outline-button"
          onClick={handleReset}
        >

          <RotateCcw size={16} />

          Reset Notifications

        </button>

      </div>

    </section>

  )

}

export default NotificationSettings
