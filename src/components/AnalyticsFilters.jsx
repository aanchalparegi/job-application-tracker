
import {
  CalendarDays,
  Filter,
  Flag,
  RotateCcw,
} from 'lucide-react'

import {
  DATE_RANGE_OPTIONS,
} from '../utils/analyticsUtils'

function AnalyticsFilters({
  dateRange,
  setDateRange,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  filteredCount,
  totalCount,
}) {

  // Check whether any filters are active

  const hasActiveFilters =
    dateRange !== 'all' ||
    statusFilter !== 'all' ||
    priorityFilter !== 'all'

  // Reset all filters

  const handleReset = () => {
    setDateRange('all')
    setStatusFilter('all')
    setPriorityFilter('all')
  }

  return (
    <section className="cf-analytics-filters">

      <div className="cf-analytics-filter-header">

        <div className="cf-analytics-filter-title">
          <Filter size={19} />
          <h2>Analytics Filters</h2>
        </div>

        <button
          type="button"
          className="cf-analytics-reset-button"
          onClick={handleReset}
          disabled={!hasActiveFilters}
        >
          <RotateCcw size={15} />
          Reset Filters
        </button>

      </div>

      <div className="cf-analytics-filter-grid">

        {/* Date Range Filter */}

        <div className="cf-analytics-filter-group">

          <label htmlFor="analytics-date-range">
            <CalendarDays size={16} />
            Date Range
          </label>

          <select
            id="analytics-date-range"
            value={dateRange}
            onChange={(event) =>
              setDateRange(event.target.value)
            }
          >

            {DATE_RANGE_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}

          </select>

        </div>

        {/* Application Status Filter */}

        <div className="cf-analytics-filter-group">

          <label htmlFor="analytics-status">
            <Filter size={16} />
            Application Status
          </label>

          <select
            id="analytics-status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="all">
              All Statuses
            </option>

            <option value="Applied">
              Applied
            </option>

            <option value="Interview">
              Interview
            </option>

            <option value="Offer">
              Offer
            </option>

            <option value="Rejected">
              Rejected
            </option>

          </select>

        </div>

        {/* Priority Filter */}

        <div className="cf-analytics-filter-group">

          <label htmlFor="analytics-priority">
            <Flag size={16} />
            Priority Level
          </label>

          <select
            id="analytics-priority"
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(event.target.value)
            }
          >

            <option value="all">
              All Priorities
            </option>

            <option value="High">
              High Priority
            </option>

            <option value="Medium">
              Medium Priority
            </option>

            <option value="Low">
              Low Priority
            </option>

          </select>

        </div>

      </div>

      {/* Filter Results */}

      <div
        className="cf-analytics-filter-results"
        aria-live="polite"
      >

        <p>
          Showing <strong>{filteredCount}</strong> of{' '}
          <strong>{totalCount}</strong> applications
        </p>

        {hasActiveFilters && (
          <span className="cf-analytics-active-filter">
            Filters Active
          </span>
        )}

      </div>

    </section>
  )
}

export default AnalyticsFilters
