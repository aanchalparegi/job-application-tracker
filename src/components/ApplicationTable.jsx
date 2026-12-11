
import {
  Pencil,
  Trash2,
  ExternalLink,
  BriefcaseBusiness,
  MapPin,
} from 'lucide-react'

function ApplicationTable({ applications, onEdit, onDelete }) {
  const formatDate = (date) => {
    if (!date) return 'Not provided'

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-CA',
      {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }
    )
  }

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

  if (applications.length === 0) {
    return (
      <div className="cf-applications-empty">
        <BriefcaseBusiness size={44} />

        <h3>No applications found</h3>

        <p>
          Add a new application or adjust your search filters.
        </p>
      </div>
    )
  }

  return (
    <div className="cf-application-table-wrapper">

      <table className="cf-application-table">

        <thead>
          <tr>
            <th>Position</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Date Applied</th>
            <th>Employment Type</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {applications.map((application) => {
            const safeUrl = getSafeUrl(application.jobUrl)

            return (
              <tr key={application.id}>

                <td>
                  <div className="cf-position-cell">

                    <div className="cf-company-avatar">
                      {application.company
                        .substring(0, 2)
                        .toUpperCase()}
                    </div>

                    <div className="cf-position-info">

                      <strong>{application.jobTitle}</strong>

                      <span>{application.company}</span>

                      {application.location && (
                        <span className="cf-job-location">
                          <MapPin size={12} />
                          {application.location}
                        </span>
                      )}

                    </div>
                  </div>
                </td>

                <td>
                  <span
                    className={`status-badge ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </td>

                <td>
                  <span
                    className={`priority-badge ${(application.priority || 'Medium').toLowerCase()}`}
                  >
                    {application.priority || 'Medium'}
                  </span>
                </td>

                <td>
                  {formatDate(application.applicationDate)}
                </td>

                <td>
                  {application.employmentType || 'Not specified'}
                </td>

                <td>
                  <div className="cf-table-actions">

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cf-action-button"
                        title="View job posting"
                        aria-label="View job posting"
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}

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
                </td>

              </tr>
            )
          })}

        </tbody>

      </table>

    </div>
  )
}

export default ApplicationTable
