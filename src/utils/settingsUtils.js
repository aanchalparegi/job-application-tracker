
// ========================================
// CAREERFLOW AI - SETTINGS UTILITIES
// ========================================

export const APP_NAME = 'CareerFlow AI'
export const APP_VERSION = '1.0.0'

export const SETTINGS_STORAGE_KEY = 'careerflow_settings'
export const APPLICATIONS_STORAGE_KEY = 'applications'
export const EVENTS_STORAGE_KEY = 'careerflow_events'

export const BACKUP_VERSION = 1
export const MAX_BACKUP_SIZE = 10 * 1024 * 1024

// ========================================
// AVAILABLE OPTIONS
// ========================================

export const THEME_OPTIONS = [
  { value: 'light', label: 'Light Mode' },
  { value: 'dark', label: 'Dark Mode' },
  { value: 'system', label: 'System Default' },
]

export const STATUS_OPTIONS = [
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
]

export const PRIORITY_OPTIONS = [
  'Low',
  'Medium',
  'High',
]

export const VIEW_OPTIONS = [
  { value: 'table', label: 'Table View' },
  { value: 'card', label: 'Card View' },
]

export const REMINDER_OPTIONS = [
  { value: 0, label: 'Same day' },
  { value: 1, label: '1 day before' },
  { value: 2, label: '2 days before' },
  { value: 3, label: '3 days before' },
  { value: 7, label: '1 week before' },
]

// ========================================
// DEFAULT SETTINGS
// ========================================

export const DEFAULT_SETTINGS = {

  profile: {
    fullName: '',
    email: '',
    professionalTitle: '',
    location: '',
    careerObjective: '',
  },

  appearance: {
    theme: 'light',
    compactMode: false,
    reduceMotion: false,
  },

  notifications: {
    enabled: true,
    interviewReminders: true,
    followUpReminders: true,
    deadlineReminders: true,
    assessmentReminders: true,
    reminderDays: 1,
  },

  preferences: {
    defaultStatus: 'Applied',
    defaultPriority: 'Medium',
    defaultView: 'table',
    confirmBeforeDelete: true,
  },

}

// ========================================
// GENERAL VALIDATION HELPERS
// ========================================

function isObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )
}

function safeString(value, maxLength = 150) {
  return typeof value === 'string'
    ? value.trim().slice(0, maxLength)
    : ''
}

function safeBoolean(value, fallback) {
  return typeof value === 'boolean'
    ? value
    : fallback
}

function safeOption(value, options, fallback) {
  return options.includes(value)
    ? value
    : fallback
}

// ========================================
// CREATE DEFAULT SETTINGS
// ========================================

export function createDefaultSettings() {
  return JSON.parse(
    JSON.stringify(DEFAULT_SETTINGS)
  )
}

// ========================================
// PROFILE VALIDATION
// ========================================

export function validateProfile(profile) {

  const errors = {}

  if (!isObject(profile)) {
    return {
      valid: false,
      errors: {
        profile: 'Invalid profile information.',
      },
    }
  }

  if (
    profile.email &&
    (
      typeof profile.email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        profile.email.trim()
      )
    )
  ) {
    errors.email = 'Please enter a valid email address.'
  }

  if ((profile.fullName || '').length > 100) {
    errors.fullName =
      'Name must not exceed 100 characters.'
  }

  if ((profile.careerObjective || '').length > 1000) {
    errors.careerObjective =
      'Career objective must not exceed 1000 characters.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }

}

// ========================================
// SANITIZE SETTINGS
// ========================================

export function sanitizeSettings(settings) {

  const defaults = createDefaultSettings()

  if (!isObject(settings)) {
    return defaults
  }

  const profile = isObject(settings.profile)
    ? settings.profile
    : {}

  const appearance = isObject(settings.appearance)
    ? settings.appearance
    : {}

  const notifications = isObject(settings.notifications)
    ? settings.notifications
    : {}

  const preferences = isObject(settings.preferences)
    ? settings.preferences
    : {}

  return {

    profile: {

      fullName: safeString(profile.fullName, 100),

      email: safeString(profile.email, 254),

      professionalTitle: safeString(
        profile.professionalTitle,
        150
      ),

      location: safeString(profile.location, 150),

      careerObjective: safeString(
        profile.careerObjective,
        1000
      ),

    },

    appearance: {

      theme: safeOption(
        appearance.theme,
        THEME_OPTIONS.map(option => option.value),
        defaults.appearance.theme
      ),

      compactMode: safeBoolean(
        appearance.compactMode,
        defaults.appearance.compactMode
      ),

      reduceMotion: safeBoolean(
        appearance.reduceMotion,
        defaults.appearance.reduceMotion
      ),

    },

    notifications: {

      enabled: safeBoolean(
        notifications.enabled,
        defaults.notifications.enabled
      ),

      interviewReminders: safeBoolean(
        notifications.interviewReminders,
        defaults.notifications.interviewReminders
      ),

      followUpReminders: safeBoolean(
        notifications.followUpReminders,
        defaults.notifications.followUpReminders
      ),

      deadlineReminders: safeBoolean(
        notifications.deadlineReminders,
        defaults.notifications.deadlineReminders
      ),

      assessmentReminders: safeBoolean(
        notifications.assessmentReminders,
        defaults.notifications.assessmentReminders
      ),

      reminderDays: safeOption(
        notifications.reminderDays,
        REMINDER_OPTIONS.map(option => option.value),
        defaults.notifications.reminderDays
      ),

    },

    preferences: {

      defaultStatus: safeOption(
        preferences.defaultStatus,
        STATUS_OPTIONS,
        defaults.preferences.defaultStatus
      ),

      defaultPriority: safeOption(
        preferences.defaultPriority,
        PRIORITY_OPTIONS,
        defaults.preferences.defaultPriority
      ),

      defaultView: safeOption(
        preferences.defaultView,
        VIEW_OPTIONS.map(option => option.value),
        defaults.preferences.defaultView
      ),

      confirmBeforeDelete: safeBoolean(
        preferences.confirmBeforeDelete,
        defaults.preferences.confirmBeforeDelete
      ),

    },

  }

}

// ========================================
// LOCAL STORAGE MANAGEMENT
// ========================================

export function loadSettings() {

  try {

    const storedSettings = localStorage.getItem(
      SETTINGS_STORAGE_KEY
    )

    if (!storedSettings) {
      return createDefaultSettings()
    }

    return sanitizeSettings(
      JSON.parse(storedSettings)
    )

  } catch (error) {

    console.warn('Unable to load settings:', error)

    return createDefaultSettings()

  }

}

export function saveSettings(settings) {

  try {

    localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify(
        sanitizeSettings(settings)
      )
    )

    return true

  } catch (error) {

    console.error('Unable to save settings:', error)

    return false

  }

}

// ========================================
// PROFILE INITIALS
// ========================================

export function getProfileInitials(fullName) {

  if (
    typeof fullName !== 'string' ||
    !fullName.trim()
  ) {
    return 'CF'
  }

  const names = fullName
    .trim()
    .split(/\s+/)

  if (names.length === 1) {

    return names[0]
      .substring(0, 2)
      .toUpperCase()

  }

  return (
    names[0][0] +
    names[names.length - 1][0]
  ).toUpperCase()

}

// ========================================
// THEME MANAGEMENT
// ========================================

export function resolveTheme(theme) {

  if (theme === 'system') {

    return window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
      ? 'dark'
      : 'light'

  }

  return theme === 'dark'
    ? 'dark'
    : 'light'

}

export function applyAppearance(appearance) {

  const resolvedTheme = resolveTheme(
    appearance.theme
  )

  const root = document.documentElement

  root.dataset.theme = resolvedTheme

  root.style.colorScheme = resolvedTheme

  root.classList.toggle(
    'cf-compact-mode',
    appearance.compactMode
  )

  root.classList.toggle(
    'cf-reduce-motion',
    appearance.reduceMotion
  )

}

// ========================================
// BACKUP CREATION
// ========================================

export function createBackup({
  applications = [],
  events = [],
  settings = createDefaultSettings(),
} = {}) {

  return {

    application: APP_NAME,

    version: BACKUP_VERSION,

    appVersion: APP_VERSION,

    exportedAt: new Date().toISOString(),

    data: {
      applications,
      events,
      settings: sanitizeSettings(settings),
    },

  }

}

// ========================================
// BACKUP VALIDATION HELPERS
// ========================================

function isValidId(id) {

  return (

    (
      typeof id === 'string' &&
      id.trim().length > 0
    ) ||

    (
      typeof id === 'number' &&
      Number.isFinite(id)
    )

  )

}

function isValidDate(value) {

  if (
    typeof value !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false
  }

  const date = new Date(
    `${value}T00:00:00.000Z`
  )

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  )

}

function hasUniqueIds(items) {

  const ids = items.map(
    item => String(item.id)
  )

  return new Set(ids).size === ids.length

}

// ========================================
// OPTIONAL FIELD VALIDATION
// ========================================

function isOptionalString(value) {

  return (
    value === undefined ||
    value === null ||
    typeof value === 'string'
  )

}

function isOptionalDate(value) {

  return (
    value === undefined ||
    value === null ||
    value === '' ||
    isValidDate(value)
  )

}

function isOptionalUrl(value) {

  if (
    value === undefined ||
    value === null ||
    value === ''
  ) {
    return true
  }

  if (typeof value !== 'string') {
    return false
  }

  try {

    const url = new URL(value)

    return ['http:', 'https:'].includes(
      url.protocol
    )

  } catch {

    return false

  }

}

function hasValidTextFields(record, fields) {

  return fields.every(field =>
    isOptionalString(record[field])
  )

}

// ========================================
// APPLICATION VALIDATION
// ========================================

function isValidApplication(application) {

  return (

    isObject(application) &&

    isValidId(application.id) &&

    typeof application.jobTitle === 'string' &&

    application.jobTitle.trim().length > 0 &&

    typeof application.company === 'string' &&

    application.company.trim().length > 0 &&

    STATUS_OPTIONS.includes(application.status) &&

    PRIORITY_OPTIONS.includes(application.priority) &&

    isOptionalDate(application.applicationDate) &&

    hasValidTextFields(application, [
      'location',
      'salary',
      'employmentType',
      'notes',
      'createdAt',
      'updatedAt',
    ]) &&

    isOptionalUrl(application.jobUrl)

  )

}

// ========================================
// CALENDAR EVENT VALIDATION
// ========================================

function isValidEvent(event) {

  return (

    isObject(event) &&

    isValidId(event.id) &&

    typeof event.title === 'string' &&

    event.title.trim().length > 0 &&

    isValidDate(event.date) &&

    [
      'Interview',
      'Follow-up',
      'Deadline',
      'Assessment',
      'Other',
    ].includes(event.type) &&

    typeof event.completed === 'boolean' &&

    hasValidTextFields(event, [
      'company',
      'location',
      'notes',
      'createdAt',
      'updatedAt',
    ]) &&

    isOptionalUrl(event.meetingUrl) &&

    (
      event.applicationId === undefined ||
      event.applicationId === null ||
      event.applicationId === '' ||
      isValidId(event.applicationId)
    ) &&

    (
      event.time === undefined ||
      event.time === null ||
      event.time === '' ||

      (
        typeof event.time === 'string' &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(
          event.time
        )
      )
    )

  )

}

// ========================================
// VALIDATE BACKUP STRUCTURE
// ========================================

export function validateBackup(backup) {

  if (!isObject(backup)) {

    return {
      valid: false,
      error: 'Invalid backup file.',
    }

  }

  if (backup.application !== APP_NAME) {

    return {
      valid: false,
      error: 'This is not a CareerFlow AI backup.',
    }

  }

  if (backup.version !== BACKUP_VERSION) {

    return {
      valid: false,
      error: 'Unsupported backup version.',
    }

  }

  if (!isObject(backup.data)) {

    return {
      valid: false,
      error: 'Backup data is missing.',
    }

  }

  const {
    applications,
    events,
    settings,
  } = backup.data

  if (
    !Array.isArray(applications) ||
    !Array.isArray(events) ||
    !isObject(settings)
  ) {

    return {
      valid: false,
      error: 'Backup data structure is invalid.',
    }

  }

  if (
    !applications.every(isValidApplication) ||
    !hasUniqueIds(applications)
  ) {

    return {
      valid: false,
      error: 'Backup contains invalid or duplicate applications.',
    }

  }

  if (
    !events.every(isValidEvent) ||
    !hasUniqueIds(events)
  ) {

    return {
      valid: false,
      error: 'Backup contains invalid or duplicate events.',
    }

  }

  // Preserve valid application-event relationships

  const applicationIds = new Map(
    applications.map(application => [
      String(application.id),
      application.id,
    ])
  )

  const restoredEvents = events.map(event => ({

    ...event,

    applicationId:
      event.applicationId == null ||
      event.applicationId === ''
        ? ''
        : applicationIds.get(
            String(event.applicationId)
          ) ?? '',

  }))

  return {

    valid: true,

    error: null,

    data: {

      applications,

      events: restoredEvents,

      settings: sanitizeSettings(settings),

    },

  }

}

// ========================================
// READ BACKUP FILE
// ========================================

export async function readBackupFile(file) {

  if (!file) {

    throw new Error(
      'Please select a backup file.'
    )

  }

  if (!file.name.toLowerCase().endsWith('.json')) {

    throw new Error(
      'Please select a JSON backup file.'
    )

  }

  if (file.size > MAX_BACKUP_SIZE) {

    throw new Error(
      'Backup file exceeds the 10 MB limit.'
    )

  }

  let backup

  try {

    const text = await file.text()

    backup = JSON.parse(text)

  } catch {

    throw new Error(
      'Unable to read the JSON backup file.'
    )

  }

  const validation = validateBackup(backup)

  if (!validation.valid) {

    throw new Error(validation.error)

  }

  return validation.data

}

// ========================================
// DOWNLOAD BACKUP FILE
// ========================================

export function downloadBackup(backup) {

  const content = JSON.stringify(
    backup,
    null,
    2
  )

  const blob = new Blob(
    [content],
    { type: 'application/json' }
  )

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  const date = new Date()
    .toISOString()
    .slice(0, 10)

  link.href = url

  link.download =
    `CareerFlow_Backup_${date}.json`

  document.body.appendChild(link)

  link.click()

  link.remove()

  setTimeout(() => {

    URL.revokeObjectURL(url)

  }, 1000)

}

// ========================================
// STORAGE INFORMATION
// ========================================

export function getStorageInformation() {

  try {

    const encoder = new TextEncoder()

    const getSize = key => {

      const value =
        localStorage.getItem(key) || ''

      return encoder.encode(value).length

    }

    const applicationsSize = getSize(
      APPLICATIONS_STORAGE_KEY
    )

    const eventsSize = getSize(
      EVENTS_STORAGE_KEY
    )

    const settingsSize = getSize(
      SETTINGS_STORAGE_KEY
    )

    return {

      applicationsSize,

      eventsSize,

      settingsSize,

      totalSize:
        applicationsSize +
        eventsSize +
        settingsSize,

    }

  } catch {

    return {

      applicationsSize: 0,

      eventsSize: 0,

      settingsSize: 0,

      totalSize: 0,

    }

  }

}

// ========================================
// FORMAT STORAGE SIZE
// ========================================

export function formatStorageSize(bytes) {

  if (!Number.isFinite(bytes) || bytes <= 0) {

    return '0 Bytes'

  }

  const units = [
    'Bytes',
    'KB',
    'MB',
    'GB',
  ]

  const index = Math.min(

    Math.floor(
      Math.log(bytes) / Math.log(1024)
    ),

    units.length - 1

  )

  return (
    Number(
      (bytes / Math.pow(1024, index))
        .toFixed(2)
    ) +
    ' ' +
    units[index]
  )

}

// ========================================
// SAFE WORKSPACE STORAGE RESTORATION
// ========================================

export function restoreWorkspaceData(data) {

  // Validate incoming workspace data

  const validation = validateBackup({
    application: APP_NAME,
    version: BACKUP_VERSION,
    data,
  })

  if (!validation.valid) {

    throw new Error(validation.error)

  }

  const restoredData = validation.data

  // Prepare storage values

  const storageEntries = [

    [
      APPLICATIONS_STORAGE_KEY,
      JSON.stringify(restoredData.applications),
    ],

    [
      EVENTS_STORAGE_KEY,
      JSON.stringify(restoredData.events),
    ],

    [
      SETTINGS_STORAGE_KEY,
      JSON.stringify(restoredData.settings),
    ],

  ]

  // Preserve existing storage values

  const previousValues = new Map()

  try {

    for (const [key] of storageEntries) {

      previousValues.set(
        key,
        localStorage.getItem(key)
      )

    }

  } catch (error) {

    console.error(
      'Unable to access workspace storage:',
      error
    )

    throw new Error(
      'Unable to access browser storage. No data was changed.'
    )

  }

  // Track successfully modified keys

  const modifiedKeys = []

  try {

    // Write validated workspace data

    for (const [key, value] of storageEntries) {

      localStorage.setItem(key, value)

      modifiedKeys.push(key)

    }

    // Verify saved values

    for (const [key, value] of storageEntries) {

      if (localStorage.getItem(key) !== value) {

        throw new Error(
          `Storage verification failed for ${key}.`
        )

      }

    }

    return restoredData

  } catch (error) {

    console.error(
      'Workspace restoration failed:',
      error
    )

    // Attempt to restore previous values

    let rollbackFailed = false

    for (const key of modifiedKeys.reverse()) {

      try {

        const previousValue =
          previousValues.get(key)

        if (previousValue === null) {

          localStorage.removeItem(key)

        } else {

          localStorage.setItem(
            key,
            previousValue
          )

        }

        if (
          localStorage.getItem(key) !== previousValue
        ) {

          rollbackFailed = true

        }

      } catch (rollbackError) {

        rollbackFailed = true

        console.error(
          'Storage rollback failed:',
          rollbackError
        )

      }

    }

    if (rollbackFailed) {

      throw new Error(
        'Restoration failed and some previous data could not be recovered. Keep your backup file and do not refresh the application.'
      )

    }

    throw new Error(
      'Unable to restore the backup. Your previous stored data has been preserved.'
    )

  }

}
