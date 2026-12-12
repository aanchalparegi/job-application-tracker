
import { useState, useRef } from 'react'

import {
  Database,
  Download,
  Upload,
  FileJson,
  BriefcaseBusiness,
  CalendarDays,
  Settings,
  HardDrive,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  X,
} from 'lucide-react'

import { useSettings } from '../context/SettingsContext'
import { restoreWorkspaceData } from '../utils/settingsUtils'
import {
  useApplications,
} from '../context/ApplicationContext'

import {
  useEvents,
} from '../context/EventContext'

import {
  createBackup,
  downloadBackup,
  readBackupFile,
  getStorageInformation,
  formatStorageSize,
  MAX_BACKUP_SIZE,
} from '../utils/settingsUtils'

// ========================================
// STORAGE STAT COMPONENT
// ========================================

function StorageStat({
  title,
  value,
  description,
  icon: Icon,
  color,
}) {

  return (

    <div className="cf-storage-stat">

      <div
        className="cf-storage-stat-icon"
        style={{
          color,
          background: `${color}15`,
        }}
      >

        <Icon size={22} />

      </div>

      <div className="cf-storage-stat-content">

        <span>{title}</span>

        <strong>{value}</strong>

        <p>{description}</p>

      </div>

    </div>

  )

}

// ========================================
// MAIN DATA MANAGEMENT COMPONENT
// ========================================

function DataManagement() {

  const {
  settings,
  restoreSettings,
} = useSettings()

const {
  applications,
  setApplications,
} = useApplications()

const {
  events,
  setEvents,
} = useEvents()

  const fileInputRef = useRef(null)

  const processingRef = useRef(false)

  // ========================================
  // STATE MANAGEMENT
  // ========================================

  const [isImporting, setIsImporting] =
    useState(false)

  const [pendingBackup, setPendingBackup] =
    useState(null)

  const [successMessage, setSuccessMessage] =
    useState('')

  const [errorMessage, setErrorMessage] =
    useState('')

  // ========================================
  // STORAGE INFORMATION
  // ========================================

  const storage = getStorageInformation()

  const storageItems = [
    {
      label: 'Job Applications',
      size: storage.applicationsSize,
      color: '#6366f1',
    },
    {
      label: 'Calendar Events',
      size: storage.eventsSize,
      color: '#22c55e',
    },
    {
      label: 'Settings & Profile',
      size: storage.settingsSize,
      color: '#f59e0b',
    },
  ]

  // ========================================
  // EXPORT BACKUP
  // ========================================

  const handleExport = () => {

    setErrorMessage('')
    setSuccessMessage('')

    try {

      const backup = createBackup({
        applications,
        events,
        settings,
      })

      const backupSize = new TextEncoder().encode(
        JSON.stringify(backup, null, 2)
      ).length

      if (backupSize > MAX_BACKUP_SIZE) {

        throw new Error(
          'Your backup exceeds the supported 10 MB restoration limit.'
        )

      }

      downloadBackup(backup)

      setSuccessMessage(
        'Your backup download has been initiated.'
      )

    } catch (error) {

      setErrorMessage(
        error.message ||
        'Unable to export your backup.'
      )

    }

  }

  // ========================================
  // SELECT BACKUP FILE
  // ========================================

  const handleImportClick = () => {

    setErrorMessage('')
    setSuccessMessage('')

    fileInputRef.current?.click()

  }

  // ========================================
  // READ AND VALIDATE BACKUP
  // ========================================

  const handleFileChange = async (event) => {

    const file = event.target.files?.[0]

    event.target.value = ''

    if (!file || processingRef.current) {

      return

    }

    processingRef.current = true

    setIsImporting(true)
    setErrorMessage('')
    setSuccessMessage('')
    setPendingBackup(null)

    try {

      const backupData =
        await readBackupFile(file)

      setPendingBackup({

        fileName: file.name,

        fileSize: file.size,

        data: backupData,

      })

    } catch (error) {

      setErrorMessage(
        error.message ||
        'Unable to read the selected backup.'
      )

    } finally {

      processingRef.current = false

      setIsImporting(false)

    }

  }

  // ========================================
  // CANCEL BACKUP RESTORATION
  // ========================================

  const handleCancelRestore = () => {

    setPendingBackup(null)

  }

  // ========================================
  // RESTORE BACKUP
  // ========================================

  
const handleRestore = () => {

  if (
    !pendingBackup ||
    isImporting ||
    processingRef.current
  ) {
    return
  }

  setErrorMessage('')
  setSuccessMessage('')

  // Verify context functions

  if (
    typeof setApplications !== 'function' ||
    typeof setEvents !== 'function' ||
    typeof restoreSettings !== 'function'
  ) {

    setErrorMessage(
      'Workspace restoration is not configured correctly.'
    )

    return

  }

  // Confirm workspace replacement

  const confirmed = window.confirm(

    'Restoring this backup will replace your current ' +
    'applications, calendar events and settings.\n\n' +

    `Current applications: ${applications.length}\n` +

    `Current calendar events: ${events.length}\n\n` +

    `Backup applications: ${pendingBackup.data.applications.length}\n` +

    `Backup calendar events: ${pendingBackup.data.events.length}\n\n` +

    'Make sure you have exported your current data ' +
    'before continuing.\n\n' +

    'Do you want to restore this backup?'

  )

  if (!confirmed) {
    return
  }

  processingRef.current = true

  setIsImporting(true)

  try {

    // Validate and persist workspace data

    const restoredData = restoreWorkspaceData(
      pendingBackup.data
    )

    // Synchronize application context

    setApplications(
      restoredData.applications
    )

    // Synchronize calendar context

    setEvents(
      restoredData.events
    )

    // Synchronize settings context

    restoreSettings(
      restoredData.settings
    )

    // Clear backup preview

    setPendingBackup(null)

    // Display success message

    setSuccessMessage(

      `Backup restored successfully. ` +

      `${restoredData.applications.length} applications, ` +

      `${restoredData.events.length} calendar events ` +

      `and your settings have been restored.`

    )

  } catch (error) {

    console.error(
      'Backup restoration error:',
      error
    )

    setErrorMessage(

      error.message ||

      'Unable to restore the selected backup.'

    )

  } finally {

    processingRef.current = false

    setIsImporting(false)

  }

}


    // Restoration will be connected to the
    // Application, Event and Settings contexts
    // during the application integration step.

 

  // ========================================
  // RENDER COMPONENT
  // ========================================

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <Database size={24} />

        </div>

        <div>

          <h2>Data & Backup</h2>

          <p>
            Manage, export and restore
            your CareerFlow workspace data.
          </p>

        </div>

      </div>

      {/* Storage Statistics */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Workspace Overview</h3>

          <p>
            Review the information currently
            stored in your browser.
          </p>

        </div>

        <div className="cf-storage-stats-grid">

          <StorageStat
            title="Applications"
            value={applications.length}
            description="Saved job applications"
            icon={BriefcaseBusiness}
            color="#6366f1"
          />

          <StorageStat
            title="Calendar Events"
            value={events.length}
            description="Saved career events"
            icon={CalendarDays}
            color="#16a34a"
          />

          <StorageStat
            title="Storage Used"
            value={formatStorageSize(storage.totalSize)}
            description="Estimated stored data size"
            icon={HardDrive}
            color="#0891b2"
          />

        </div>

      </div>

      {/* Storage Breakdown */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Storage Breakdown</h3>

          <p>
            Estimated storage used by
            each workspace category.
          </p>

        </div>

        <div className="cf-storage-breakdown">

          <div className="cf-storage-breakdown-header">

            <span>Total Stored Data</span>

            <strong>

              {formatStorageSize(storage.totalSize)}

            </strong>

          </div>

          <div
            className="cf-storage-progress-track"
            aria-hidden="true"
          >

            {storageItems.map(item => (

              <div
                key={item.label}
                style={{
                  background: item.color,
                  width: `${
                    storage.totalSize > 0
                      ? item.size /
                        storage.totalSize * 100
                      : 0
                  }%`,
                }}
              />

            ))}

          </div>

          <div className="cf-storage-breakdown-list">

            {storageItems.map(item => (

              <div
                className="cf-storage-breakdown-row"
                key={item.label}
              >

                <span
                  className="cf-storage-color-dot"
                  style={{
                    background: item.color,
                  }}
                />

                <span>{item.label}</span>

                <strong>

                  {formatStorageSize(item.size)}

                </strong>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Export Backup */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Export Workspace</h3>

          <p>
            Download a backup of your
            CareerFlow AI data.
          </p>

        </div>

        <div className="cf-data-action-card">

          <div className="cf-data-action-icon">

            <Download size={26} />

          </div>

          <div className="cf-data-action-content">

            <h3>Download Complete Backup</h3>

            <p>
              Export your applications,
              calendar events, profile and
              preferences into a JSON file.
            </p>

            <span className="cf-data-file-label">

              <FileJson size={15} />

              JSON Backup File

            </span>

          </div>

          <button
            type="button"
            className="cf-settings-primary-button"
            onClick={handleExport}
          >

            <Download size={17} />

            Export Backup

          </button>

        </div>

      </div>

      {/* Backup Contents */}

      <div className="cf-backup-contents">

        <h3>Included in your backup</h3>

        <div className="cf-backup-contents-grid">

          {[
            {
              label: 'Job applications',
              icon: BriefcaseBusiness,
            },
            {
              label: 'Calendar events',
              icon: CalendarDays,
            },
            {
              label: 'Profile information',
              icon: ShieldCheck,
            },
            {
              label: 'Application preferences',
              icon: Settings,
            },
            {
              label: 'Appearance settings',
              icon: Settings,
            },
            {
              label: 'Reminder preferences',
              icon: CalendarDays,
            },
          ].map(item => {

            const Icon = item.icon

            return (

              <div
                className="cf-backup-content-item"
                key={item.label}
              >

                <Icon size={17} />

                <span>{item.label}</span>

                <CheckCircle2 size={17} />

              </div>

            )

          })}

        </div>

      </div>

      {/* Import Backup */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Import & Restore</h3>

          <p>
            Select a previously exported
            CareerFlow AI backup.
          </p>

        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          disabled={isImporting}
          hidden
        />

        <div className="cf-data-action-card">

          <div className="cf-data-action-icon">

            <Upload size={26} />

          </div>

          <div className="cf-data-action-content">

            <h3>Restore From Backup</h3>

            <p>
              Select and validate a backup
              before restoring workspace data.
            </p>

            <span className="cf-data-file-label">

              <FileJson size={15} />

              JSON files up to 10 MB

            </span>

          </div>

          <button
            type="button"
            className="cf-settings-secondary-button"
            onClick={handleImportClick}
            disabled={isImporting}
          >

            {isImporting ? (

              <>

                <Loader2
                  size={17}
                  className="cf-settings-spinner"
                />

                Validating...

              </>

            ) : (

              <>

                <Upload size={17} />

                Import Backup

              </>

            )}

          </button>

        </div>

      </div>

      {/* Backup Validation Preview */}

      {pendingBackup && (

        <div className="cf-backup-preview">

          <div className="cf-backup-preview-header">

            <div className="cf-backup-preview-icon">

              <CheckCircle2 size={25} />

            </div>

            <div>

              <h3>Backup Validated</h3>

              <p>
                The selected file passed
                the initial backup checks.
              </p>

            </div>

            <button
              type="button"
              className="cf-backup-close-button"
              onClick={handleCancelRestore}
              aria-label="Close backup preview"
            >

              <X size={20} />

            </button>

          </div>

          <div className="cf-backup-file-information">

            <FileJson size={24} />

            <div>

              <strong>
                {pendingBackup.fileName}
              </strong>

              <p>

                {formatStorageSize(
                  pendingBackup.fileSize
                )}

              </p>

            </div>

          </div>

          <div className="cf-backup-preview-stats">

            <div>

              <strong>

                {pendingBackup.data.applications.length}

              </strong>

              <span>Applications</span>

            </div>

            <div>

              <strong>

                {pendingBackup.data.events.length}

              </strong>

              <span>Calendar Events</span>

            </div>

            <div>

              <strong>Included</strong>

              <span>Settings</span>

            </div>

          </div>

          <div className="cf-settings-warning-note">

            <AlertCircle size={21} />

            <div>

              <strong>
                Restoration will replace existing data
              </strong>

              <p>
                Export your current workspace
                before restoring another backup.
                Restoration will not merge records.
              </p>

            </div>

          </div>

          <div className="cf-settings-form-actions">

            <button
              type="button"
              className="cf-settings-secondary-button"
              onClick={handleCancelRestore}
            >

              Cancel

            </button>

            <button
              type="button"
              className="cf-settings-primary-button"
                  onClick={handleRestore}
                  disabled={isImporting || !pendingBackup}
            >

              <Upload size={17} />

              Restore Backup

            </button>

          </div>

        </div>

      )}

      {/* Success Message */}

      {successMessage && (

        <div
          className="cf-settings-success-message"
          role="status"
        >

          <CheckCircle2 size={19} />

          {successMessage}

        </div>

      )}

      {/* Error Message */}

      {errorMessage && (

        <div
          className="cf-settings-error-message"
          role="alert"
        >

          <AlertCircle size={19} />

          {errorMessage}

        </div>

      )}

      {/* Backup Privacy */}

      <div className="cf-settings-info-note">

        <ShieldCheck size={21} />

        <div>

          <strong>Keep your backups secure</strong>

          <p>
            Backup files may contain personal
            information and job application notes.
            They are not encrypted. Store them
            somewhere private and avoid uploading
            them to public repositories.
          </p>

        </div>

      </div>

      <div className="cf-settings-info-note">

        <Info size={21} />

        <div>

          <strong>Resume Lab privacy</strong>

          <p>
            Uploaded resume documents,
            extracted resume text and temporary
            Resume Lab analysis results are
            not included in workspace backups.
          </p>

        </div>

      </div>

    </section>

  )

}

export default DataManagement
