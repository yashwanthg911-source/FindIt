
import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axiosConfig'
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Tag,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  Clock,
  Package,
  UserRound,
  MessageCircle,
  Search,
  ArrowRight,
  Info,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import './ItemDetails.css'


function formatDate(date) {
  if (!date) return 'Date unavailable'

  const parsedDate = new Date(date)

  if (isNaN(parsedDate.getTime())) {
    return 'Date unavailable'
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function ItemDetails() {
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()
const [fetchedItem, setFetchedItem] = useState(null)
const [loading, setLoading] = useState(true)
  // Supports both direct URL access and navigation from Browse Items.
  const passedItem = location.state?.item
useEffect(() => {
  const fetchItem = async () => {
    try {
      setLoading(true)

      const response = await api.get(`/items/${id}`)
      setFetchedItem(response.data)
    } catch (error) {
      console.error('Failed to fetch item:', error)
      setFetchedItem(null)
    } finally {
      setLoading(false)
    }
  }

  fetchItem()
}, [id])

  const item = useMemo(() => {
    const sourceItem = passedItem || fetchedItem

if (sourceItem) {
      return {
        ...sourceItem,
        id: sourceItem.id ?? id,
        name: sourceItem.name ?? sourceItem.itemName ?? 'Reported Item',
        type: sourceItem.type ?? sourceItem.reportType ?? 'FOUND',
        category: sourceItem.category ?? 'Other',
        location: sourceItem.location ?? 'Location not provided',
        date: sourceItem.date ?? sourceItem.createdAt ?? '2026-11-25',
        status: sourceItem.status ?? 'ACTIVE',
       image: sourceItem.image ?? sourceItem.imageUrl ?? null,
        description:
          sourceItem.description ?? 'No description has been provided.',
        reporter: sourceItem.reporter ?? 'FindIt User',
        reporterType:
          sourceItem.reporterType ??
          (sourceItem.type === 'LOST' ? 'Item Owner' : 'Finder'),
        reference: sourceItem.reference ?? `FND-${sourceItem.id ?? id}`,
      }
    }

   return null
  }, [passedItem, fetchedItem, id])

  const isFound = item?.type === 'FOUND'
  if (loading && !passedItem) {
  return (
    <>
      <Navbar />
      <main className="item-details-not-found">
        <p>Loading item details...</p>
      </main>
    </>
  )
}
 const similarItems = []
  if (!item) {
    return (
      <>
        <Navbar />

        <main className="item-details-not-found">
          <div className="item-not-found-icon">
            <Package size={35} />
          </div>

          <h1>Item Not Found</h1>

          <p>
            We couldn't find the item you're looking for. It may have been
            removed or the link may be incorrect.
          </p>

          <button onClick={() => navigate('/items')}>
            <ArrowLeft size={17} />
            Back to Browse Items
          </button>
        </main>
      </>
    )
  }

  const handleClaim = () => {
    navigate('/claim', {
      state: {
        item,
      },
    })
  }

  return (
    <>
      <Navbar />

      <main className="item-details-page">
        <div className="item-details-container">
          <button
            className="item-back-btn"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="item-details-breadcrumb">
            <span onClick={() => navigate('/')}>Home</span>
            <ArrowRight size={13} />
            <span onClick={() => navigate('/items')}>Browse Items</span>
            <ArrowRight size={13} />
            <strong>Item Details</strong>
          </div>

          <section className="item-details-main">
            <div className="item-details-image-section">
              <div className="item-details-image">
                {item.image ? (
  <img src={item.image} alt={item.name} />
) : (
  <div className="item-no-image">
    <Package size={60} />
    <span>No image available</span>
  </div>
)}
                <span
                  className={`item-type-badge ${isFound ? 'found' : 'lost'}`}
                >
                  {isFound ? 'FOUND ITEM' : 'LOST ITEM'}
                </span>

                {item.status === 'RESOLVED' && (
                  <span className="item-resolved-badge">
                    <CheckCircle size={14} />
                    Resolved
                  </span>
                )}
              </div>

              <div className="item-image-caption">
                <Info size={15} />
                <span>
                  Verify the item's unique details before submitting a claim.
                </span>
              </div>
            </div>

            <div className="item-details-information">
              <div className="item-reference">
                <span>ITEM REFERENCE</span>
                <strong>{item.reference}</strong>
              </div>

              <h1>{item.name}</h1>

              <div className="item-details-tags">
                <span className="item-category-tag">
                  <Tag size={14} />
                  {item.category}
                </span>

                <span
                  className={`item-status-tag ${
                    item.status === 'RESOLVED' ? 'resolved' : 'active'
                  }`}
                >
                  {item.status === 'RESOLVED' ? (
                    <CheckCircle size={14} />
                  ) : (
                    <Clock size={14} />
                  )}
                  {item.status === 'RESOLVED' ? 'Resolved' : 'Active'}
                </span>
              </div>

              <div className="item-details-divider"></div>

              <div className="item-facts">
                <div className="item-fact">
                  <div className="item-fact-icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <span>Location</span>
                    <strong>{item.location}</strong>
                  </div>
                </div>

                <div className="item-fact">
                  <div className="item-fact-icon">
                    <CalendarDays size={19} />
                  </div>
                  <div>
                    <span>Date Reported</span>
                    <strong>{formatDate(item.date)}</strong>
                  </div>
                </div>

                <div className="item-fact">
                  <div className="item-fact-icon">
                    <UserRound size={19} />
                  </div>
                  <div>
                    <span>Reported By</span>
                    <strong>{item.reporter}</strong>
                    <small>{item.reporterType}</small>
                  </div>
                </div>
              </div>

              <div className="item-details-description">
                <h3>About This Item</h3>
                <p>{item.description}</p>
              </div>

              {isFound && item.status !== 'RESOLVED' ? (
                <div className="item-claim-panel">
                  <div className="item-claim-panel-icon">
                    <ShieldCheck size={23} />
                  </div>

                  <div className="item-claim-panel-text">
                    <strong>Is this your lost item?</strong>
                    <span>
                      Submit a claim and provide details to help verify
                      ownership.
                    </span>
                  </div>

                  <button onClick={handleClaim}>
                    Submit Claim
                    <ArrowRight size={17} />
                  </button>
                </div>
              ) : isFound ? (
                <div className="item-unavailable-notice">
                  <AlertCircle size={18} />
                  <span>
                    This item has been marked as resolved. New claims are
                    currently unavailable.
                  </span>
                </div>
              ) : (
                <div className="item-lost-notice">
                  <Info size={18} />
                  <span>
                    This item has been reported as lost. If you find it,
                    please use the Report Item page to submit a found report.
                  </span>
                </div>
              )}
            </div>
          </section>

          <section className="item-safety-section">
            <div className="item-safety-icon">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h3>Stay Safe While Recovering Your Item</h3>
              <p>
                Never share passwords, OTPs or sensitive personal information.
                Ownership verification should be completed through the
                platform. Coordinate item collection safely.
              </p>
            </div>
          </section>

          {similarItems.length > 0 && (
            <section className="similar-items-section">
              <div className="similar-items-heading">
                <div>
                  <span>DISCOVER MORE</span>
                  <h2>Similar Items</h2>
                  <p>Explore other reported items on FindIt.</p>
                </div>

                <button onClick={() => navigate('/items')}>
                  View All Items
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="similar-items-grid">
                {similarItems.map((similar) => (
                  <article
                    className="similar-item-card"
                    key={similar.id}
                    onClick={() =>
                      navigate(`/items/${similar.id}`, {
                        state: { item: similar },
                      })
                    }
                  >
                    <div className="similar-item-image">
                      <img src={similar.image} alt={similar.name} />

                      <span
                        className={
                          similar.type === 'FOUND'
                            ? 'similar-found-badge'
                            : 'similar-lost-badge'
                        }
                      >
                        {similar.type}
                      </span>
                    </div>

                    <div className="similar-item-body">
                      <span>{similar.category}</span>
                      <h3>{similar.name}</h3>
                      <p>
                        <MapPin size={13} />
                        {similar.location}
                      </p>
                      <div className="similar-item-link">
                        View Details
                        <ArrowRight size={15} />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="item-details-bottom">
            <button onClick={() => navigate('/items')}>
              <Search size={17} />
              Browse More Items
            </button>

            <button onClick={() => navigate('/report')}>
              <MessageCircle size={17} />
              Report an Item
            </button>
          </div>
        </div>
      </main>
    </>
  )
}

export default ItemDetails
