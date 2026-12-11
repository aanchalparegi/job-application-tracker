
import { useState } from 'react'
import { X, CalendarDays } from 'lucide-react'
import { format } from 'date-fns'

import { EVENT_TYPES } from '../context/EventContext'
import { useApplications } from '../context/ApplicationContext'

function EventForm({
  event,
  selectedDate,
  onSave,
  onClose,
}) {
  const { applications } = useApplications()

  const [formData, setFormData] = useState({
    title: event?.title || '',
    type: event?.type || 'Interview',
    company: event?.company || '',
    applicationId: event?.applicationId ?? '',
    date:
      event?.date ||
      selectedDate ||
      format(new Date(), 'yyyy-MM-dd'),
    time: event?.time || '',
    location: event?.location || '',
    meetingUrl: event?.meetingUrl || '',
    notes: event?.notes || '',
  })

  // Handle input changes

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  // Link event to an existing application

  const handleApplicationChange = (e) => {
    const selectedId = e.target.value

    const application = applications.find(
      (item) => String(item.id) === selectedId
    )

    setFormData((previousData) => ({
      ...previousData,

      applicationId: application?.id ?? '',

      company:
        application?.company ||
        previousData.company,

      title:
        application && !previousData.title
          ? `${previousData.type} - ${application.jobTitle}`
          : previousData.title,
    }))
  }

  // Submit the event

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.title.trim()) return
    if (!formData.date) return

    onSave({
      ...formData,
      title: formData.title.trim(),
      company: formData.company.trim(),
      location: formData.location.trim(),
      meetingUrl: formData.meetingUrl.trim(),
      notes: formData.notes.trim(),
    })
  }

  return (
    <div className="cf-event-modal-overlay">

      <div
        className="cf-event-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-form-title"
      >

        {/* Modal Header */}

        <div className="cf-event-modal-header">

          <div className="cf-event-modal-heading">

            <div className="cf-event-modal-icon">
              <CalendarDays size={23} />
            </div>

            <div>
              <h2 id="event-form-title">
                {event ? 'Edit Event' : 'Schedule New Event'}
              </h2>

              <p>
                Manage your important career activities.
              </p>
            </div>

          </div>

          <button
            type="button"
            className="cf-event-close-button"
            onClick={onClose}
            aria-label="Close event form"
          >
            <X size={22} />
          </button>

        </div>

        {/* Event Form */}

        <form onSubmit={handleSubmit}>

          <div className="cf-event-modal-body">

            <div className="cf-event-form-grid">

              {/* Linked Application */}

              <div className="cf-event-form-group full-width">

                <label htmlFor="applicationId">
                  Link to Job Application
                </label>

                <select
                  id="applicationId"
                  name="applicationId"
                  value={formData.applicationId}
                  onChange={handleApplicationChange}
                >
                  <option value="">
                    No linked application
                  </option>

                  {applications.map((application) => (
                    <option
                      key={application.id}
                      value={application.id}
                    >
                      {application.jobTitle} - {application.company}
                    </option>
                  ))}

                </select>

              </div>

              {/* Event Title */}

              <div className="cf-event-form-group full-width">

                <label htmlFor="event-title">
                  Event Title *
                </label>

                <input
                  id="event-title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Technical Interview"
                  required
                  autoFocus
                />

              </div>

              {/* Event Type */}

              <div className="cf-event-form-group">

                <label htmlFor="event-type">
                  Event Type *
                </label>

                <select
                  id="event-type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  {EVENT_TYPES.map((type) => (
                    <option
                      key={type.value}
                      value={type.value}
                    >
                      {type.value}
                    </option>
                  ))}
                </select>

              </div>

              {/* Company */}

              <div className="cf-event-form-group">

                <label htmlFor="event-company">
                  Company
                </label>

                <input
                  id="event-company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                />

              </div>

              {/* Date */}

              <div className="cf-event-form-group">

                <label htmlFor="event-date">
                  Date *
                </label>

                <input
                  id="event-date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Time */}

              <div className="cf-event-form-group">

                <label htmlFor="event-time">
                  Time
                </label>

                <input
                  id="event-time"
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                />

              </div>

              {/* Location */}

              <div className="cf-event-form-group full-width">

                <label htmlFor="event-location">
                  Location / Platform
                </label>

                <input
                  id="event-location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Microsoft Teams, Zoom, Toronto"
                />

              </div>

              {/* Meeting URL */}

              <div className="cf-event-form-group full-width">

                <label htmlFor="event-meeting-url">
                  Meeting Link
                </label>

                <input
                  id="event-meeting-url"
                  type="url"
                  name="meetingUrl"
                  value={formData.meetingUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                  pattern="https?://.+"
                />

              </div>

              {/* Notes */}

              <div className="cf-event-form-group full-width">

                <label htmlFor="event-notes">
                  Notes / Preparation
                </label>

                <textarea
                  id="event-notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Interview preparation, recruiter details, important instructions..."
                  rows={4}
                />

              </div>

            </div>

          </div>

          {/* Modal Footer */}

          <div className="cf-event-modal-footer">

            <button
              type="button"
              className="cf-event-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="cf-event-save-button"
            >
              {event ? 'Save Changes' : 'Schedule Event'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default EventForm
