
import { lazy, Suspense } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import { ApplicationProvider } from './context/ApplicationContext'
import { EventProvider } from './context/EventContext'
import { SettingsProvider } from './context/SettingsContext'

import PageLoader from './components/PageLoader'
import ErrorBoundary from './components/ErrorBoundary'

// Lazy-loaded pages
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Applications = lazy(() => import('./pages/Applications'))
const Pipeline = lazy(() => import('./pages/Pipeline'))
const Calendar = lazy(() => import('./pages/Calendar'))
const Analytics = lazy(() => import('./pages/Analytics'))
const ResumeLab = lazy(() => import('./pages/ResumeLab'))
const Settings = lazy(() => import('./pages/Settings'))

import './styles/Theme.css'

function PageWrapper({ children }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <SettingsProvider>
        <ApplicationProvider>
          <EventProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route
                    index
                    element={
                      <PageWrapper key="dashboard">
                        <Dashboard />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="applications"
                    element={
                      <PageWrapper key="applications">
                        <Applications />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="pipeline"
                    element={
                      <PageWrapper key="pipeline">
                        <Pipeline />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="calendar"
                    element={
                      <PageWrapper key="calendar">
                        <Calendar />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="analytics"
                    element={
                      <PageWrapper key="analytics">
                        <Analytics />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="resume-lab"
                    element={
                      <PageWrapper key="resume-lab">
                        <ResumeLab />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="settings"
                    element={
                      <PageWrapper key="settings">
                        <Settings />
                      </PageWrapper>
                    }
                  />

                  <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                  />
                </Route>
              </Routes>
            </BrowserRouter>
          </EventProvider>
        </ApplicationProvider>
      </SettingsProvider>
    </ErrorBoundary>
  )
}
