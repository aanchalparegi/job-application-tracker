
import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Kanban,
  CalendarDays,
  ChartNoAxesCombined,
  FileText,
  Settings,
  Layers,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

import '../styles/Sidebar.css'

// ========================================
// NAVIGATION ITEMS
// ========================================

const navigationItems = [
  {
    name: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Applications',
    path: '/applications',
    icon: BriefcaseBusiness,
  },
  {
    name: 'Pipeline',
    path: '/pipeline',
    icon: Kanban,
  },
  {
    name: 'Calendar',
    path: '/calendar',
    icon: CalendarDays,
  },
  {
    name: 'Analytics',
    path: '/analytics',
    icon: ChartNoAxesCombined,
  },
  {
    name: 'Resume Lab',
    path: '/resume-lab',
    icon: FileText,
  },
  {
    name: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]

// ========================================
// SIDEBAR COMPONENT
// ========================================

function Sidebar() {

  const {
    displayName,
    displayTitle,
    profileInitials,
  } = useSettings()

  return (

    <aside className="cf-sidebar">

      {/* Application Branding */}

      <div className="cf-sidebar-logo">

        <h2>CareerFlow AI</h2>

        <p>Career Management</p>

      </div>

      {/* Navigation */}

      <nav
        className="cf-sidebar-nav"
        aria-label="Main navigation"
      >

        {navigationItems.map(item => {

          const Icon = item.icon

          return (

            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `cf-nav-link ${
                  isActive ? 'active' : ''
                }`
              }
            >

              <Icon size={20} />

              <span>{item.name}</span>

            </NavLink>

          )

        })}

      </nav>

      {/* Dynamic User Profile */}

      <div className="cf-sidebar-profile">

        <div className="cf-profile-initials">

          {profileInitials}

        </div>

        <div className="cf-sidebar-profile-info">

          <h4>{displayName}</h4>

          <p>{displayTitle}</p>

        </div>

      </div>

    </aside>

  )

}

export default Sidebar
