
import {
  Palette,
  Sun,
  Moon,
  Monitor,
  CheckCircle2,
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  Layers,
  Accessibility,
  RotateCcw,
  Info,
  AlertCircle,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'

// ========================================
// THEME OPTIONS
// ========================================

const THEMES = [
  {
    value: 'light',
    label: 'Light Mode',
    description: 'A clean and bright interface.',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark Mode',
    description: 'A darker interface with reduced brightness.',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System Default',
    description: 'Follow your device appearance settings.',
    icon: Monitor,
  },
]

// ========================================
// THEME PREVIEW COMPONENT
// ========================================

function ThemePreview({ theme }) {

  return (

    <div
      className={`cf-theme-preview cf-theme-preview-${theme}`}
      aria-hidden="true"
    >

      <div className="cf-theme-preview-sidebar">

        <div className="cf-theme-preview-logo">

          <Layers size={12} />

        </div>

        <div className="cf-theme-preview-nav active">

          <LayoutDashboard size={10} />

        </div>

        <div className="cf-theme-preview-nav">

          <BriefcaseBusiness size={10} />

        </div>

        <div className="cf-theme-preview-nav">

          <CalendarDays size={10} />

        </div>

      </div>

      <div className="cf-theme-preview-content">

        <div className="cf-theme-preview-heading" />

        <div className="cf-theme-preview-stats">

          <div />

          <div />

          <div />

        </div>

        <div className="cf-theme-preview-chart">

          {[30, 55, 40, 70, 48, 85, 65, 95].map(
            (height, index) => (

              <span
                key={index}
                style={{ height: `${height}%` }}
              />

            )
          )}

        </div>

      </div>

    </div>

  )

}

// ========================================
// THEME OPTION COMPONENT
// ========================================

function ThemeOption({
  option,
  selected,
  onSelect,
}) {

  const Icon = option.icon

  return (

    <button
      type="button"
      className={`cf-theme-option ${
        selected ? 'selected' : ''
      }`}
      onClick={() => onSelect(option.value)}
      aria-pressed={selected}
    >

      <ThemePreview theme={option.value} />

      <div className="cf-theme-option-details">

        <div className="cf-theme-option-title">

          <Icon size={18} />

          <strong>{option.label}</strong>

          {selected && (

            <CheckCircle2
              size={19}
              className="cf-theme-selected-icon"
            />

          )}

        </div>

        <p>{option.description}</p>

      </div>

    </button>

  )

}

// ========================================
// PREFERENCE TOGGLE COMPONENT
// ========================================

function PreferenceToggle({
  title,
  description,
  icon: Icon,
  checked,
  onChange,
}) {

  return (

    <div className="cf-settings-toggle-row">

      <div className="cf-settings-toggle-information">

        <div className="cf-settings-toggle-icon">

          <Icon size={21} />

        </div>

        <div>

          <h3>{title}</h3>

          <p>{description}</p>

        </div>

      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        className={`cf-settings-toggle ${
          checked ? 'enabled' : ''
        }`}
        onClick={() => onChange(!checked)}
      >

        <span className="cf-settings-toggle-thumb" />

      </button>

    </div>

  )

}

// ========================================
// MAIN APPEARANCE SETTINGS
// ========================================

function AppearanceSettings() {

  const {
    appearance,
    resolvedTheme,
    setTheme,
    updateAppearance,
    resetSettingsSection,
    storageError,
  } = useSettings()

  // ========================================
  // RESET APPEARANCE
  // ========================================

  const handleReset = () => {

    const confirmed = window.confirm(
      'Restore the default appearance settings?'
    )

    if (!confirmed) {

      return

    }

    resetSettingsSection('appearance')

  }

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <Palette size={24} />

        </div>

        <div>

          <h2>Appearance</h2>

          <p>
            Customize the look and feel of
            your CareerFlow workspace.
          </p>

        </div>

      </div>

      {/* Theme Selection */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Application Theme</h3>

          <p>
            Choose your preferred color theme.
          </p>

        </div>

        <div className="cf-theme-options-grid">

          {THEMES.map(option => (

            <ThemeOption
              key={option.value}
              option={option}
              selected={
                appearance.theme === option.value
              }
              onSelect={setTheme}
            />

          ))}

        </div>

      </div>

      {/* Current Theme Information */}

      <div className="cf-current-theme-information">

        {resolvedTheme === 'dark'
          ? <Moon size={19} />
          : <Sun size={19} />}

        <div>

          <strong>
            Current appearance:
            {' '}
            {resolvedTheme === 'dark'
              ? 'Dark Mode'
              : 'Light Mode'}
          </strong>

          <p>

            {appearance.theme === 'system'

              ? 'Your appearance follows your device settings.'

              : 'Your selected theme is applied to your workspace.'}

          </p>

        </div>

      </div>

      {/* Display Preferences */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Display Preferences</h3>

          <p>
            Adjust spacing and visual effects.
          </p>

        </div>

        <div className="cf-settings-toggle-list">

          <PreferenceToggle
            title="Compact Mode"
            description="Reduce spacing to display more information on your screen."
            icon={Layers}
            checked={appearance.compactMode}
            onChange={value => {

              updateAppearance({
                compactMode: value,
              })

            }}
          />

          <PreferenceToggle
            title="Reduce Motion"
            description="Minimize animations and visual transitions for a more comfortable experience."
            icon={Accessibility}
            checked={appearance.reduceMotion}
            onChange={value => {

              updateAppearance({
                reduceMotion: value,
              })

            }}
          />

        </div>

      </div>

      {/* Automatic Saving Information */}

      {storageError ? (

        <div
          className="cf-settings-error-message"
          role="alert"
        >

          <AlertCircle size={18} />

          {storageError}

        </div>

      ) : (

        <div className="cf-settings-info-note">

          <Info size={20} />

          <div>

            <strong>
              Changes are saved automatically
            </strong>

            <p>
              Your appearance preferences are
              stored in your browser and will
              be restored when you return.
            </p>

          </div>

        </div>

      )}

      {/* Reset Appearance */}

      <div className="cf-settings-reset-section">

        <div>

          <h3>Reset Appearance</h3>

          <p>
            Restore the default theme and
            display preferences.
          </p>

        </div>

        <button
          type="button"
          className="cf-settings-danger-outline-button"
          onClick={handleReset}
        >

          <RotateCcw size={16} />

          Reset Appearance

        </button>

      </div>

    </section>

  )

}

export default AppearanceSettings
