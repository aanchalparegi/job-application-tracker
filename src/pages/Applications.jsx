
import { useState } from 'react'

import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Download,
  BriefcaseBusiness,
  SlidersHorizontal,
} from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

import { useApplications } from '../context/ApplicationContext'
import ApplicationForm from '../components/ApplicationForm'
import ApplicationTable from '../components/ApplicationTable'
import ApplicationCard from '../components/ApplicationCard'
import '../styles/Applications.css'

function Applications() {
  const { preferences } = useSettings()
  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
  } = useApplications()

  const [showForm, setShowForm] = useState(false)
  const [editingApplication, setEditingApplication] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
const [viewMode, setViewMode] = useState(
  preferences.defaultView
)
  // Open form for a new application
  const handleAdd = () => {
    setEditingApplication(null)
    setShowForm(true)
  }

  // Open form for editing
  const handleEdit = (application) => {
    setEditingApplication(application)
    setShowForm(true)
  }

  // Close application form
  const handleClose = () => {
    setShowForm(false)
    setEditingApplication(null)
  }

  // Create or update application
  const handleSave = (formData) => {
    if (editingApplication) {
      updateApplication(editingApplication.id, formData)
    } else {
      addApplication({
        ...formData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      })
    }

    handleClose()
  }

  // Delete with confirmation
  const handleDelete = (application) => {

  if (preferences.confirmBeforeDelete) {

    const confirmed = window.confirm(
      `Are you sure you want to delete your application for ${application.jobTitle} at ${application.company}?`
    )

    if (!confirmed) {
      return
    }

  }

  deleteApplication(application.id)

}

  // Search and filter applications
  const filteredApplications = applications.filter((application) => {
    const query = searchTerm.trim().toLowerCase()

    const searchableText = [
      application.jobTitle,
      application.company,
      application.location,
      application.notes,
      application.employmentType,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesSearch = searchableText.includes(query)

    const matchesStatus =
      statusFilter === 'All' ||
      application.status === statusFilter

    const matchesPriority =
      priorityFilter === 'All' ||
      (application.priority || 'Medium') === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  // Sort applications
  const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3,
  }

  const sortedApplications = [...filteredApplications].sort(
    (a, b) => {
      switch (sortBy) {
        case 'newest':
          return (b.applicationDate || '').localeCompare(
            a.applicationDate || ''
          )

        case 'oldest':
          return (a.applicationDate || '').localeCompare(
            b.applicationDate || ''
          )

        case 'company':
          return a.company.localeCompare(b.company)

        case 'title':
          return a.jobTitle.localeCompare(b.jobTitle)

        case 'priority':
          return (
            (priorityOrder[a.priority] || 2) -
            (priorityOrder[b.priority] || 2)
          )

        default:
          return 0
      }
    }
  )

  // Reset filters
  const clearFilters = () => {
    setSearchTerm('')
    setStatusFilter('All')
    setPriorityFilter('All')
    setSortBy('newest')
  }

  // Export filtered applications as CSV
  const handleExport = () => {
    const headers = [
      'Job Title',
      'Company',
      'Status',
      'Priority',
      'Application Date',
      'Location',
      'Salary',
      'Employment Type',
      'Job URL',
      'Notes',
    ]

    const escapeCSV = (value) => {
      let text = String(value ?? '')

      // Prevent spreadsheet formula injection
      if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
        text = "'" + text
      }

      return `"${text.replace(/"/g, '""')}"`
    }

    const rows = sortedApplications.map((application) => [
      application.jobTitle,
      application.company,
      application.status,
      application.priority || 'Medium',
      application.applicationDate,
      application.location,
      application.salary,
      application.employmentType,
      application.jobUrl,
      application.notes,
    ])

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(','))
      .join('\r\n')

    const blob = new Blob(
      ['\uFEFF', csvContent],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'careerflow-applications.csv'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="cf-applications-page">

      {/* Page Header */}

      <div className="cf-applications-header">

        <div>
          <p className="cf-eyebrow">
            YOUR CAREER WORKSPACE
          </p>

          <h1>Applications</h1>

          <p className="cf-applications-subtitle">
            Manage, organize and track your job applications.
          </p>
        </div>

        <div className="cf-header-actions">

          <button
            type="button"
            className="cf-secondary-button"
            onClick={handleExport}
            disabled={sortedApplications.length === 0}
          >
            <Download size={18} />
            Export CSV
          </button>

          <button
            type="button"
            className="cf-primary-button"
            onClick={handleAdd}
          >
            <Plus size={19} />
            New Application
          </button>

        </div>
      </div>

      {/* Search and Filters */}

      <section className="cf-applications-panel">

        <div className="cf-filter-toolbar">

          <div className="cf-search-box">

            <Search size={19} />

            <input
              type="search"
              placeholder="Search applications..."
              aria-label="Search applications"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>

          <div className="cf-filter-controls">

            <SlidersHorizontal size={18} />

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              aria-label="Filter by priority"
              value={priorityFilter}
              onChange={(event) =>
                setPriorityFilter(event.target.value)
              }
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              aria-label="Sort applications"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="company">Company A-Z</option>
              <option value="title">Job Title A-Z</option>
              <option value="priority">Highest Priority</option>
            </select>

          </div>

          {/* View Toggle */}

          <div className="cf-view-toggle">

            <button
              type="button"
              className={`cf-view-button ${
                viewMode === 'table' ? 'active' : ''
              }`}
              onClick={() => setViewMode('table')}
              title="Table view"
              aria-label="Table view"
              aria-pressed={viewMode === 'table'}
            >
              <List size={19} />
            </button>

            <button
              type="button"
              className={`cf-view-button ${
                viewMode === 'grid' ? 'active' : ''
              }`}
              onClick={() => setViewMode('grid')}
              title="Card view"
              aria-label="Card view"
              aria-pressed={viewMode === 'grid'}
            >
              <LayoutGrid size={19} />
            </button>

          </div>

        </div>

        {/* Results Summary */}

        <div className="cf-results-summary">

          <span>
            Showing {sortedApplications.length} of{' '}
            {applications.length} applications
          </span>

          <button
            type="button"
            className="cf-clear-filters"
            onClick={clearFilters}
          >
            Reset Filters
          </button>

        </div>

        {/* Application Views */}

        {viewMode === 'table' ? (

          <ApplicationTable
            applications={sortedApplications}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        ) : sortedApplications.length > 0 ? (

          <div className="cf-application-grid">

            {sortedApplications.map((application) => (

              <ApplicationCard
                key={application.id}
                application={application}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />

            ))}

          </div>

        ) : (

          <div className="cf-applications-empty">

            <BriefcaseBusiness size={44} />

            <h3>No applications found</h3>

            <p>
              Add a new application or adjust your filters.
            </p>

          </div>

        )}

      </section>

      {/* Application Form Modal */}

      {showForm && (
        <ApplicationForm
          application={editingApplication}
          onSave={handleSave}
          onClose={handleClose}
        />
      )}

    </div>
  )
}

export default Applications
