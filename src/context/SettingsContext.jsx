
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react'

import {
  createDefaultSettings,
  sanitizeSettings,
  validateProfile,
  loadSettings,
  saveSettings,
  applyAppearance,
  resolveTheme,
  getProfileInitials,
} from '../utils/settingsUtils'

// ========================================
// CREATE SETTINGS CONTEXT
// ========================================

const SettingsContext = createContext(null)

// ========================================
// SETTINGS PROVIDER
// ========================================

export function SettingsProvider({ children }) {

  // ========================================
  // STATE MANAGEMENT
  // ========================================

  const [settings, setSettings] = useState(
    () => loadSettings()
  )

  const [resolvedTheme, setResolvedTheme] =
    useState(
      () => resolveTheme(settings.appearance.theme)
    )

  const [storageError, setStorageError] =
    useState(null)

  // ========================================
  // AUTOMATIC SETTINGS PERSISTENCE
  // ========================================

  useEffect(() => {

    const saved = saveSettings(settings)

    if (saved) {

      setStorageError(null)

    } else {

      setStorageError(
        'Unable to save settings to browser storage.'
      )

    }

  }, [settings])

  // ========================================
  // APPLY APPEARANCE SETTINGS
  // ========================================

  useEffect(() => {

    const updateAppearance = () => {

      applyAppearance(settings.appearance)

      setResolvedTheme(
        resolveTheme(settings.appearance.theme)
      )

    }

    updateAppearance()

    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    const handleSystemThemeChange = () => {

      if (settings.appearance.theme === 'system') {

        updateAppearance()

      }

    }

    mediaQuery.addEventListener(
      'change',
      handleSystemThemeChange
    )

    return () => {

      mediaQuery.removeEventListener(
        'change',
        handleSystemThemeChange
      )

    }

  }, [settings.appearance])

  // ========================================
  // UPDATE SETTINGS SECTION
  // ========================================

  const updateSettingsSection = useCallback(
    (section, updates) => {

      if (
        ![
          'profile',
          'appearance',
          'notifications',
          'preferences',
        ].includes(section)
      ) {

        return

      }

      if (
        !updates ||
        typeof updates !== 'object' ||
        Array.isArray(updates)
      ) {

        return

      }

      setSettings(previousSettings => {

        const updatedSettings = {

          ...previousSettings,

          [section]: {

            ...previousSettings[section],

            ...updates,

          },

        }

        return sanitizeSettings(updatedSettings)

      })

    },
    []
  )

  // ========================================
  // UPDATE USER PROFILE
  // ========================================

  const updateProfile = useCallback(
    (profileUpdates) => {

      const updatedProfile = {

        ...settings.profile,

        ...profileUpdates,

      }

      const validation =
        validateProfile(updatedProfile)

      if (!validation.valid) {

        return validation

      }

      updateSettingsSection(
        'profile',
        updatedProfile
      )

      return {

        valid: true,

        errors: {},

      }

    },
    [settings.profile, updateSettingsSection]
  )

  // ========================================
  // UPDATE APPEARANCE
  // ========================================

  const updateAppearance = useCallback(
    (appearanceUpdates) => {

      updateSettingsSection(
        'appearance',
        appearanceUpdates
      )

    },
    [updateSettingsSection]
  )

  // ========================================
  // UPDATE NOTIFICATIONS
  // ========================================

  const updateNotifications = useCallback(
    (notificationUpdates) => {

      updateSettingsSection(
        'notifications',
        notificationUpdates
      )

    },
    [updateSettingsSection]
  )

  // ========================================
  // UPDATE APPLICATION PREFERENCES
  // ========================================

  const updatePreferences = useCallback(
    (preferenceUpdates) => {

      updateSettingsSection(
        'preferences',
        preferenceUpdates
      )

    },
    [updateSettingsSection]
  )

  // ========================================
  // CHANGE APPLICATION THEME
  // ========================================

  const setTheme = useCallback(
    (theme) => {

      updateAppearance({ theme })

    },
    [updateAppearance]
  )

  // ========================================
  // RESET INDIVIDUAL SETTINGS SECTION
  // ========================================

  const resetSettingsSection = useCallback(
    (section) => {

      const defaults = createDefaultSettings()

      if (
        !Object.prototype.hasOwnProperty.call(
          defaults,
          section
        )
      ) {

        return

      }

      setSettings(previousSettings => ({

        ...previousSettings,

        [section]: defaults[section],

      }))

    },
    []
  )

  // ========================================
  // RESET ALL SETTINGS
  // ========================================

  const resetSettings = useCallback(() => {

    setSettings(
      createDefaultSettings()
    )

  }, [])

  // ========================================
  // RESTORE SETTINGS FROM BACKUP
  // ========================================

  const restoreSettings = useCallback(
    (backupSettings) => {

      const sanitizedSettings =
        sanitizeSettings(backupSettings)

      setSettings(sanitizedSettings)

    },
    []
  )

  // ========================================
  // DERIVED PROFILE INFORMATION
  // ========================================

  const profile = settings.profile

  const displayName =
    profile.fullName || 'CareerFlow User'

  const displayTitle =
    profile.professionalTitle || 'Job Seeker'

  const profileInitials =
    getProfileInitials(profile.fullName)

  const isDarkMode =
    resolvedTheme === 'dark'

  // ========================================
  // CONTEXT VALUE
  // ========================================

  const value = {

    // Complete settings

    settings,

    // Individual sections

    profile: settings.profile,

    appearance: settings.appearance,

    notifications: settings.notifications,

    preferences: settings.preferences,

    // Derived profile information

    displayName,

    displayTitle,

    profileInitials,

    // Theme information

    resolvedTheme,

    isDarkMode,

    // Storage status

    storageError,

    // Update functions

    updateProfile,

    updateAppearance,

    updateNotifications,

    updatePreferences,

    setTheme,

    // Reset and restoration

    resetSettingsSection,

    resetSettings,

    restoreSettings,

  }

  // ========================================
  // PROVIDER
  // ========================================

  return (

    <SettingsContext.Provider value={value}>

      {children}

    </SettingsContext.Provider>

  )

}

// ========================================
// CUSTOM SETTINGS HOOK
// ========================================

export function useSettings() {

  const context = useContext(SettingsContext)

  if (!context) {

    throw new Error(
      'useSettings must be used within a SettingsProvider.'
    )

  }

  return context

}
