
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import '../styles/MainLayout.css'

function MainLayout() {
  return (
    <div className="cf-layout">

      <Sidebar />

      <main className="cf-main-content">
        <Outlet />
      </main>

    </div>
  )
}

export default MainLayout
