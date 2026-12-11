
import { createContext, useContext, useState, useEffect } from 'react'

const ApplicationContext = createContext(null)

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    try {
      const savedApplications = localStorage.getItem('applications')

      if (!savedApplications) {
        return []
      }

      const parsedApplications = JSON.parse(savedApplications)

      return Array.isArray(parsedApplications)
        ? parsedApplications
        : []
    } catch (error) {
      console.error('Error loading applications:', error)
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(
        'applications',
        JSON.stringify(applications)
      )
    } catch (error) {
      console.error('Error saving applications:', error)
    }
  }, [applications])

  const addApplication = (application) => {
    setApplications((previousApplications) => [
      ...previousApplications,
      application,
    ])
  }

  const updateApplication = (id, updatedApplication) => {
    setApplications((previousApplications) =>
      previousApplications.map((application) =>
        application.id === id
          ? { ...application, ...updatedApplication, id }
          : application
      )
    )
  }

  const deleteApplication = (id) => {
    setApplications((previousApplications) =>
      previousApplications.filter(
        (application) => application.id !== id
      )
    )
  }

  const statistics = {
    total: applications.length,

    applied: applications.filter(
      (application) => application.status === 'Applied'
    ).length,

    interviews: applications.filter(
      (application) => application.status === 'Interview'
    ).length,

    rejected: applications.filter(
      (application) => application.status === 'Rejected'
    ).length,

    offers: applications.filter(
      (application) => application.status === 'Offer'
    ).length,

    highPriority: applications.filter(
      (application) => application.priority === 'High'
    ).length,
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        setApplications,
        addApplication,
        updateApplication,
        deleteApplication,
        statistics,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export function useApplications() {
  const context = useContext(ApplicationContext)

  if (!context) {
    throw new Error(
      'useApplications must be used within ApplicationProvider'
    )
  }

  return context
}
