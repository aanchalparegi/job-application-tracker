
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import './styles/Theme.css'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import Pipeline from './pages/Pipeline'
import Calendar from './pages/Calendar'
import Analytics from './pages/Analytics'
import ResumeLab from './pages/ResumeLab'
import Settings from './pages/Settings'

import { ApplicationProvider } from './context/ApplicationContext'
import { EventProvider } from './context/EventContext'
import { SettingsProvider } from './context/SettingsContext'

// ========================================
// FALLBACK PAGE
// ========================================

function ComingSoon({ title }) {
  return (
    <div>
      <h1>{title}</h1>

      <p>
        This feature is currently under development.
      </p>
    </div>
  )
}

// ========================================
// MAIN APPLICATION
// ========================================

function App() {
  return (
    <SettingsProvider>

      <ApplicationProvider>

        <EventProvider>

          <BrowserRouter>

            <Routes>

              <Route element={<MainLayout />}>

                <Route
                  index
                  element={<Dashboard />}
                />

                <Route
                  path="applications"
                  element={<Applications />}
                />

                <Route
                  path="pipeline"
                  element={<Pipeline />}
                />

                <Route
                  path="calendar"
                  element={<Calendar />}
                />

                <Route
                  path="analytics"
                  element={<Analytics />}
                />

                <Route
                  path="resume-lab"
                  element={<ResumeLab />}
                />

                <Route
                  path="settings"
                  element={<Settings />}
                />

                <Route
                  path="*"
                  element={
                    <ComingSoon title="Page Not Found" />
                  }
                />

              </Route>

            </Routes>

          </BrowserRouter>

        </EventProvider>

      </ApplicationProvider>

    </SettingsProvider>
  )
}

export default App
