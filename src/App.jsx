
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import Pipeline from './pages/Pipeline'
import Calendar from './pages/Calendar'
import Analytics from './pages/Analytics'

import {
  ApplicationProvider,
} from './context/ApplicationContext'

import {
  EventProvider,
} from './context/EventContext'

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

function App() {
  return (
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
                element={
                  <ComingSoon title="Resume Lab" />
                }
              />

              <Route
                path="settings"
                element={
                  <ComingSoon title="Settings" />
                }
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
  )
}

export default App
