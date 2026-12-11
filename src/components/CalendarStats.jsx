
import {
  CalendarDays,
  Bell,
  Clock,
  AlertCircle,
} from 'lucide-react'

import { useEvents } from '../context/EventContext'
import StatCard from './StatCard'

function CalendarStats() {
  const { eventStatistics } = useEvents()

  return (
    <div className="cf-calendar-stats">

      <StatCard
        title="Upcoming Interviews"
        value={eventStatistics.interviews}
        icon={CalendarDays}
        color="#6366f1"
        description="Scheduled interviews"
      />

      <StatCard
        title="Pending Follow-ups"
        value={eventStatistics.followUps}
        icon={Bell}
        color="#f59e0b"
        description="Follow-ups requiring attention"
      />

      <StatCard
        title="Upcoming Deadlines"
        value={eventStatistics.deadlines}
        icon={Clock}
        color="#0891b2"
        description="Important submission dates"
      />

      <StatCard
        title="Overdue Reminders"
        value={eventStatistics.overdue}
        icon={AlertCircle}
        color="#ef4444"
        description="Events requiring attention"
      />

    </div>
  )
}

export default CalendarStats
