
import { useState } from 'react'

import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
  pointerWithin,
} from '@dnd-kit/core'

import {
  Kanban,
  Info,
  BriefcaseBusiness,
} from 'lucide-react'

import { useApplications } from '../context/ApplicationContext'
import KanbanColumn from '../components/KanbanColumn'
import '../styles/Pipeline.css'

const stages = [
  {
    status: 'Applied',
    color: '#6366f1',
  },
  {
    status: 'Interview',
    color: '#f59e0b',
  },
  {
    status: 'Offer',
    color: '#22c55e',
  },
  {
    status: 'Rejected',
    color: '#ef4444',
  },
]

function Pipeline() {
  const { applications, updateApplication } = useApplications()

  const [activeId, setActiveId] = useState(null)
  const [announcement, setAnnouncement] = useState('')

  // Configure mouse, touch and keyboard interactions
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  )

  // Detect the target column
  const collisionDetection = (args) => {
    if (args.pointerCoordinates) {
      return pointerWithin(args)
    }

    return closestCenter(args)
  }

  // Start dragging
  const handleDragStart = (event) => {
    setActiveId(event.active.id)
    setAnnouncement('')
  }

  // Cancel dragging
  const handleDragCancel = () => {
    setActiveId(null)
  }

  // Update application status after dropping
  const handleDragEnd = (event) => {
    const { active, over } = event

    setActiveId(null)

    if (!over) return

    const applicationId = active.id
    const newStatus = over.id

    const isValidStatus = stages.some(
      (stage) => stage.status === newStatus
    )

    if (!isValidStatus) return

    const application = applications.find(
      (item) => item.id === applicationId
    )

    if (!application) return

    if (application.status === newStatus) return

    updateApplication(applicationId, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    })

    setAnnouncement(
      `${application.jobTitle} moved to ${newStatus}.`
    )
  }

  return (
    <div className="cf-pipeline-page">

      {/* Page Header */}

      <div className="cf-pipeline-header">

        <div>
          <p className="cf-eyebrow">
            YOUR CAREER WORKSPACE
          </p>

          <h1>Application Pipeline</h1>

          <p className="cf-pipeline-subtitle">
            Visualize and manage your recruitment progress.
          </p>
        </div>

        <div className="cf-pipeline-total">
          <BriefcaseBusiness size={20} />

          <div>
            <strong>{applications.length}</strong>
            <span>Total Applications</span>
          </div>
        </div>

      </div>

      {/* Instructions */}

      <div className="cf-pipeline-info">

        <Info size={19} />

        <p>
          Drag and drop applications between columns to
          update their status. Changes are saved automatically.
        </p>

      </div>

      {/* Status Update Announcement */}

      <div
        className="cf-pipeline-announcement"
        role="status"
        aria-live="polite"
      >
        {announcement}
      </div>

      {/* Kanban Board */}

      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >

        <div
          className={`cf-kanban-board ${
            activeId !== null ? 'cf-board-dragging' : ''
          }`}
        >

          {stages.map((stage) => (

            <KanbanColumn
              key={stage.status}
              status={stage.status}
              color={stage.color}
              applications={applications.filter(
                (application) =>
                  application.status === stage.status
              )}
            />

          ))}

        </div>

      </DndContext>

      {/* Footer */}

      <div className="cf-pipeline-footer">

        <Kanban size={17} />

        <span>
          CareerFlow AI · Application Pipeline
        </span>

      </div>

    </div>
  )
}

export default Pipeline
