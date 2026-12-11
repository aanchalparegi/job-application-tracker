
import { useDroppable } from '@dnd-kit/core'
import { Inbox } from 'lucide-react'
import KanbanCard from './KanbanCard'

function KanbanColumn({ status, color, applications }) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: {
      type: 'column',
      status,
    },
  })

  return (
    <section
      ref={setNodeRef}
      className={`cf-kanban-column ${
        isOver ? 'cf-kanban-column-active' : ''
      }`}
      style={{ '--column-color': color }}
      aria-label={`${status} applications`}
    >

      {/* Column Color Indicator */}

      <div className="cf-kanban-column-indicator" />

      {/* Column Header */}

      <div className="cf-kanban-column-header">

        <div className="cf-kanban-column-title">

          <span
            className="cf-kanban-status-dot"
            style={{ backgroundColor: color }}
          />

          <h2>{status}</h2>

        </div>

        <span className="cf-kanban-column-count">
          {applications.length}
        </span>

      </div>

      {/* Column Content */}

      <div className="cf-kanban-column-content">

        {applications.length > 0 ? (

          applications.map((application) => (

            <KanbanCard
              key={application.id}
              application={application}
            />

          ))

        ) : (

          <div className="cf-kanban-empty">

            <Inbox size={30} />

            <p>No applications</p>

            <span>Drag an application here</span>

          </div>

        )}

      </div>

    </section>
  )
}

export default KanbanColumn
