
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Applications from './pages/Applications'
import Dashboard from './pages/Dashboard'
import { ApplicationProvider } from './context/ApplicationContext'

function ComingSoon({ title }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>This feature is currently under development.</p>
    </div>
  )
}

function App() {
  return (
    <ApplicationProvider>
      <BrowserRouter>
        <Routes>

          <Route element={<MainLayout />}>

          <Route index element={<Dashboard />} />
            <Route
              path="applications"
              element={<Applications />}
            />

            <Route
              path="pipeline"
              element={<ComingSoon title="Pipeline" />}
            />

            <Route
              path="calendar"
              element={<ComingSoon title="Calendar" />}
            />

            <Route
              path="analytics"
              element={<ComingSoon title="Analytics" />}
            />

            <Route
              path="resume-lab"
              element={<ComingSoon title="Resume Lab" />}
            />

            <Route
              path="settings"
              element={<ComingSoon title="Settings" />}
            />

            <Route
              path="*"
              element={<ComingSoon title="Page not found" />}
            />

          </Route>

        </Routes>
      </BrowserRouter>
    </ApplicationProvider>
  )
}

export default App
