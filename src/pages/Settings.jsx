
import { useState } from 'react'

import {
  Settings as SettingsIcon,
  User,
  Palette,
  Bell,
  SlidersHorizontal,
  Database,
  ShieldCheck,
  Info,
  ChevronRight,
  HardDrive,
  AlertCircle,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

import ProfileSettings from '../components/ProfileSettings'
import AppearanceSettings from '../components/AppearanceSettings'
import NotificationSettings from '../components/NotificationSettings'
import ApplicationPreferences from '../components/ApplicationPreferences'
import DataManagement from '../components/DataManagement'
import PrivacySettings from '../components/PrivacySettings'
import AboutSettings from '../components/AboutSettings'

import {
  APP_NAME,
  APP_VERSION,
} from '../utils/settingsUtils'

import '../styles/Settings.css'

// ========================================
// SETTINGS NAVIGATION
// ========================================

const SETTINGS_SECTIONS = [
  {
    id: 'profile',
    title: 'Personal Profile',
    description: 'Manage your personal information',
    icon: User,
    component: ProfileSettings,
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Themes and display preferences',
    icon: Palette,
    component: AppearanceSettings,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Career reminders and alerts',
    icon: Bell,
    component: NotificationSettings,
  },
  {
    id: 'preferences',
    title: 'Application Preferences',
    description: 'Customize application defaults',
    icon: SlidersHorizontal,
    component: ApplicationPreferences,
  },
  {
    id: 'data',
    title: 'Data & Backup',
    description: 'Export and restore workspace data',
    icon: Database,
    component: DataManagement,
  },
  {
    id: 'privacy',
    title: 'Privacy & Security',
    description: 'Manage your personal data',
    icon: ShieldCheck,
    component: PrivacySettings,
  },
  {
    id: 'about',
    title: 'About',
    description: 'Application and developer information',
    icon: Info,
    component: AboutSettings,
  },
]

// ========================================
// SETTINGS NAVIGATION COMPONENT
// ========================================

function SettingsNavigation({
  activeSection,
  onSectionChange,
}) {

  return (

    <nav
      className="cf-settings-navigation"
      aria-label="Settings sections"
    >

      <div className="cf-settings-navigation-header">

        <h2>Preferences</h2>

        <p>Manage your workspace</p>

      </div>

      <div className="cf-settings-navigation-list">

        {SETTINGS_SECTIONS.map(section => {

          const Icon = section.icon

          const isActive =
            activeSection === section.id

          return (

            <button
              key={section.id}
              type="button"
              className={`cf-settings-nav-item ${
                isActive ? 'active' : ''
              }`}
              aria-current={
                isActive ? 'true' : undefined
              }
              onClick={() =>
                onSectionChange(section.id)
              }
            >

              <div className="cf-settings-nav-icon">

                <Icon size={20} />

              </div>

              <div className="cf-settings-nav-text">

                <strong>{section.title}</strong>

                <span>{section.description}</span>

              </div>

              <ChevronRight
                size={17}
                className="cf-settings-nav-arrow"
              />

            </button>

          )

        })}

      </div>

      {/* Navigation Footer */}

      <div className="cf-settings-navigation-footer">

        <div className="cf-settings-local-icon">

          <HardDrive size={19} />

        </div>

        <div>

          <strong>Local Workspace</strong>

          <p>Stored in your browser</p>

        </div>

      </div>

    </nav>

  )

}

// ========================================
// MAIN SETTINGS PAGE
// ========================================

function Settings() {

  const {
    displayName,
    displayTitle,
    profileInitials,
    resolvedTheme,
    storageError,
  } = useSettings()

  // ========================================
  // ACTIVE SECTION STATE
  // ========================================

  const [activeSection, setActiveSection] =
    useState('profile')

  // ========================================
  // DERIVED VALUES
  // ========================================

  const currentSection =
    SETTINGS_SECTIONS.find(
      section => section.id === activeSection
    ) || SETTINGS_SECTIONS[0]

  const ActiveComponent =
    currentSection.component

  // ========================================
  // SECTION NAVIGATION
  // ========================================

  const handleSectionChange = (sectionId) => {

    setActiveSection(sectionId)

  }

  // ========================================
  // RENDER SETTINGS PAGE
  // ========================================

  return (

    <div className="cf-settings-page">

      {/* Page Header */}

      <header className="cf-settings-page-header">

        <div className="cf-settings-page-heading">

          <div className="cf-settings-page-icon">

            <SettingsIcon size={30} />

          </div>

          <div>

            <h1>Settings</h1>

            <p>
              Manage your account preferences,
              workspace and application settings.
            </p>

          </div>

        </div>

        <div className="cf-settings-version-label">

          <span />

          Version {APP_VERSION}

        </div>

      </header>

      {/* Workspace Profile Banner */}

      <div className="cf-settings-profile-banner">

        <div className="cf-settings-banner-avatar">

          {profileInitials}

        </div>

        <div className="cf-settings-banner-profile">

          <h2>{displayName}</h2>

          <p>{displayTitle}</p>

          <span>

            <ShieldCheck size={15} />

            Local Workspace Profile

          </span>

        </div>

        <div className="cf-settings-banner-details">

          <div className="cf-settings-banner-detail">

            <span>Workspace</span>

            <strong>Personal</strong>

          </div>

          <div className="cf-settings-banner-detail">

            <span>Appearance</span>

            <strong>

              {resolvedTheme === 'dark'
                ? 'Dark Mode'
                : 'Light Mode'}

            </strong>

          </div>

          <div className="cf-settings-banner-detail">

            <span>Storage</span>

            <strong>Local Browser</strong>

          </div>

        </div>

      </div>

      {/* Global Storage Error */}

      {storageError && (

        <div
          className="cf-settings-error-message"
          role="alert"
        >

          <AlertCircle size={20} />

          {storageError}

        </div>

      )}

      {/* Main Settings Layout */}

      <div className="cf-settings-layout">

        {/* Settings Navigation */}

        <aside className="cf-settings-sidebar">

          <SettingsNavigation
            activeSection={activeSection}
            onSectionChange={handleSectionChange}
          />

        </aside>

        {/* Dynamic Settings Content */}

        <div className="cf-settings-content">

          {/* Breadcrumb */}

          <div
            className="cf-settings-breadcrumb"
            aria-label="Current settings section"
          >

            <SettingsIcon size={16} />

            <span>Settings</span>

            <ChevronRight size={15} />

            <strong>

              {currentSection.title}

            </strong>

          </div>

          {/* Active Settings Component */}

          <div
            className="cf-settings-active-section"
            key={currentSection.id}
          >

            <ActiveComponent />

          </div>

        </div>

      </div>

      {/* Settings Page Footer */}

      <footer className="cf-settings-page-footer">

        <div>

          <ShieldCheck size={17} />

          <span>

            Your workspace data is currently
            stored locally in your browser.

          </span>

        </div>

        <span>

          {APP_NAME} · Version {APP_VERSION}

        </span>

      </footer>

    </div>

  )

}

export default Settings
