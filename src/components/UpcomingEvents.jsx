
import {
  CalendarDays,
  Clock,
  MapPin,
  ExternalLink,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
  AlertCircle,
} from 'lucide-react'

import { format, parseISO } from 'date-fns'

import {
  useEvents,
  EVENT_TYPES,
} from '../context/EventContext'

function UpcomingEvents({ onEdit }) {
  const {
    upcomingEvents,
    overdueEvents,
    toggleEventCompletion,
    deleteEvent,
  } = useEvents()

  // Delete confirmation

  const handleDelete = (event) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"?`
    )

    if (confirmed) {
      deleteEvent(event.id)
    }
  }

  // Validate meeting links

  const getSafeUrl = (url) => {
    try {
      const parsedUrl = new URL(url)

      if (
        parsedUrl.protocol === 'https:' ||
        parsedUrl.protocol === 'http:'
      ) {
        return parsedUrl.href
      }

      return null
    } catch {
      return null
    }
  }

  // Render an individual event

  const renderEvent = (event, isOverdue = false) => {
    const eventColor =
      EVENT_TYPES.find(
        (type) => type.value === event.type
      )?.color || '#64748b'

    const eventDate = parseISO(event.date)

    const formattedTime = event.time
      ? format(
          parseISO(`${event.date}T${event.time}`),
          'h:mm a'
        )
      : 'All day'

    const meetingUrl = getSafeUrl(event.meetingUrl)

    return (
      <article
        key={event.id}
        className={`cf-upcoming-event ${
          isOverdue ? 'cf-event-overdue' : ''
        }`}
        style={{ '--event-color': eventColor }}
      >

        {/* Date Badge */}

        <div className="cf-event-date-badge">

          <strong>
            {format(eventDate, 'dd')}
          </strong>

          <span>
            {format(eventDate, 'MMM').toUpperCase()}
          </span>

        </div>

        {/* Event Information */}

        <div className="cf-upcoming-event-content">

          <div className="cf-upcoming-event-heading">

            <h3>{event.title}</h3>

            <span
              className="cf-event-type-badge"
              style={{
                color: eventColor,
                backgroundColor: `${eventColor}15`,
              }}
            >
              {event.type}
            </span>

          </div>

          {event.company && (
            <p className="cf-event-company">
              {event.company}
            </p>
          )}

          <div className="cf-event-meta">

            <span>
              <Clock size={14} />
              {formattedTime}
            </span>

            {event.location && (
              <span>
                <MapPin size={14} />
                {event.location}
              </span>
            )}

          </div>

          {event.notes && (
            <p className="cf-upcoming-event-notes">
              {event.notes}
            </p>
          )}

          {meetingUrl && (
            <a
              href={meetingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cf-event-meeting-link"
            >
              <ExternalLink size={14} />
              Open Meeting Link
            </a>
          )}

          {isOverdue && (
            <div className="cf-overdue-label">
              <AlertCircle size={14} />
              Overdue
            </div>
          )}

        </div>

        {/* Event Actions */}

        <div className="cf-event-actions">

          <button
            type="button"
            className="cf-event-action-button complete"
            onClick={() =>
              toggleEventCompletion(event.id)
            }
            title="Mark as completed"
            aria-label={`Mark ${event.title} as completed`}
          >
            <CheckCircle2 size={18} />
          </button>

          <button
            type="button"
            className="cf-event-action-button edit"
            onClick={() => onEdit(event)}
            title="Edit event"
            aria-label={`Edit ${event.title}`}
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="cf-event-action-button delete"
            onClick={() => handleDelete(event)}
            title="Delete event"
            aria-label={`Delete ${event.title}`}
          >
            <Trash2 size={17} />
          </button>

        </div>

      </article>
    )
  }

  return (
    <div className="cf-upcoming-events-panel">

      {/* Overdue Reminders */}

      {overdueEvents.length > 0 && (
        <section className="cf-overdue-section">

          <div className="cf-event-section-header">

            <div className="cf-event-section-title">
              <AlertCircle size={21} />
              <h2>Overdue Reminders</h2>
            </div>

            <span className="cf-event-section-count">
              {overdueEvents.length}
            </span>

          </div>

          <div className="cf-upcoming-event-list">

            {overdueEvents.map((event) =>
              renderEvent(event, true)
            )}

          </div>

        </section>
      )}

      {/* Upcoming Events */}

      <section className="cf-upcoming-section">

        <div className="cf-event-section-header">

          <div className="cf-event-section-title">
            <CalendarDays size={21} />
            <h2>Upcoming Events</h2>
          </div>

          <span className="cf-event-section-count">
            {upcomingEvents.length}
          </span>

        </div>

        {upcomingEvents.length > 0 ? (

          <div className="cf-upcoming-event-list">

            {upcomingEvents.map((event) =>
              renderEvent(event)
            )}

          </div>

        ) : (

          <div className="cf-events-empty">

            <CalendarDays size={42} />

            <h3>No upcoming events</h3>

            <p>
              Schedule an interview, deadline or follow-up
              to stay organized.
            </p>

          </div>

        )}

      </section>

    </div>
  )
}

export default UpcomingEvents
