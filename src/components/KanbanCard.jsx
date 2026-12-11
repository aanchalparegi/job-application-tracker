
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'

import {
  GripVertical,
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
} from 'lucide-react'

function KanbanCard({ application }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: application.id,
    data: {
      type: 'application',
      application,
    },
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 100 : 'auto',
    position: 'relative',
  }

  const formattedDate = application.applicationDate
    ? new Date(
        `${application.applicationDate}T00:00:00`
      ).toLocaleDateString('en-CA', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Date not provided'

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`cf-kanban-card ${
        isDragging ? 'dragging' : ''
      }`}
    >

      {/* Card Header */}

      <div className="cf-kanban-card-header">

        <div className="cf-kanban-company-avatar">
          {application.company.substring(0, 2).toUpperCase()}
        </div>

        <button
          ref={setActivatorNodeRef}
          type="button"
          className="cf-drag-handle"
          {...listeners}
          {...attributes}
          aria-label={`Drag ${application.jobTitle}`}
          title="Drag to change status"
        >
          <GripVertical size={19} />
        </button>

      </div>

      {/* Job Information */}

      <div className="cf-kanban-card-heading">
        <h3>{application.jobTitle}</h3>
        <p>{application.company}</p>
      </div>

      {/* Priority */}

      <div className="cf-kanban-card-priority">

        <span
          className={`priority-badge ${
            (application.priority || 'Medium').toLowerCase()
          }`}
        >
          {application.priority || 'Medium'} Priority
        </span>

      </div>

      {/* Additional Details */}

      <div className="cf-kanban-card-details">

        {application.location && (
          <div className="cf-kanban-detail">
            <MapPin size={14} />
            <span>{application.location}</span>
          </div>
        )}

        {application.employmentType && (
          <div className="cf-kanban-detail">
            <BriefcaseBusiness size={14} />
            <span>{application.employmentType}</span>
          </div>
        )}

        <div className="cf-kanban-detail">
          <CalendarDays size={14} />
          <span>{formattedDate}</span>
        </div>

      </div>

      {/* Notes Preview */}

      {application.notes && (
        <div className="cf-kanban-card-notes">
          <p>
            {application.notes.length > 100
              ? `${application.notes.substring(0, 100)}...`
              : application.notes}
          </p>
        </div>
      )}

    </article>
  )
}

export default KanbanCard
