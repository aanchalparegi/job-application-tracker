
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import {
  TrendingUp,
  PieChart as PieChartIcon,
  BriefcaseBusiness,
  Flag,
  MapPin,
  ChartNoAxesCombined,
} from 'lucide-react'

import {
  getMonthlyActivity,
  getStatusDistribution,
  getPriorityDistribution,
  getEmploymentTypeDistribution,
  getLocationDistribution,
} from '../utils/analyticsUtils'

// ========================================
// CHART CONFIGURATION
// ========================================

const CHART_COLORS = [
  '#6366f1',
  '#0891b2',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#64748b',
]

const TOOLTIP_STYLE = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '10px',
  fontSize: '13px',
  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
}

// ========================================
// REUSABLE CHART PANEL
// ========================================

function ChartPanel({
  title,
  description,
  icon: Icon,
  children,
  className = '',
}) {
  return (
    <section
      className={`cf-analytics-chart-panel ${className}`}
    >

      <div className="cf-analytics-chart-header">

        <div className="cf-analytics-chart-icon">
          <Icon size={21} />
        </div>

        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

      </div>

      {children}

    </section>
  )
}

// ========================================
// EMPTY CHART STATE
// ========================================

function EmptyChart({
  message = 'No data available',
}) {
  return (
    <div className="cf-analytics-empty-chart">

      <ChartNoAxesCombined size={42} />

      <h3>{message}</h3>

      <p>
        Add applications or adjust your filters
        to view analytics.
      </p>

    </div>
  )
}

// ========================================
// CUSTOM CHART LEGEND
// ========================================

function ChartLegend({ data }) {
  return (
    <div className="cf-analytics-chart-legend">

      {data.map((item, index) => (

        <div
          key={item.name}
          className="cf-analytics-legend-row"
        >

          <div className="cf-analytics-legend-label">

            <span
              className="cf-analytics-legend-dot"
              style={{
                backgroundColor:
                  item.color ||
                  CHART_COLORS[
                    index % CHART_COLORS.length
                  ],
              }}
            />

            <span>{item.name}</span>

          </div>

          <div className="cf-analytics-legend-value">

            <strong>{item.value}</strong>

            {item.percentage !== undefined && (
              <span>
                ({item.percentage}%)
              </span>
            )}

          </div>

        </div>

      ))}

    </div>
  )
}

// ========================================
// REUSABLE DONUT CHART
// ========================================

function DonutChart({ data, total }) {

  if (data.length === 0) {
    return <EmptyChart />
  }

  return (
    <>

      <div className="cf-analytics-donut-wrapper">

        <ResponsiveContainer
          width="100%"
          height={240}
        >

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={data.length > 1 ? 3 : 0}
              stroke="none"
            >

              {data.map((item, index) => (

                <Cell
                  key={item.name}
                  fill={
                    item.color ||
                    CHART_COLORS[
                      index % CHART_COLORS.length
                    ]
                  }
                />

              ))}

            </Pie>

            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(value) => [
                value,
                'Applications',
              ]}
            />

          </PieChart>

        </ResponsiveContainer>

        <div className="cf-analytics-donut-center">

          <strong>{total}</strong>

          <span>Applications</span>

        </div>

      </div>

      <ChartLegend data={data} />

    </>
  )
}

// ========================================
// REUSABLE HORIZONTAL BAR CHART
// ========================================

function HorizontalBarChart({
  data,
  color = '#6366f1',
  multicolor = false,
}) {

  if (data.length === 0) {
    return <EmptyChart />
  }

  return (
    <ResponsiveContainer
      width="100%"
      height={Math.max(240, data.length * 45)}
    >

      <BarChart
        data={data}
        layout="vertical"
        margin={{
          top: 10,
          right: 20,
          left: 10,
          bottom: 10,
        }}
      >

        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#e2e8f0"
          horizontal={false}
        />

        <XAxis
          type="number"
          allowDecimals={false}
          tick={{ fontSize: 12, fill: '#64748b' }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          type="category"
          dataKey="name"
          width={115}
          tick={{ fontSize: 12, fill: '#64748b' }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          formatter={(value) => [
            value,
            'Applications',
          ]}
          cursor={{ fill: '#f8fafc' }}
        />

        <Bar
          dataKey="value"
          radius={[0, 6, 6, 0]}
          barSize={22}
        >

          {data.map((item, index) => (

            <Cell
              key={item.name}
              fill={
                multicolor
                  ? CHART_COLORS[
                      index % CHART_COLORS.length
                    ]
                  : color
              }
            />

          ))}

        </Bar>

      </BarChart>

    </ResponsiveContainer>
  )
}

// ========================================
// MAIN ANALYTICS CHARTS COMPONENT
// ========================================

function AnalyticsCharts({
  applications = [],
  numberOfMonths = 6,
}) {

  const monthlyActivity = getMonthlyActivity(
    applications,
    numberOfMonths
  )

  const statusData =
    getStatusDistribution(applications)

  const priorityData =
    getPriorityDistribution(applications)

  const employmentData =
    getEmploymentTypeDistribution(applications)

  const locationData =
    getLocationDistribution(applications)

  const total = applications.length

  const hasMonthlyActivity =
    monthlyActivity.some(
      (item) => item.applications > 0
    )

  return (
    <div className="cf-analytics-charts-grid">

      {/* APPLICATION ACTIVITY */}

      <ChartPanel
        title="Application Activity"
        description={`Monthly application volume — last ${numberOfMonths} calendar months`}
        icon={TrendingUp}
        className="cf-analytics-chart-full"
      >

        {hasMonthlyActivity ? (

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <AreaChart
              data={monthlyActivity}
              margin={{
                top: 15,
                right: 20,
                left: 0,
                bottom: 10,
              }}
            >

              <defs>

                <linearGradient
                  id="analyticsActivityGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="5%"
                    stopColor="#6366f1"
                    stopOpacity={0.3}
                  />

                  <stop
                    offset="95%"
                    stopColor="#6366f1"
                    stopOpacity={0.02}
                  />

                </linearGradient>

              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{
                  fontSize: 12,
                  fill: '#64748b',
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                allowDecimals={false}
                tick={{
                  fontSize: 12,
                  fill: '#64748b',
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                formatter={(value) => [
                  value,
                  'Applications',
                ]}
              />

              <Area
                type="monotone"
                dataKey="applications"
                stroke="#6366f1"
                strokeWidth={3}
                fill="url(#analyticsActivityGradient)"
                dot={{
                  r: 4,
                  fill: '#6366f1',
                  strokeWidth: 0,
                }}
                activeDot={{ r: 7 }}
              />

            </AreaChart>

          </ResponsiveContainer>

        ) : (

          <EmptyChart
            message="No dated applications in this period"
          />

        )}

      </ChartPanel>

      {/* STATUS DISTRIBUTION */}

      <ChartPanel
        title="Status Distribution"
        description="Current stages of your applications"
        icon={PieChartIcon}
      >

        <DonutChart
          data={statusData}
          total={total}
        />

      </ChartPanel>

      {/* EMPLOYMENT TYPES */}

      <ChartPanel
        title="Employment Types"
        description="Types of positions you are targeting"
        icon={BriefcaseBusiness}
      >

        <HorizontalBarChart
          data={employmentData}
          multicolor={true}
        />

        {employmentData.length > 0 && (
          <ChartLegend data={employmentData} />
        )}

      </ChartPanel>

      {/* PRIORITY DISTRIBUTION */}

      <ChartPanel
        title="Priority Distribution"
        description="Applications grouped by priority level"
        icon={Flag}
      >

        <DonutChart
          data={priorityData}
          total={total}
        />

      </ChartPanel>

      {/* LOCATION DISTRIBUTION */}

      <ChartPanel
        title="Most Targeted Locations"
        description="Top five locations in your job search"
        icon={MapPin}
      >

        <HorizontalBarChart
          data={locationData}
          color="#0891b2"
        />

        {locationData.length > 0 && (

          <p className="cf-analytics-chart-note">
            Based on applications with a recorded
            location.
          </p>

        )}

      </ChartPanel>

    </div>
  )
}

export default AnalyticsCharts
