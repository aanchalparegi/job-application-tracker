
import {
  Bell,
  BellOff,
  CalendarDays,
  Clock,
  AlertCircle,
  CheckCircle2,
  BriefcaseBusiness,
} from 'lucide-react'

import {
  format,
  parseISO,
  isValid,
  differenceInCalendarDays,
} from 'date-fns'

import { useSettings } from '../context/SettingsContext'
import { useEvents } from '../context/EventContext'

// ========================================
// REMINDER CATEGORY CONFIGURATION
// ========================================

const REMINDER_TYPES = {
  Interview: {
    preference: 'interviewReminders',
    color: '#6366f1',
  },
  'Follow-up': {
    preference: 'followUpReminders',
    color: '#d97706',
  },
  Deadline: {
    preference: 'deadlineReminders',
    color: '#dc2626',
  },
  Assessment: {
    preference: 'assessmentReminders',
    color: '#16a34a',
  },
}

// ========================================
// REMINDER TIMING
// ========================================

function getReminderTiming(daysRemaining) {

  if (daysRemaining < 0) {
    const days = Math.abs(daysRemaining)

    return `${days} day${days === 1 ? '' : 's'} overdue`
  }

  if (daysRemaining === 0) {
    return 'Due today'
  }

  if (daysRemaining === 1) {
    return 'Tomorrow'
  }

  return `In ${daysRemaining} days`
}

// ========================================
// MAIN COMPONENT
// ========================================

function CalendarReminders({ onEdit }) {

  const { notifications } = useSettings()

  const { events } = useEvents()

  const today = new Date()

  // ========================================
  // FILTER REMINDERS
  // ========================================

  const reminders = events
    .filter(event => {

      if (!notifications.enabled || event.completed) {
        return false
      }

      const config = REMINDER_TYPES[event.type]

      if (!config) {
        return false
      }

      if (!notifications[config.preference]) {
        return false
      }

      return isValid(parseISO(event.date || ''))

    })
    .map(event => ({

      ...event,

      daysRemaining: differenceInCalendarDays(
        parseISO(event.date),
        today
      ),

    }))
    .filter(event =>
      event.daysRemaining <= notifications.reminderDays
    )
    .sort((a, b) => {

      const dayDifference =
        a.daysRemaining - b.daysRemaining

      if (dayDifference !== 0) {
        return dayDifference
      }

      return (a.time || '').localeCompare(b.time || '')

    })

  const overdueCount = reminders.filter(
    event => event.daysRemaining < 0
  ).length

  const todayCount = reminders.filter(
    event => event.daysRemaining === 0
  ).length

  // ========================================
  // RENDER
  // ========================================

  return (

    <section className="cf-calendar-reminders">

      <div className="cf-reminders-header">

        <div className="cf-reminders-heading">

          <div className="cf-reminders-icon">

            <Bell size={23} />

          </div>

          <div>

            <h2>Career Reminders</h2>

            <p>
              Stay on top of your upcoming career activities.
            </p>

          </div>

        </div>

        {notifications.enabled && (

          <span className="cf-reminders-count">

            {reminders.length} active

          </span>

        )}

      </div>

      {!notifications.enabled ? (

        <div className="cf-reminders-empty">

          <BellOff size={32} />

          <h3>Reminders are disabled</h3>

          <p>
            Enable notifications in Settings to receive
            in-app career reminders.
          </p>

        </div>

      ) : reminders.length === 0 ? (

        <div className="cf-reminders-empty">

          <CheckCircle2 size={32} />

          <h3>No active reminders</h3>

          <p>
            There are no pending reminders within
            your selected reminder period.
          </p>

        </div>

      ) : (

        <>

          <div className="cf-reminders-summary">

            <span>

              <CalendarDays size={15} />

              {notifications.reminderDays === 0
                ? 'Same-day reminders'
                : `${notifications.reminderDays}-day reminder window`}

            </span>

            {todayCount > 0 && (

              <span className="cf-reminders-today">

                <Clock size={15} />

                {todayCount} due today

              </span>

            )}

            {overdueCount > 0 && (

              <span className="cf-reminders-overdue">

                <AlertCircle size={15} />

                {overdueCount} overdue

              </span>

            )}

          </div>

          <div className="cf-reminders-list">

            {reminders.map(event => {

              const config = REMINDER_TYPES[event.type]

              return (

                <article
                  key={event.id}
                  className={`cf-reminder-card ${
                    event.daysRemaining < 0
                      ? 'overdue'
                      : ''
                  }`}
                >

                  <div
                    className="cf-reminder-type-icon"
                    style={{
                      backgroundColor: `${config.color}18`,
                      color: config.color,
                    }}
                  >

                    <Bell size={19} />

                  </div>

                  <div className="cf-reminder-content">

                    <div className="cf-reminder-title">

                      <h3>{event.title}</h3>

                      <span
                        className="cf-reminder-type"
                        style={{ color: config.color }}
                      >

                        {event.type}

                      </span>

                    </div>

                    <div className="cf-reminder-details">

                      {event.company && (

                        <span>

                          <BriefcaseBusiness size={14} />

                          {event.company}

                        </span>

                      )}

                      <span>

                        <CalendarDays size={14} />

                        {format(
                          parseISO(event.date),
                          'MMM d, yyyy'
                        )}

                      </span>

                      {event.time && (

                        <span>

                          <Clock size={14} />

                          {event.time}

                        </span>

                      )}

                    </div>

                  </div>

                  <div className="cf-reminder-actions">

                    <span
                      className={`cf-reminder-timing ${
                        event.daysRemaining < 0
                          ? 'overdue'
                          : event.daysRemaining === 0
                            ? 'today'
                            : 'upcoming'
                      }`}
                    >

                      {getReminderTiming(
                        event.daysRemaining
                      )}

                    </span>

                    <button
                      type="button"
                      className="cf-reminder-view-button"
                      onClick={() => onEdit(event)}
                    >

                      View Event

                    </button>

                  </div>

                </article>

              )

            })}

          </div>

        </>

      )}

      <div className="cf-reminders-footer">

        <Bell size={14} />

        Reminder preferences can be changed in Settings.

      </div>

    </section>

  )

}

export default CalendarReminders
