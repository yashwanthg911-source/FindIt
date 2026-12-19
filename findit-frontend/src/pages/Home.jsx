
import './Home.css'
import Navbar from '../components/Navbar.jsx'
import { useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../api/axiosConfig'
import {
  ShieldCheck,
  Search,
  PencilLine,
  MapPin,
  Check,
  ArrowRight,
  Handshake,
  Clock3,
  ArrowUpRight,
  Package,
  AlertCircle,
  PackageCheck,
  RefreshCw,
  ClipboardList
} from 'lucide-react'

function formatItemDate(date) {
  if (!date) return 'Date unavailable'

  const parsedDate = new Date(date)

  if (isNaN(parsedDate.getTime())) {
    return 'Date unavailable'
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const target = Number(value) || 0

    if (target === 0) {
      setCount(0)
      return
    }

    const duration = 1200
    const startTime = performance.now()

    let animationFrame

    const updateCounter = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      )

      const easedProgress = 1 - Math.pow(1 - progress, 3)

      setCount(Math.floor(easedProgress * target))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter)
      } else {
        setCount(target)
      }
    }

    animationFrame = requestAnimationFrame(updateCounter)

    return () => cancelAnimationFrame(animationFrame)
  }, [value])

  return <>{count.toLocaleString('en-IN')}</>
}

function Home() {
  const navigate = useNavigate()
  const location = useLocation()

  const registrationSuccess = location.state?.registrationSuccess

  const logoutSuccess =
    new URLSearchParams(location.search).get('logoutSuccess') === 'true'

  const loginSuccess =
    new URLSearchParams(location.search).get('loginSuccess') === 'true'

  const [showRegistrationToast, setShowRegistrationToast] = useState(
    Boolean(registrationSuccess || logoutSuccess || loginSuccess)
  )

  // Recent items from database
  const [recentItems, setRecentItems] = useState([])
  const [itemsLoading, setItemsLoading] = useState(true)
  const [itemsError, setItemsError] = useState('')

  // Home page statistics
  const [statistics, setStatistics] = useState({
    lostItems: 0,
    foundItems: 0,
    resolvedItems: 0,
    activeReports: 0
  })

  const [statisticsLoading, setStatisticsLoading] = useState(true)
  const [statisticsError, setStatisticsError] = useState('')

  // Fetch the latest 3 reported items
  useEffect(() => {
    const fetchRecentItems = async () => {
      try {
        setItemsLoading(true)
        setItemsError('')

        const response = await api.get('/items', {
          params: {
            page: 0,
            size: 3,
            sortBy: 'createdAt',
            direction: 'desc'
          }
        })

        setRecentItems(response.data.content || [])
      } catch (error) {
        console.error('Failed to fetch recent items:', error)
        setItemsError('Unable to load recent items. Please try again.')
      } finally {
        setItemsLoading(false)
      }
    }

    fetchRecentItems()
  }, [])

  // Fetch statistics from backend
  const fetchStatistics = async () => {
    try {
      setStatisticsLoading(true)
      setStatisticsError('')

      const response = await api.get('/items/statistics')

      setStatistics(response.data)
    } catch (error) {
      console.error('Failed to fetch statistics:', error)
      setStatisticsError('Unable to load statistics.')
    } finally {
      setStatisticsLoading(false)
    }
  }

  useEffect(() => {
    fetchStatistics()
  }, [])

  // Registration / login / logout toast
  useEffect(() => {
    if (registrationSuccess || logoutSuccess || loginSuccess) {
      const timer = setTimeout(() => {
        setShowRegistrationToast(false)

        navigate('/', {
          replace: true,
          state: null
        })
      }, 4000)

      return () => clearTimeout(timer)
    }
  }, [registrationSuccess, logoutSuccess, loginSuccess, navigate])

  const statisticCards = [
    {
      title: 'Lost Items',
      value: statistics.lostItems,
      icon: Search,
      color: 'blue',
      description: 'Items reported as lost'
    },
    {
      title: 'Found Items',
      value: statistics.foundItems,
      icon: PackageCheck,
      color: 'green',
      description: 'Items found by the community'
    },
    {
      title: 'Resolved Items',
      value: statistics.resolvedItems,
      icon: Handshake,
      color: 'purple',
      description: 'Successfully resolved reports'
    },
    {
      title: 'Active Reports',
      value: statistics.activeReports,
      icon: ClipboardList,
      color: 'orange',
      description: 'Reports currently active'
    }
  ]

  return (
    <main className="home-page">

      {showRegistrationToast && (
        <div className="registration-success-toast">
          <Check size={20} />
          <div>
            <strong>
              {loginSuccess
                ? 'Logged in successfully!'
                : logoutSuccess
                  ? 'Logged out successfully!'
                  : 'Welcome to FindIt!'}
            </strong>

            <span>
              {loginSuccess
                ? 'Welcome back to FindIt!'
                : logoutSuccess
                  ? 'You have been logged out of your account.'
                  : 'Your account has been created successfully.'}
            </span>
          </div>
        </div>
      )}

      {/* Decorative Background */}
      <div className="bg-circle-glow"></div>

      <div className="bg-dots">
        {Array.from({ length: 12 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-left">

          <div className="platform-badge">
            <ShieldCheck size={18} />
            SMART LOST & FOUND PLATFORM
          </div>

          <h1 className="hero-title">
            Lost something?
            <br />
            Let's help you
            <br />
            <span className="highlight-find">
              find it.
              <svg
                className="underline-svg"
                viewBox="0 0 240 20"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 11C65 4 165 3 237 8"
                  stroke="#0047FF"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M35 16C95 12 155 12 205 14"
                  stroke="#0047FF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-subtitle">
            A smarter way to reconnect people
            with their lost belongings.
          </p>

          <div className="hero-cta-group">
            <button
              className="btn-primary-lg"
              onClick={() => navigate('/items')}
            >
              <Search size={20} />
              Explore Items
              <ArrowRight size={19} />
            </button>

            <button
              className="btn-outline-lg"
              onClick={() => navigate('/report')}
            >
              <PencilLine size={19} />
              Report an Item
            </button>
          </div>

        </div>

        {/* Right Visual Composition */}
        <div className="hero-right">

          <div className="float-card card-lost">
            <div className="card-img-box">
              <span className="status-pill status-lost">
                <span className="status-dot">!</span>
                LOST
              </span>

              <img
                src="https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80"
                alt="Brown leather wallet"
              />
            </div>

            <div className="card-title">Wallet</div>

            <div className="card-loc">
              <MapPin size={13} />
              Near Library
            </div>
          </div>

          <div className="float-card card-found">
            <div className="card-img-box">
              <span className="status-pill status-found">
                <span className="status-dot">✓</span>
                FOUND
              </span>

              <img
                src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=400&q=80"
                alt="Wireless earbuds"
              />
            </div>

            <div className="card-title">Earbuds</div>

            <div className="card-loc">
              <MapPin size={13} />
              Main Building
            </div>
          </div>

          <div className="backpack-wrapper">
            <img
              className="backpack-img"
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85"
              alt="Navy blue backpack"
            />
          </div>

          <div className="reunited-toast">
            <div className="toast-sparkles">
              ✦
            </div>

            <div className="check-circle-lg">
              <Check size={23} />
            </div>

            <div className="toast-text">
              <h4>Item Reunited!</h4>
              <p>A happy ending 💙</p>
            </div>
          </div>

          <div className="pedestal"></div>

        </div>
      </section>

      {/* FindIt Statistics */}
      <section className="statistics-section">

        <div className="statistics-heading">
          <span className="statistics-label">
            FINDIT COMMUNITY
          </span>

          <h2>
            Making a Difference <span>Together.</span>
          </h2>

          <p>
            Every report brings us one step closer to reuniting
            people with their belongings.
          </p>
        </div>

        {statisticsError ? (
          <div className="statistics-error">
            <AlertCircle size={20} />
            <span>{statisticsError}</span>

            <button onClick={fetchStatistics}>
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="statistics-grid">

              {statisticCards.map((card) => {
                const Icon = card.icon

                return (
                  <article
                    className={`statistics-card statistics-${card.color}`}
                    key={card.title}
                  >
                    <div className="statistics-card-top">
                      <div className="statistics-icon">
                        <Icon size={25} />
                      </div>

                      <span className="statistics-card-dot"></span>
                    </div>

                    <div className="statistics-number">
                      {statisticsLoading ? (
                        <span className="statistics-loading">--</span>
                      ) : (
                        <AnimatedCounter value={card.value} />
                      )}
                    </div>

                    <h3>{card.title}</h3>

                    <p>{card.description}</p>
                  </article>
                )
              })}

            </div>

            <div className="statistics-footer">
              <span>
                <span className="statistics-live-dot"></span>
                Live community statistics
              </span>

              <button
                onClick={fetchStatistics}
                disabled={statisticsLoading}
              >
                <RefreshCw
                  size={15}
                  className={statisticsLoading ? 'refresh-spinning' : ''}
                />
                Refresh
              </button>
            </div>
          </>
        )}

      </section>

      {/* How It Works */}
      <section className="how-it-works">

        <div className="hiw-header">
          <h3>How FindIt works?</h3>
          <p>Just 4 simple steps</p>
        </div>

        <div className="steps-container">

          <div className="step-item">
            <div className="step-top">
              <span className="step-num">1</span>
              <PencilLine size={29} />
            </div>
            <span className="step-label">Report an item</span>
          </div>

          <ArrowRight className="step-arrow" size={24} />

          <div className="step-item">
            <div className="step-top">
              <span className="step-num">2</span>
              <Search size={30} />
            </div>
            <span className="step-label">Discover a match</span>
          </div>

          <ArrowRight className="step-arrow" size={24} />

          <div className="step-item">
            <div className="step-top">
              <span className="step-num">3</span>
              <ShieldCheck size={30} />
            </div>
            <span className="step-label">Verify ownership</span>
          </div>

          <ArrowRight className="step-arrow" size={24} />

          <div className="step-item">
            <div className="step-top">
              <span className="step-num">4</span>
              <Handshake size={30} />
            </div>
            <span className="step-label">Reunite</span>
          </div>

        </div>
      </section>

      {/* Recently Reported Items */}
      <section className="recent-items">

        <div className="recent-heading">
          <div>
            <span className="section-label">EXPLORE FINDIT</span>
            <h2>Recently Reported Items</h2>
            <p>
              Discover lost and found items reported by our community.
            </p>
          </div>

          <button
            className="view-all-btn"
            onClick={() => navigate('/items')}
          >
            View All Items
            <ArrowUpRight size={18} />
          </button>
        </div>

        <div className="items-grid">

          {itemsLoading ? (
            <p>Loading recently reported items...</p>
          ) : itemsError ? (
            <p>{itemsError}</p>
          ) : recentItems.length === 0 ? (
            <p>No items have been reported yet.</p>
          ) : (
            recentItems.map((item) => (
              <article className="item-card" key={item.id}>

                <div className="item-image">

                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.itemName}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#f1f5f9',
                        color: '#94a3b8'
                      }}
                    >
                      <Package size={45} />
                    </div>
                  )}

                  <span
                    className={`item-status ${
                      item.reportType === 'LOST'
                        ? 'lost-status'
                        : 'found-status'
                    }`}
                  >
                    {item.reportType}
                  </span>

                </div>

                <div className="item-details">

                  <span className="item-category">
                    {item.category || 'Other'}
                  </span>

                  <h3>{item.itemName}</h3>

                  <div className="item-meta">

                    <span>
                      <MapPin size={15} />
                      {item.location}
                    </span>

                    <span>
                      <Clock3 size={15} />
                      {formatItemDate(item.createdAt)}
                    </span>

                  </div>

                  <button
                    className="item-view-btn"
                    onClick={() => navigate(`/items/${item.id}`)}
                  >
                    View Details
                    <ArrowRight size={17} />
                  </button>

                </div>
              </article>
            ))
          )}

        </div>

      </section>

      {/* Call To Action Section */}
      <section className="cta-section">

        <div className="cta-content">
          <span className="cta-label">BE PART OF THE SOLUTION</span>

          <h2>
            Lost something?
            <br />
            Or found something?
            <br />
            <span>Let's make it right.</span>
          </h2>

          <p>
            A small action can make someone's day.
            Report an item and help reunite people with
            the things they value.
          </p>

          <div className="cta-buttons">
            <button
              className="cta-primary"
              onClick={() => navigate('/report')}
            >
              Report Lost Item <ArrowRight size={18} />
            </button>

            <button
              className="cta-secondary"
              onClick={() => navigate('/report')}
            >
              Report Found Item <Handshake size={18} />
            </button>
          </div>
        </div>

        <div className="cta-decoration">
          <div className="cta-circle">
            <Handshake size={100} strokeWidth={1.2} />
          </div>

          <span className="cta-floating cta-floating-one">
            <Check size={16} /> Helping each other
          </span>

          <span className="cta-floating cta-floating-two">
            <ShieldCheck size={16} /> Safe & trusted
          </span>
        </div>

      </section>

      {/* Footer Section */}
      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">
            <h2>
              Find<span>It.</span>
            </h2>

            <p>
              Lost something? Found something?
              FindIt brings people together to reunite
              lost belongings with their rightful owners.
            </p>

            <div className="footer-trust">
              <ShieldCheck size={17} />
              <span>Building a safer, more connected community.</span>
            </div>
          </div>

          <div className="footer-links">

            <div className="footer-column">
              <h3>Explore</h3>
              <a href="/">Home</a>
              <a href="/items">Browse Items</a>
              <a href="/how-it-works">How It Works</a>
            </div>

            <div className="footer-column">
              <h3>Get Started</h3>
              <a href="/report-lost">Report Lost Item</a>
              <a href="/report-found">Report Found Item</a>
              <a href="/login">Sign In</a>
            </div>

            <div className="footer-column">
              <h3>Support</h3>
              <a href="/contact">Contact Us</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms & Conditions</a>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 FindIt. All rights reserved.</p>

          <p>
            Made with <span>♥</span> to bring things back together.
          </p>
        </div>

      </footer>

    </main>
  )
}

export default Home
