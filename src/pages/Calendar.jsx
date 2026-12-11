
import { useState } from 'react'

import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import timeGridPlugin from '@fullcalendar/react/timegrid'
import interactionPlugin from '@fullcalendar/react/interaction'
import themePlugin from '@fullcalendar/react/themes/monarch'

import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/monarch/theme.css'
import '@fullcalendar/react/themes/monarch/palettes/purple.css'
import {
  Plus,
  CalendarDays,
  Info,
  CheckCircle2,
  Trash2,
} from 'lucide-react'

import { format } from 'date-fns'

import {
  useEvents,
  EVENT_TYPES,
} from '../context/EventContext'

import CalendarStats from '../components/CalendarStats'
import EventForm from '../components/EventForm'
import UpcomingEvents from '../components/UpcomingEvents'

import '../styles/Calendar.css'

function Calendar() {
  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    toggleEventCompletion,
  } = useEvents()

  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedEvent, setSelectedEvent] = useState(null)

  // Convert stored events into FullCalendar format

  const calendarEvents = events.map((event) => {
    const eventColor =
      EVENT_TYPES.find(
        (type) => type.value === event.type
      )?.color || '#64748b'

    return {
      id: String(event.id),

      title: event.completed
        ? `✓ ${event.title}`
        : event.title,

      start: event.time
        ? `${event.date}T${event.time}`
        : event.date,

      allDay: !event.time,

      backgroundColor: event.completed
        ? '#94a3b8'
        : eventColor,

      borderColor: event.completed
        ? '#94a3b8'
        : eventColor,

      textColor: '#ffffff',

      editable: !event.completed,

      extendedProps: {
        type: event.type,
        company: event.company,
        completed: event.completed,
      },
    }
  })

  // Open new event form

  const handleNewEvent = () => {
    setEditingEvent(null)
    setSelectedDate(
      format(new Date(), 'yyyy-MM-dd')
    )
    setShowForm(true)
  }

  // Open form when clicking a calendar date

  const handleDateClick = (info) => {
    setEditingEvent(null)
    setSelectedDate(
      format(info.date, 'yyyy-MM-dd')
    )
    setShowForm(true)
  }

  // Open existing event details

  const handleEventClick = (info) => {
    setSelectedEvent(info.event.id)
  }

  // Edit existing event

  const handleEditEvent = (event) => {
    setEditingEvent(event)
    setSelectedEvent(null)
    setSelectedDate(event.date)
    setShowForm(true)
  }

  // Save new or updated event

  const handleSaveEvent = (eventData) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData)
    } else {
      addEvent(eventData)
    }

    handleCloseForm()
  }

  // Close event form

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingEvent(null)
    setSelectedDate('')
  }

  // Reschedule an event using drag and drop

  const handleEventDrop = (info) => {
    const eventId = info.event.id

    const existingEvent = events.find(
      (event) => String(event.id) === eventId
    )

    if (!existingEvent || !info.event.start) {
      info.revert()
      return
    }

    const newDate = format(
      info.event.start,
      'yyyy-MM-dd'
    )

    const newTime = info.event.allDay
      ? ''
      : format(info.event.start, 'HH:mm')

    updateEvent(existingEvent.id, {
      date: newDate,
      time: newTime,
    })
  }

  // Find currently selected event

  const activeEvent = events.find(
    (event) => String(event.id) === selectedEvent
  )

  // Delete selected event

  const handleDeleteEvent = (event) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"?`
    )

    if (confirmed) {
      deleteEvent(event.id)
      setSelectedEvent(null)
    }
  }

  return (
    <div className="cf-calendar-page">

      {/* Page Header */}

      <div className="cf-calendar-header">

        <div>

          <p className="cf-eyebrow">
            YOUR CAREER WORKSPACE
          </p>

          <h1>Career Calendar</h1>

          <p className="cf-calendar-subtitle">
            Manage interviews, deadlines, assessments
            and follow-up reminders.
          </p>

        </div>

        <button
          type="button"
          className="cf-calendar-primary-button"
          onClick={handleNewEvent}
        >
          <Plus size={19} />
          New Event
        </button>

      </div>

      {/* Statistics */}

      <CalendarStats />

      {/* Calendar Instructions */}

      <div className="cf-calendar-info">

        <Info size={19} />

        <p>
          Click any date to schedule an event.
          Drag an existing event to reschedule it,
          or click it to manage its details.
        </p>

      </div>

      {/* Calendar Panel */}

      <section className="cf-calendar-panel">

        {/* Event Category Legend */}

        <div className="cf-calendar-legend">

          {EVENT_TYPES.map((type) => (

            <div
              key={type.value}
              className="cf-calendar-legend-item"
            >

              <span
                style={{
                  backgroundColor: type.color,
                }}
              />

              {type.value}

            </div>

          ))}

        </div>

        {/* FullCalendar */}

        <FullCalendar

          plugins={[
            themePlugin,
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin,
          ]}

          initialView="dayGridMonth"

          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay',
          }}

          buttonText={{
            today: 'Today',
            month: 'Month',
            week: 'Week',
            day: 'Day',
          }}

          events={calendarEvents}

          editable={true}

          eventDurationEditable={false}

          selectable={false}

          dateClick={handleDateClick}

          eventClick={handleEventClick}

          eventDrop={handleEventDrop}

          dayMaxEvents={3}

          weekends={true}

          nowIndicator={true}

          height="auto"

          displayEventTime={true}

          eventTimeFormat={{
            hour: 'numeric',
            minute: '2-digit',
            meridiem: 'short',
          }}

        />

      </section>

      {/* Upcoming and Overdue Events */}

      <UpcomingEvents
        onEdit={handleEditEvent}
      />

      {/* Create or Edit Event Modal */}

      {showForm && (

        <EventForm
          event={editingEvent}
          selectedDate={selectedDate}
          onSave={handleSaveEvent}
          onClose={handleCloseForm}
        />

      )}

      {/* Selected Event Details */}

      {activeEvent && (

        <div className="cf-event-modal-overlay">

          <div
            className="cf-event-modal cf-event-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="selected-event-title"
          >

            <div className="cf-event-modal-header">

              <div className="cf-event-modal-heading">

                <div className="cf-event-modal-icon">
                  <CalendarDays size={23} />
                </div>

                <div>
                  <h2 id="selected-event-title">
                    {activeEvent.title}
                  </h2>

                  <p>{activeEvent.type}</p>
                </div>

              </div>

            </div>

            <div className="cf-event-modal-body">

              <p>
                <strong>Company:</strong>{' '}
                {activeEvent.company || 'Not specified'}
              </p>

              <p>
                <strong>Date:</strong>{' '}
                {activeEvent.date}
              </p>

              <p>
                <strong>Time:</strong>{' '}
                {activeEvent.time || 'All day'}
              </p>

              <p>
                <strong>Location:</strong>{' '}
                {activeEvent.location || 'Not specified'}
              </p>

              <p>
                <strong>Status:</strong>{' '}
                {activeEvent.completed
                  ? 'Completed'
                  : 'Pending'}
              </p>

              <p>
                <strong>Notes:</strong>{' '}
                {activeEvent.notes || 'No notes'}
              </p>

              <div className="cf-event-detail-actions">

                <button
                  type="button"
                  className="cf-event-cancel-button"
                  onClick={() =>
                    toggleEventCompletion(activeEvent.id)
                  }
                >
                  <CheckCircle2 size={17} />

                  {activeEvent.completed
                    ? 'Mark as Pending'
                    : 'Mark as Completed'}

                </button>

                <button
                  type="button"
                  className="cf-event-delete-button"
                  onClick={() =>
                    handleDeleteEvent(activeEvent)
                  }
                >
                  <Trash2 size={17} />
                  Delete
                </button>

              </div>

            </div>

            <div className="cf-event-modal-footer">

              <button
                type="button"
                className="cf-event-cancel-button"
                onClick={() => setSelectedEvent(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="cf-event-save-button"
                onClick={() =>
                  handleEditEvent(activeEvent)
                }
              >
                Edit Event
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default Calendar
