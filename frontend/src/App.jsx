import { startTransition, useDeferredValue, useEffect, useState } from 'react'
import './App.css'

const sidebarItems = [
  { label: 'Publisher', type: 'user' },
  { label: 'Dashboard', type: 'grid' },
  { label: 'Auctions', type: 'hammer' },
  { label: 'Deal Management', type: 'shield' },
  { label: 'Creatives', type: 'image' },
  { label: 'Content Scheduling', type: 'calendar' },
  { label: 'Screen & Venue Mgmt', type: 'screen' },
  { label: 'CMS Integrations', type: 'stack' },
  { label: 'Billing & Reconciliation', type: 'receipt' },
  { label: 'Reporting', type: 'chart' },
  { label: 'Settings', type: 'gear' },
]

const defaultTabs = [
  'Venue Commercial',
  'Screen Monetization',
  'Slot Governance',
  'Pricing Config',
  'Venue Bundles',
  'Forecasting',
  'Analytics',
]

const fallbackStats = [
  { label: 'Active Venues', value: '4', note: 'of 5 total', tone: 'blue' },
  { label: 'Total Revenue (MTD)', value: 'AED 1710K', note: '+12% vs last month', tone: 'green' },
  { label: 'Avg Fill Rate', value: '90.5%', note: 'Target: 90%', tone: 'sky' },
  { label: 'Avg eCPM', value: 'AED 44.4', note: 'Across active venues', tone: 'violet' },
]

const fallbackVenues = [
  {
    name: 'Dubai Airport Terminal 3',
    code: 'V005',
    region: 'Dubai',
    screens: 42,
    demand: '9.8/10',
    revenue: 'AED 620K',
    fillRate: '96%',
    ecpm: 'AED 52',
    operatingHours: '24/7',
    category: 'Transit Hub',
  },
  {
    name: 'Dubai Mall',
    code: 'V001',
    region: 'Dubai',
    screens: 28,
    demand: '9.2/10',
    revenue: 'AED 425K',
    fillRate: '92%',
    ecpm: 'AED 45.2',
    operatingHours: '10:00 - 24:00',
    category: 'Retail',
  },
  {
    name: 'Mall of Emirates',
    code: 'V002',
    region: 'Dubai',
    screens: 24,
    demand: '8.8/10',
    revenue: 'AED 388K',
    fillRate: '89%',
    ecpm: 'AED 43.7',
    operatingHours: '10:00 - 23:00',
    category: 'Retail',
  },
]

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''
const initialForm = {
  venueName: '',
  region: '',
  category: '',
  address: '',
  dailyFootfall: '',
  operatingHours: '',
  contactPersonName: '',
  emailAddress: '',
  phoneNumber: '',
  revenueTier: 'Standard - Base pricing',
  brandSafetyStatus: 'Approved - All brands allowed',
  additionalNotes: '',
}

const regionOptions = ['All Regions', 'Dubai', 'Abu Dhabi', 'Sharjah', 'Hyderabad', 'Bengaluru']
const categoryOptions = ['Retail', 'Transit Hub', 'Residential', 'Corporate', 'Hospitality', 'Entertainment']
const revenueTierOptions = ['Standard - Base pricing', 'Premium - High demand', 'Enterprise - Custom']
const brandSafetyOptions = ['Approved - All brands allowed', 'Restricted - Curated advertisers only', 'Pending review']

const statIcons = {
  'Active Venues': 'pin',
  'Total Revenue (MTD)': 'currency',
  'Avg Fill Rate': 'clock',
  'Avg eCPM': 'chart',
}

function Icon({ type }) {
  const icons = {
    user: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
    grid: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
      </svg>
    ),
    hammer: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m14 4 6 6" />
        <path d="m8 10 6-6 4 4-6 6" />
        <path d="m4 20 8-8" />
      </svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 5 6v5c0 5 3.4 8.7 7 10 3.6-1.3 7-5 7-10V6l-7-3Z" />
      </svg>
    ),
    image: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <circle cx="9" cy="10" r="1.4" />
        <path d="m20 16-5-5-6 6" />
      </svg>
    ),
    calendar: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3v4M17 3v4M4 9h16" />
        <rect x="4" y="5" width="16" height="15" rx="2" />
      </svg>
    ),
    screen: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    stack: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 4 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 16 8 4 8-4" />
      </svg>
    ),
    receipt: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4h10v16l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5V4Z" />
        <path d="M9 9h6M9 13h6" />
      </svg>
    ),
    bell: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4a4 4 0 0 0-4 4v2.3c0 .7-.2 1.3-.6 1.9L6 14h12l-1.4-1.8c-.4-.5-.6-1.2-.6-1.9V8a4 4 0 0 0-4-4Z" />
        <path d="M10 18a2 2 0 0 0 4 0" />
      </svg>
    ),
    search: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4.2-4.2" />
      </svg>
    ),
    plus: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
    pin: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s6-6.1 6-11a6 6 0 1 0-12 0c0 4.9 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
    gear: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 1.6 2.2 2.7-.1.8 2.6 2.5 1.1-1.1 2.5 1.1 2.5-2.5 1.1-.8 2.6-2.7-.1L12 21l-1.6-2.2-2.7.1-.8-2.6-2.5-1.1 1.1-2.5-1.1-2.5 2.5-1.1.8-2.6 2.7.1L12 3Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    eyeOff: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 3l18 18" />
        <path d="M10.6 10.6a2 2 0 1 0 2.8 2.8" />
        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9.5 7 9.5 7a17 17 0 0 1-4 4.8" />
        <path d="M6.2 6.2A17.7 17.7 0 0 0 2.5 12s4 7 9.5 7c1.1 0 2.1-.2 3-.5" />
      </svg>
    ),
    filter: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16l-6 7v5l-4-2v-3L4 6Z" />
      </svg>
    ),
    chart: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19V9M12 19V5M19 19v-8" />
      </svg>
    ),
    currency: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v16" />
        <path d="M16 7.5c0-1.7-1.8-3-4-3s-4 1.3-4 3 1.8 3 4 3 4 1.3 4 3-1.8 3-4 3-4-1.3-4-3" />
      </svg>
    ),
    clock: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </svg>
    ),
    close: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    ),
    cube: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 4 8 4-8 4-8-4 8-4Z" />
        <path d="M4 8v8l8 4 8-4V8" />
        <path d="M12 12v8" />
      </svg>
    ),
    send: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20 20 12 4 4l2.5 8L20 12" />
      </svg>
    ),
  }

  return <span className="icon">{icons[type]}</span>
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [dashboard, setDashboard] = useState({
    title: 'Screen & Venue Management',
    subtitle: 'Commercial inventory management and monetization controls',
    tabs: defaultTabs,
    stats: fallbackStats,
    venues: fallbackVenues,
  })
  const [searchText, setSearchText] = useState('')
  const [regionFilter, setRegionFilter] = useState('All Regions')
  const [formData, setFormData] = useState(initialForm)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const deferredSearch = useDeferredValue(searchText)

  useEffect(() => {
    const abortController = new AbortController()

    async function loadDashboard() {
      try {
        setIsLoading(true)
        setError('')
        const response = await fetch(`${API_BASE_URL}/api/screen-management/dashboard`, {
          signal: abortController.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load dashboard')
        }

        const payload = await response.json()
        startTransition(() => {
          setDashboard({
            ...payload,
            tabs: payload.tabs?.length ? payload.tabs : defaultTabs,
            stats: payload.stats?.length ? payload.stats : fallbackStats,
            venues: payload.venues?.length ? payload.venues : fallbackVenues,
          })
        })
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError('Backend unavailable. Showing fallback preview data.')
        }
      } finally {
        if (!abortController.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadDashboard()
    return () => abortController.abort()
  }, [])

  const filteredVenues = dashboard.venues.filter((venue) => {
    const matchesRegion = regionFilter === 'All Regions' || venue.region === regionFilter
    const normalizedSearch = deferredSearch.trim().toLowerCase()
    const searchableContent = [venue.name, venue.code, venue.region, venue.category]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return matchesRegion && (!normalizedSearch || searchableContent.includes(normalizedSearch))
  })

  function closeModal() {
    setIsModalOpen(false)
    setFormData(initialForm)
  }

  function handleFieldChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/screen-management/venues`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Unable to create venue')
      }

      const createdVenue = await response.json()
      setDashboard((current) => ({
        ...current,
        venues: [createdVenue, ...current.venues],
        stats: current.stats.map((stat) =>
          stat.label === 'Active Venues'
            ? { ...stat, value: String(current.venues.length + 1), note: `of ${current.venues.length + 1} total` }
            : stat,
        ),
      }))
      setSuccessMessage(`${createdVenue.name} created successfully.`)
      closeModal()
    } catch {
      setError('Save failed. Check that the Spring Boot API is running and MySQL is reachable.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">DigiAds..</div>
          <nav className="sidebar-nav">
            {sidebarItems.map((item, index) => (
              <button
                key={item.label}
                className={`sidebar-link${item.label === 'Screen & Venue Mgmt' ? ' active' : ''}${index === 0 ? ' workspace' : ''}`}
                type="button"
              >
                <Icon type={item.type} />
                {item.label}
                {item.label === 'Screen & Venue Mgmt' ? <span className="sidebar-dot" /> : null}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      <main className="main-view">
        <header className="topbar">
          <div className="platform-block">
            <button className="collapse-btn" type="button" aria-label="Collapse sidebar">
              <Icon type="close" />
            </button>
            <div>
              <div className="product-title">Supply Side Platform</div>
              <div className="product-subtitle">Digital OOH Network</div>
            </div>
          </div>
          <div className="topbar-actions">
            <button className="top-icon" type="button" aria-label="Settings">
              <Icon type="gear" />
            </button>
            <button className="top-icon notification" type="button" aria-label="Notifications">
              <Icon type="bell" />
            </button>
            <div className="user-badge">
              <div className="avatar">SA</div>
              <div>
                <strong>Sarah Ahmed</strong>
                <span>Publisher Account Manager</span>
              </div>
            </div>
          </div>
        </header>

        <section className="screen-header">
          <div className="breadcrumb">
            <Icon type="grid" />
            <span>Screen &amp; Venue Management</span>
          </div>
          <div className="headline-row">
            <div>
              <h1>{dashboard.title}</h1>
              <p>{dashboard.subtitle}</p>
            </div>
          </div>
        </section>

        <section className="tab-row">
          {dashboard.tabs.map((tab, index) => (
            <button key={tab} className={`tab${index === 0 ? ' active' : ''}`} type="button">
              {tab}
            </button>
          ))}
        </section>

        <section className="stats-grid">
          {dashboard.stats.map((stat) => (
            <article key={stat.label} className={`stat-card ${stat.tone}`}>
              <div>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
                <small>{stat.note}</small>
              </div>
              <Icon type={statIcons[stat.label] ?? 'chart'} />
            </article>
          ))}
        </section>

        <section className="content-panel">
          <div className="panel-header">
            <div>
              <h2>Venue Commercial Management</h2>
              <p>Configure monetization settings and commercial attributes</p>
            </div>
            <div className="panel-actions">
              <button className="primary-btn" type="button" onClick={() => setIsModalOpen(true)}>
                <Icon type="plus" />
                Add New Venue
              </button>
              <button className="ghost-btn" type="button">
                <Icon type="cube" />
                Create Venue Bundle
              </button>
            </div>
          </div>

          <div className="filter-row">
            <label className="search-box">
              <Icon type="search" />
              <input
                type="text"
                placeholder="Search venues..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </label>
            <label className="select-wrap">
              <select className="select-btn" value={regionFilter} onChange={(event) => setRegionFilter(event.target.value)}>
                {regionOptions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </label>
            <button className="ghost-btn" type="button">
              <Icon type="filter" />
              More Filters
            </button>
          </div>

          {error ? <div className="status-banner error">{error}</div> : null}
          {successMessage ? <div className="status-banner success">{successMessage}</div> : null}
          {isLoading ? <div className="status-banner">Loading dashboard...</div> : null}

          <div className="venue-list">
            {filteredVenues.map((venue) => (
              <article key={venue.code} className="venue-card">
                <div className="venue-main">
                  <div className="venue-icon">
                    <Icon type="pin" />
                  </div>
                  <div className="venue-info">
                    <div className="venue-title-row">
                      <h3>{venue.name}</h3>
                      <span className="badge lilac">Elite</span>
                      <span className="badge green">Approved</span>
                      <span className="badge mint">Monetization ON</span>
                    </div>
                    <div className="venue-meta-grid">
                      <div><span>Venue ID</span><strong>{venue.code}</strong></div>
                      <div><span>Region</span><strong>{venue.region}</strong></div>
                      <div><span>Screens</span><strong>{venue.screens}</strong></div>
                      <div><span>Demand Index</span><strong className="demand">{venue.demand}</strong></div>
                      <div><span>Monthly Revenue</span><strong className="money">{venue.revenue}</strong></div>
                      <div><span>Fill Rate</span><strong className="fill">{venue.fillRate}</strong></div>
                      <div><span>eCPM</span><strong className="ecpm">{venue.ecpm}</strong></div>
                      <div><span>Operating Hours</span><strong>{venue.operatingHours}</strong></div>
                    </div>
                  </div>
                </div>
                <div className="venue-actions">
                  <button className="ghost-btn small" type="button">
                    <Icon type="gear" />
                    Configure
                  </button>
                  <button className="ghost-btn small" type="button">
                    <Icon type="eyeOff" />
                    Disable
                  </button>
                </div>
              </article>
            ))}
            {!filteredVenues.length ? (
              <article className="empty-state">
                <strong>No venues found</strong>
                <span>Adjust the region or search filters to see matching venues.</span>
              </article>
            ) : null}
          </div>
        </section>
      </main>

      {isModalOpen ? (
        <div className="modal-overlay">
          <form className="modal-card" onSubmit={handleSubmit}>
            <div className="modal-header">
              <div>
                <h2>Add New Venue</h2>
                <p>Register a new venue for monetization</p>
              </div>
              <button className="modal-close" type="button" onClick={closeModal}>
                <Icon type="close" />
              </button>
            </div>

            <div className="modal-body">
              <section className="form-section">
                <h3>Basic Information</h3>
                <div className="form-grid">
                  <label className="form-field full">
                    <span>Venue Name *</span>
                    <input name="venueName" value={formData.venueName} onChange={handleFieldChange} type="text" placeholder="e.g., Dubai Mall" required />
                  </label>
                  <label className="form-field">
                    <span>Region *</span>
                    <select name="region" value={formData.region} onChange={handleFieldChange} required>
                      <option value="">Select region</option>
                      {regionOptions.slice(1).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Category *</span>
                    <select name="category" value={formData.category} onChange={handleFieldChange} required>
                      <option value="">Select category</option>
                      {categoryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field full">
                    <span>Address *</span>
                    <input name="address" value={formData.address} onChange={handleFieldChange} type="text" placeholder="e.g., Downtown Dubai, UAE" required />
                  </label>
                  <label className="form-field">
                    <span>Daily Footfall (Est.)</span>
                    <input name="dailyFootfall" value={formData.dailyFootfall} onChange={handleFieldChange} type="text" placeholder="e.g., 50000" />
                  </label>
                  <label className="form-field">
                    <span>Operating Hours</span>
                    <input name="operatingHours" value={formData.operatingHours} onChange={handleFieldChange} type="text" placeholder="e.g., 10:00 AM - 10:00 PM" />
                  </label>
                </div>
              </section>

              <section className="form-section">
                <h3>Contact Information</h3>
                <div className="form-grid">
                  <label className="form-field full">
                    <span>Contact Person Name</span>
                    <input name="contactPersonName" value={formData.contactPersonName} onChange={handleFieldChange} type="text" placeholder="e.g., Ahmed Al Mansoori" />
                  </label>
                  <label className="form-field">
                    <span>Email Address</span>
                    <input name="emailAddress" value={formData.emailAddress} onChange={handleFieldChange} type="email" placeholder="e.g., ahmed@venue.com" />
                  </label>
                  <label className="form-field">
                    <span>Phone Number</span>
                    <input name="phoneNumber" value={formData.phoneNumber} onChange={handleFieldChange} type="text" placeholder="e.g., +971 50 123 4567" />
                  </label>
                </div>
              </section>

              <section className="form-section">
                <h3>Commercial Settings</h3>
                <div className="form-grid">
                  <label className="form-field">
                    <span>Revenue Tier</span>
                    <select name="revenueTier" value={formData.revenueTier} onChange={handleFieldChange}>
                      {revenueTierOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Brand Safety Status</span>
                    <select name="brandSafetyStatus" value={formData.brandSafetyStatus} onChange={handleFieldChange}>
                      {brandSafetyOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field full">
                    <span>Additional Notes</span>
                    <textarea
                      name="additionalNotes"
                      value={formData.additionalNotes}
                      onChange={handleFieldChange}
                      rows="3"
                      placeholder="Any special requirements or notes about this venue..."
                    />
                  </label>
                </div>
              </section>
            </div>

            <div className="modal-footer">
              <button className="ghost-btn" type="button" onClick={closeModal}>
                Cancel
              </button>
              <button className="primary-btn" type="submit" disabled={isSubmitting}>
                <Icon type="plus" />
                {isSubmitting ? 'Saving...' : 'Add Venue'}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}

export default App
