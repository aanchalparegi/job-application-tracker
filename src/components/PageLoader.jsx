
import { LoaderCircle } from 'lucide-react'
import '../styles/PageLoader.css'

export default function PageLoader({
  message = 'Loading your workspace...',
}) {
  return (
    <div
      className="cf-page-loader"
      role="status"
      aria-live="polite"
    >
      <div className="cf-page-loader-content">
        <div className="cf-page-loader-icon">
          <LoaderCircle
            size={36}
            aria-hidden="true"
          />
        </div>

        <h2>CareerFlow AI</h2>

        <p>{message}</p>

        <div
          className="cf-page-loader-progress"
          aria-hidden="true"
        >
          <span />
        </div>

        <small>
          Preparing your career workspace
        </small>
      </div>
    </div>
  )
}
