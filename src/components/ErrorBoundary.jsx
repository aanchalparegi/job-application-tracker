
import { Component } from 'react'
import {
  AlertTriangle,
  RefreshCw,
  LayoutDashboard,
} from 'lucide-react'
import '../styles/ErrorBoundary.css'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false,
    }
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error, errorInfo) {
    console.error(
      'CareerFlow AI rendering error:',
      error,
      errorInfo
    )
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
    })
  }

  handleReload = () => {
    window.location.reload()
  }

  handleGoToDashboard = () => {
    window.location.assign(
      import.meta.env.BASE_URL
    )
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <div className="cf-error-boundary">
        <div
          className="cf-error-boundary-content"
          role="alert"
        >
          <div className="cf-error-boundary-icon">
            <AlertTriangle
              size={38}
              aria-hidden="true"
            />
          </div>

          <span className="cf-error-boundary-label">
            Unexpected Error
          </span>

          <h2>Something went wrong</h2>

          <p>
            We encountered an unexpected issue while
            loading your career workspace.
            Please try again or reload the page.
          </p>

          <div className="cf-error-boundary-actions">
            <button
              type="button"
              className="cf-error-retry-button"
              onClick={this.handleRetry}
            >
              <RefreshCw size={17} />
              Try Again
            </button>

            <button
              type="button"
              className="cf-error-secondary-button"
              onClick={this.handleReload}
            >
              Reload Page
            </button>

            <button
              type="button"
              className="cf-error-secondary-button"
              onClick={this.handleGoToDashboard}
            >
              <LayoutDashboard size={17} />
              Go to Dashboard
            </button>
          </div>

          <div className="cf-error-boundary-footer">
            CareerFlow AI · Workspace Recovery
          </div>
        </div>
      </div>
    )
  }
}
