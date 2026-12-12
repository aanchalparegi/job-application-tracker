
import {
  Info,
  Layers,
  GitFork as Github,
  ExternalLink,
  Code2,
  Database,
  Brain,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Globe,
  User,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  FileText,
  Kanban,
  Settings,
  Server,
  Mail,
  Rocket,
  Heart,
} from 'lucide-react'

import {
  APP_NAME,
  APP_VERSION,
} from '../utils/settingsUtils'

// ========================================
// PROJECT INFORMATION
// ========================================

const PROJECT_INFO = {
  developer: 'Aanchal Paregi',

  repository:
    'https://github.com/aanchalparegi/job-application-tracker',

  githubProfile:
    'https://github.com/aanchalparegi',

  developmentStage:
    'Frontend Development',

  architecture:
    'Local-first React application',
}

// ========================================
// CURRENT TECHNOLOGY STACK
// ========================================

const TECHNOLOGIES = [
  {
    name: 'React',
    category: 'Frontend',
    description:
      'Component-based user interface development.',
    color: '#0891b2',
    icon: Code2,
  },
  {
    name: 'JavaScript',
    category: 'Programming Language',
    description:
      'Application logic and interactive functionality.',
    color: '#ca8a04',
    icon: Code2,
  },
  {
    name: 'Vite',
    category: 'Build Tool',
    description:
      'Development server and production bundling.',
    color: '#7c3aed',
    icon: Layers,
  },
  {
    name: 'React Router',
    category: 'Navigation',
    description:
      'Client-side routing and page navigation.',
    color: '#dc2626',
    icon: Globe,
  },
  {
    name: 'Recharts',
    category: 'Data Visualization',
    description:
      'Interactive charts and career analytics.',
    color: '#16a34a',
    icon: ChartNoAxesCombined,
  },
  {
    name: 'dnd-kit',
    category: 'Interaction',
    description:
      'Drag-and-drop application pipeline.',
    color: '#2563eb',
    icon: Kanban,
  },
  {
    name: 'FullCalendar',
    category: 'Scheduling',
    description:
      'Interactive calendar and event management.',
    color: '#0891b2',
    icon: CalendarDays,
  },
  {
    name: 'PDF.js',
    category: 'Document Processing',
    description:
      'Browser-based PDF text extraction.',
    color: '#dc2626',
    icon: FileText,
  },
  {
    name: 'Mammoth.js',
    category: 'Document Processing',
    description:
      'DOCX resume text extraction.',
    color: '#2563eb',
    icon: FileText,
  },
  {
    name: 'React Context API',
    category: 'State Management',
    description:
      'Shared application state and preferences.',
    color: '#6366f1',
    icon: Layers,
  },
  {
    name: 'LocalStorage',
    category: 'Data Persistence',
    description:
      'Browser-based workspace data storage.',
    color: '#d97706',
    icon: Database,
  },
  {
    name: 'Lucide React',
    category: 'User Interface',
    description:
      'Consistent and accessible interface icons.',
    color: '#9333ea',
    icon: Layers,
  },
]

// ========================================
// CURRENT FEATURES
// ========================================

const CURRENT_FEATURES = [
  {
    title: 'Career Dashboard',
    description:
      'Application statistics, recent activity and visual summaries.',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Application Management',
    description:
      'Create, edit, search, filter and export job applications.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Application Pipeline',
    description:
      'Interactive drag-and-drop Kanban board.',
    icon: Kanban,
  },
  {
    title: 'Career Calendar',
    description:
      'Schedule interviews, assessments, deadlines and follow-ups.',
    icon: CalendarDays,
  },
  {
    title: 'Career Analytics',
    description:
      'Application trends, distributions and rule-based career insights.',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Resume Lab',
    description:
      'Local resume extraction, keyword matching, skill analysis and recommendations.',
    icon: Brain,
  },
]

// ========================================
// DEVELOPMENT ROADMAP
// ========================================

const ROADMAP = [
  {
    title: 'Frontend Development',
    description:
      'Professional interface, settings, accessibility and responsive layouts.',
    icon: Layers,
    status: 'In Progress',
  },
  {
    title: 'Backend API',
    description:
      'Node.js, Express.js and REST API development.',
    icon: Server,
    status: 'Planned',
  },
  {
    title: 'Database & Authentication',
    description:
      'MongoDB, user accounts and protected workspace data.',
    icon: Database,
    status: 'Planned',
  },
  {
    title: 'Python NLP Engine',
    description:
      'TF-IDF, cosine similarity and improved resume matching.',
    icon: Brain,
    status: 'Planned',
  },
  {
    title: 'Email Integration',
    description:
      'Optional Gmail integration and application email classification.',
    icon: Mail,
    status: 'Planned',
  },
  {
    title: 'Testing & Security',
    description:
      'Automated testing, API security and CI/CD workflows.',
    icon: ShieldCheck,
    status: 'Planned',
  },
  {
    title: 'Public Deployment',
    description:
      'Deploy the application using suitable free-tier hosting services.',
    icon: Rocket,
    status: 'Planned',
  },
]

// ========================================
// TECHNOLOGY CARD
// ========================================

function TechnologyCard({
  name,
  category,
  description,
  color,
  icon: Icon,
}) {

  return (

    <article className="cf-about-technology-card">

      <div
        className="cf-about-technology-icon"
        style={{
          color,
          background: `${color}15`,
        }}
      >

        <Icon size={23} />

      </div>

      <div className="cf-about-technology-content">

        <h3>{name}</h3>

        <span>{category}</span>

        <p>{description}</p>

      </div>

    </article>

  )

}

// ========================================
// MAIN ABOUT SETTINGS
// ========================================

function AboutSettings() {

  return (

    <section className="cf-settings-panel">

      {/* Section Header */}

      <div className="cf-settings-panel-header">

        <div className="cf-settings-panel-icon">

          <Info size={24} />

        </div>

        <div>

          <h2>About CareerFlow AI</h2>

          <p>
            Learn about the application,
            its technology and development roadmap.
          </p>

        </div>

      </div>

      {/* Application Branding */}

      <div className="cf-about-hero">

        <div className="cf-about-logo">

          <Layers size={38} />

        </div>

        <div className="cf-about-hero-content">

          <h2>{APP_NAME}</h2>

          <p>
            Your intelligent career management workspace.
          </p>

          <div className="cf-about-version-row">

            <span className="cf-about-version">

              Version {APP_VERSION}

            </span>

            <span className="cf-about-development-status">

              <span />

              In Development

            </span>

          </div>

        </div>

      </div>

      {/* Application Description */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Our Purpose</h3>

        </div>

        <div className="cf-about-description">

          <p>
            CareerFlow AI is a career management
            application designed to help job seekers
            organize their applications, track
            interviews, manage deadlines and
            understand their job search progress.
          </p>

          <p>
            The platform combines application
            tracking, interactive analytics,
            career scheduling and resume analysis
            into a single workspace.
          </p>

          <p>
            Its long-term goal is to provide
            a personalized career management
            experience through intelligent
            automation and natural language
            processing.
          </p>

        </div>

      </div>

      {/* Application Information */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Application Information</h3>

        </div>

        <div className="cf-preferences-summary">

          <div className="cf-preference-summary-row">

            <span>Application Name</span>

            <strong>{APP_NAME}</strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Application Version</span>

            <strong>{APP_VERSION}</strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Development Stage</span>

            <strong>
              {PROJECT_INFO.developmentStage}
            </strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Architecture</span>

            <strong>
              {PROJECT_INFO.architecture}
            </strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Data Storage</span>

            <strong>Browser LocalStorage</strong>

          </div>

          <div className="cf-preference-summary-row">

            <span>Resume Analysis Engine</span>

            <strong>Local Rule-Based Matching</strong>

          </div>

        </div>

      </div>

      {/* Current Features */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Current Features</h3>

          <p>
            Explore the capabilities developed
            in CareerFlow AI.
          </p>

        </div>

        <div className="cf-about-features-grid">

          {CURRENT_FEATURES.map(feature => {

            const Icon = feature.icon

            return (

              <article
                className="cf-about-feature-card"
                key={feature.title}
              >

                <div className="cf-about-feature-icon">

                  <Icon size={23} />

                </div>

                <div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </div>

                <CheckCircle2
                  size={19}
                  className="cf-about-feature-check"
                />

              </article>

            )

          })}

          <article className="cf-about-feature-card">

            <div className="cf-about-feature-icon">

              <Settings size={23} />

            </div>

            <div>

              <h3>Settings & Preferences</h3>

              <p>
                Profile, appearance, data management
                and workspace customization.
                Currently under integration.
              </p>

            </div>

            <Clock size={19} />

          </article>

        </div>

      </div>

      {/* Technology Stack */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Technology Stack</h3>

          <p>
            Technologies and libraries currently
            used in this project.
          </p>

        </div>

        <div className="cf-about-technologies-grid">

          {TECHNOLOGIES.map(technology => (

            <TechnologyCard
              key={technology.name}
              {...technology}
            />

          ))}

        </div>

      </div>

      {/* Development Roadmap */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Development Roadmap</h3>

          <p>
            Current development progress
            and planned improvements.
          </p>

        </div>

        <div className="cf-about-roadmap">

          {ROADMAP.map((phase, index) => {

            const Icon = phase.icon

            return (

              <article
                className="cf-about-roadmap-item"
                key={phase.title}
              >

                <div className="cf-about-roadmap-number">

                  {String(index + 1).padStart(2, '0')}

                </div>

                <div className="cf-about-roadmap-icon">

                  <Icon size={22} />

                </div>

                <div className="cf-about-roadmap-content">

                  <h3>{phase.title}</h3>

                  <p>{phase.description}</p>

                </div>

                <span
                  className={`cf-about-roadmap-status ${
                    phase.status === 'In Progress'
                      ? 'in-progress'
                      : 'planned'
                  }`}
                >

                  {phase.status}

                </span>

              </article>

            )

          })}

        </div>

      </div>

      {/* Developer Information */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Developer</h3>

          <p>
            Meet the developer behind CareerFlow AI.
          </p>

        </div>

        <div className="cf-about-developer-card">

          <div className="cf-about-developer-avatar">

            AP

          </div>

          <div className="cf-about-developer-content">

            <h3>{PROJECT_INFO.developer}</h3>

            <span>Software Developer</span>

            <p>
              Developer of CareerFlow AI,
              with a background in computational
              sciences and computer engineering.
            </p>

            <a
              href={PROJECT_INFO.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="cf-about-github-link"
            >

              <Github size={17} />

              GitHub Profile

              <ExternalLink size={14} />

            </a>

          </div>

        </div>

      </div>

      {/* Source Code */}

      <div className="cf-settings-subsection">

        <div className="cf-settings-subsection-heading">

          <h3>Project Repository</h3>

        </div>

        <div className="cf-about-repository-card">

          <div className="cf-about-repository-icon">

            <Github size={30} />

          </div>

          <div className="cf-about-repository-content">

            <h3>CareerFlow AI on GitHub</h3>

            <p>
              Explore the project repository
              and development history, subject
              to repository access permissions.
            </p>

          </div>

          <a
            href={PROJECT_INFO.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="cf-settings-primary-button"
          >

            <Github size={17} />

            View Repository

            <ExternalLink size={15} />

          </a>

        </div>

      </div>

      {/* Current Limitations */}

      <div className="cf-settings-info-note">

        <Info size={21} />

        <div>

          <strong>Current development version</strong>

          <p>
            CareerFlow AI is currently a
            local-first frontend application.
            Resume matching uses rule-based
            text analysis rather than a trained
            machine learning model. Backend
            services, authentication and advanced
            NLP are planned improvements.
          </p>

        </div>

      </div>

      {/* Footer */}

      <div className="cf-about-footer">

        <Heart size={17} />

        <p>

          Designed and developed by
          {' '}

          <strong>{PROJECT_INFO.developer}</strong>

        </p>

        <span>

          © {new Date().getFullYear()} CareerFlow AI

        </span>

      </div>

    </section>

  )

}

export default AboutSettings
