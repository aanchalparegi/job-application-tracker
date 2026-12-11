
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Banknote,
  Pencil,
  Trash2,
  ExternalLink,
} from 'lucide-react'

function ApplicationCard({ application, onEdit, onDelete }) {
  const getSafeUrl = (url) => {
    try {
      const parsedUrl = new URL(url)

      return ['https:', 'http:'].includes(parsedUrl.protocol)
        ? parsedUrl.href
        : null
    } catch {
      return null
    }
  }

  const safeUrl = getSafeUrl(application.jobUrl)

  const formattedDate = application.applicationDate
    ? new Date(
        `${application.applicationDate}T00:00:00`
      ).toLocaleDateString('en-CA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Not provided'

  return (
    <article className="cf-application-card">

      <div className="cf-card-top">

        <div className="cf-company-avatar">
          {application.company.substring(0, 2).toUpperCase()}
        </div>

        <div className="cf-table-actions">

          <button
            type="button"
            className="cf-action-button cf-edit-action"
            onClick={() => onEdit(application)}
            title="Edit application"
            aria-label="Edit application"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="cf-action-button cf-delete-action"
            onClick={() => onDelete(application)}
            title="Delete application"
            aria-label="Delete application"
          >
            <Trash2 size={17} />
          </button>

        </div>
      </div>

      <div className="cf-card-heading">
        <h3>{application.jobTitle}</h3>
        <p>{application.company}</p>
      </div>

      <div className="cf-card-badges">

        <span
          className={`status-badge ${application.status.toLowerCase()}`}
        >
          {application.status}
        </span>

        <span
          className={`priority-badge ${(application.priority || 'Medium').toLowerCase()}`}
        >
          {application.priority || 'Medium'} Priority
        </span>

      </div>

      <div className="cf-card-details">

        <div className="cf-card-detail">
          <MapPin size={16} />
          <span>
            {application.location || 'Location not specified'}
          </span>
        </div>

        <div className="cf-card-detail">
          <BriefcaseBusiness size={16} />
          <span>
            {application.employmentType || 'Not specified'}
          </span>
        </div>

        <div className="cf-card-detail">
          <Banknote size={16} />
          <span>
            {application.salary || 'Salary not specified'}
          </span>
        </div>

        <div className="cf-card-detail">
          <CalendarDays size={16} />
          <span>{formattedDate}</span>
        </div>

      </div>

      {application.notes && (
        <div className="cf-card-notes">
          <h4>Notes</h4>
          <p>{application.notes}</p>
        </div>
      )}

      {safeUrl && (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cf-card-job-link"
        >
          View Job Posting
          <ExternalLink size={15} />
        </a>
      )}

    </article>
  )
}

export default ApplicationCard
