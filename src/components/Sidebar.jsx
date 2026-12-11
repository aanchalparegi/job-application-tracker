
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Kanban,
  CalendarDays,
  ChartNoAxesCombined,
  FileText,
  Settings,
} from 'lucide-react'

import '../styles/Sidebar.css'

const navigationItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Applications', path: '/applications', icon: BriefcaseBusiness },
  { name: 'Pipeline', path: '/pipeline', icon: Kanban },
  { name: 'Calendar', path: '/calendar', icon: CalendarDays },
  { name: 'Analytics', path: '/analytics', icon: ChartNoAxesCombined },
  { name: 'Resume Lab', path: '/resume-lab', icon: FileText },
  { name: 'Settings', path: '/settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="cf-sidebar">

      <div className="cf-brand">
        <div className="cf-brand-icon">
          <BriefcaseBusiness size={23} />
        </div>

        <div>
          <h2>CareerFlow AI</h2>
          <p>Career Workspace</p>
        </div>
      </div>

      <div className="cf-navigation-label">
        WORKSPACE
      </div>

      <nav className="cf-navigation">
        {navigationItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `cf-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="cf-sidebar-profile">
        <div className="cf-avatar">AP</div>

        <div>
          <h4>Aanchal Paregi</h4>
          <p>Personal workspace</p>
        </div>
      </div>

    </aside>
  )
}

export default Sidebar
