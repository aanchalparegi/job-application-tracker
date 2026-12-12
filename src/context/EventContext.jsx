
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

import { format } from 'date-fns'

const EventContext = createContext(null)

const STORAGE_KEY = 'careerflow_events'

export const EVENT_TYPES = [
  {
    value: 'Interview',
    color: '#6366f1',
  },
  {
    value: 'Follow-up',
    color: '#f59e0b',
  },
  {
    value: 'Deadline',
    color: '#ef4444',
  },
  {
    value: 'Assessment',
    color: '#22c55e',
  },
  {
    value: 'Other',
    color: '#64748b',
  },
]

export function EventProvider({ children }) {

  // Load saved events

  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem(STORAGE_KEY)

      if (!savedEvents) return []

      const parsedEvents = JSON.parse(savedEvents)

      return Array.isArray(parsedEvents)
        ? parsedEvents
        : []

    } catch (error) {
      console.error('Error loading events:', error)
      return []
    }
  })

  // Automatically save events

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(events)
      )
    } catch (error) {
      console.error('Error saving events:', error)
    }
  }, [events])

  // Create an event

  const addEvent = (event) => {
    const newEvent = {
      ...event,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setEvents((previousEvents) => [
      ...previousEvents,
      newEvent,
    ])

    return newEvent
  }

  // Update an existing event

  const updateEvent = (id, updatedEvent) => {
    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event.id === id
          ? {
              ...event,
              ...updatedEvent,
              id,
              updatedAt: new Date().toISOString(),
            }
          : event
      )
    )
  }

  // Delete an event

  const deleteEvent = (id) => {
    setEvents((previousEvents) =>
      previousEvents.filter(
        (event) => event.id !== id
      )
    )
  }

  // Mark an event as completed or pending

  const toggleEventCompletion = (id) => {
    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event.id === id
          ? {
              ...event,
              completed: !event.completed,
              updatedAt: new Date().toISOString(),
            }
          : event
      )
    )
  }

  // Calculate today's local date

  const today = format(new Date(), 'yyyy-MM-dd')

  // Upcoming events

  const upcomingEvents = events
    .filter(
      (event) =>
        !event.completed &&
        event.date >= today
    )
    .sort((a, b) =>
      `${a.date}T${a.time || '00:00'}`.localeCompare(
        `${b.date}T${b.time || '00:00'}`
      )
    )

  // Overdue events

  const overdueEvents = events.filter(
    (event) =>
      !event.completed &&
      event.date < today
  )

  // Event statistics

  const eventStatistics = {
    total: events.length,

    upcoming: upcomingEvents.length,

    interviews: upcomingEvents.filter(
      (event) => event.type === 'Interview'
    ).length,

    followUps: events.filter(
      (event) =>
        event.type === 'Follow-up' &&
        !event.completed
    ).length,

    deadlines: upcomingEvents.filter(
      (event) => event.type === 'Deadline'
    ).length,

    overdue: overdueEvents.length,

    completed: events.filter(
      (event) => event.completed
    ).length,
  }

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
          setEvents,
        updateEvent,
        deleteEvent,
        toggleEventCompletion,
        upcomingEvents,
        overdueEvents,
        eventStatistics,
      }}
      
    >
      {children}
    </EventContext.Provider>
  )
}

// Custom hook

export function useEvents() {
  const context = useContext(EventContext)

  if (!context) {
    throw new Error(
      'useEvents must be used within EventProvider'
    )
  }

  return context
}
