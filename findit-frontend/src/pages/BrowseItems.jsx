
import './BrowseItems.css'
import Navbar from '../components/Navbar'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import api from '../api/axiosConfig'
import {
  Search,
  Package,
  SlidersHorizontal,
  MapPin,
  ChevronDown,
  ArrowUpDown,
  ArrowRight,
  PackageSearch,
  X
} from 'lucide-react'

function BrowseItems() {
const [items, setItems] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const [currentPage, setCurrentPage] = useState(1)
const [totalPages, setTotalPages] = useState(0)
const [totalElements, setTotalElements] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('ALL')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [location, setLocation] = useState('')
  const [sortOrder, setSortOrder] = useState('LATEST')
  const [selectedItem, setSelectedItem] = useState(null)
  
const itemsPerPage = 6
  useEffect(() => {
    const fetchItems = async () => {
        try {
            setLoading(true)

            const response = await api.get('/items', {
            params: {
    page: currentPage - 1,
    size: itemsPerPage,
    reportType: activeTab === 'ALL' ? null : activeTab,
    itemName: searchTerm.trim() || null,
    location: location.trim() || null,
    sortBy: sortOrder === 'NAME' ? 'itemName' : 'createdAt',
    direction: sortOrder === 'OLDEST' || sortOrder === 'NAME'
    ? 'asc'
    : 'desc',
    categories: selectedCategories.length === 0
        ? null
        : selectedCategories.join(',')
}
})

            setItems(response.data.content)
            setTotalPages(response.data.totalPages)
            setTotalElements(response.data.totalElements)
        } catch (error) {
            console.error('Failed to fetch items:', error)
            setError('Unable to load items. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    fetchItems()
}, [currentPage, activeTab, selectedCategories, searchTerm, location, sortOrder])


  const navigate = useNavigate()



  // Close modal when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedItem(null)
      }
    }

    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedItem])


 const handleCategoryChange = (category) => {
  setCurrentPage(1)

  setSelectedCategories((previousCategories) =>
    previousCategories.includes(category)
      ? previousCategories.filter((item) => item !== category)
      : [...previousCategories, category]
  )
}

  // Navigate to the dedicated Item Details page
 const handleViewFullDetails = (item) => {
  const itemForDetailsPage = {
    ...item,
    name: item.itemName,
    type: item.reportType,
    reporter: item.userName || 'FindIt Community'
  }

  navigate(`/items/${item.id}`, {
    state: {
      item: itemForDetailsPage
    }
  })
}

 const sortedItems = items

  // Pagination
  const currentItems = sortedItems

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('')
    setActiveTab('ALL')
    setSelectedCategories([])
    setLocation('')
    setSortOrder('LATEST')
  }

  return (
    <main className="browse-page">
      <Navbar />

      {/* Hero Section */}
      <section className="browse-hero">
        <div className="browse-hero-content">
          <span className="browse-eyebrow">
            EXPLORE THE COMMUNITY
          </span>

          <h1>
            Find what's lost.
            <br />
            <span>Discover what's found.</span>
          </h1>

          <p>
            Explore reported lost and found items.
            Your next search might bring something
            important back home.
          </p>
        </div>

        <div className="browse-search">
          <div className="search-input-wrapper">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search for an item..."
              value={searchTerm}
              onChange={(e) => {
  setSearchTerm(e.target.value)
  setCurrentPage(1)
}}
            />

            {searchTerm && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <button className="browse-search-btn">
            Search Items <Search size={17} />
          </button>
        </div>
      </section>

      {/* Item Filters */}
      <section className="browse-filters">
        <div className="filter-heading">
          <div>
            <span className="filter-eyebrow">FIND YOUR ITEM</span>
            <h2>Explore Listings</h2>
          </div>

          <div className="listing-count">
            <Package size={17} />
            <span>All reported items</span>
          </div>
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${activeTab === 'ALL' ? 'active' : ''}`}
           onClick={() => {
  setActiveTab('ALL')
  setCurrentPage(1)
}}
          >
            All Items
          </button>

          <button
            className={`filter-tab ${activeTab === 'LOST' ? 'active' : ''}`}
           onClick={() => {
  setActiveTab('LOST')
  setCurrentPage(1)
}}
          >
            Lost Items
          </button>

          <button
            className={`filter-tab ${activeTab === 'FOUND' ? 'active' : ''}`}
           onClick={() => {
  setActiveTab('FOUND')
  setCurrentPage(1)
}}
          >
            Found Items
          </button>
        </div>
      </section>

      {/* Browse Content */}
      <section className="browse-content">

        {/* Filter Sidebar */}
        <aside className="browse-sidebar">
          <div className="sidebar-heading">
            <SlidersHorizontal size={18} />
            <h3>Filters</h3>
          </div>

          <div className="sidebar-group">
            <h4>Categories</h4>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes('Electronics')}
                onChange={() => handleCategoryChange('Electronics')}
              />
              Electronics
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes('Accessories')}
                onChange={() => handleCategoryChange('Accessories')}
              />
              Accessories
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes('Bags')}
                onChange={() => handleCategoryChange('Bags')}
              />
              Bags
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes('Documents')}
                onChange={() => handleCategoryChange('Documents')}
              />
              Documents
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes('Others')}
                onChange={() => handleCategoryChange('Others')}
              />
              Others
            </label>
          </div>

          <div className="sidebar-divider"></div>

          <div className="sidebar-group">
            <h4>Location</h4>

            <div className="location-input">
              <MapPin size={17} />

              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => {
  setLocation(e.target.value)
  setCurrentPage(1)
}}
              />
            </div>
          </div>
        </aside>

        {/* Items Area */}
        <div className="browse-results">
          <div className="results-header">
            <div>
              <h2>Recently Reported</h2>

            <p>
  Showing {totalElements === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
  {' – '}
  {Math.min(currentPage * itemsPerPage, totalElements)} of {totalElements} items
</p>
            </div>

            <div className="sort-button">
              <ArrowUpDown size={16} />

              <select
                value={sortOrder}
               onChange={(e) => {
  setSortOrder(e.target.value)
  setCurrentPage(1)
}}
              >
                <option value="LATEST">Latest First</option>
                <option value="OLDEST">Oldest First</option>
                <option value="NAME">Name (A–Z)</option>
              </select>

              <ChevronDown size={15} />
            </div>
          </div>

          {/* Items Grid */}
          {loading && <p>Loading items...</p>}
          {error && <p>{error}</p>}
          <div className="items-grid">
            
            {currentItems.length > 0 &&
              currentItems.map((item) => (
                <article className="browse-item-card" key={item.id}>
                  <div className="browse-item-image">
                   {item.imageUrl ? (
  <img src={item.imageUrl} alt={item.itemName} />
) : (
  <div className="browse-no-image">
    <Package size={42} />
    <span>No image available</span>
  </div>
)}
                    <span
                      className={`browse-item-status ${
                        item.reportType === 'LOST'
                          ? 'lost-badge'
                          : 'found-badge'
                      }`}
                    >
                      {item.reportType}
                    </span>
                  </div>

                  <div className="browse-item-details">
                    <span className="browse-item-category">
                      {item.category}
                    </span>

                    <h3>{item.itemName}</h3>

                    <div className="browse-item-meta">
                      <span>
                        <MapPin size={14} />
                        {item.location}
                      </span>

                      <span>{item.createdAt
                            ? new Date(item.createdAt).toLocaleDateString()
                            : 'Date unavailable'}</span>
                    </div>

                    <button
                      className="browse-item-btn"
                      onClick={() => setSelectedItem(item)}
                    >
                      View Details
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
          </div>

          {/* Empty State */}
          {!loading && items.length === 0 && (
            <div className="browse-empty-state show">
              <div className="empty-icon">
                <PackageSearch size={38} />
              </div>

              <h3>No items found</h3>

              <p>
                We couldn't find any matching items.
                Try changing your search or filters.
              </p>

              <button
                className="clear-filters-btn"
                onClick={handleClearFilters}
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  className={`pagination-number ${
                    currentPage === index + 1 ? 'active' : ''
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                className="pagination-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedItem && (
        <div
          className="item-modal-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="item-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setSelectedItem(null)}
              aria-label="Close item preview"
            >
              <X size={20} />
            </button>

           {selectedItem.imageUrl ? (
  <img
    src={selectedItem.imageUrl}
    alt={selectedItem.itemName}
    className="modal-item-image"
  />
) : (
  <div className="modal-item-image modal-no-image">
    <Package size={60} />
    <span>No image available</span>
  </div>
)}

            <div className="modal-item-content">
              <span
                className={`browse-item-status ${
                  selectedItem.reportType === 'LOST'
                    ? 'lost-badge'
                    : 'found-badge'
                }`}
              >
                {selectedItem.reportType}
              </span>

              <span className="browse-item-category">
                {selectedItem.category}
              </span>

              <h2>{selectedItem.itemName}</h2>

              <p>
                <MapPin size={16} />
                {selectedItem.location}
              </p>

              <span>{selectedItem.createdAt
                      ? new Date(selectedItem.createdAt).toLocaleDateString()
                      : 'Date unavailable'}</span>

              {/* Open Complete Item Details Page */}
              <button
                className="browse-item-btn"
                onClick={() => handleViewFullDetails(selectedItem)}
              >
                View Full Details
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default BrowseItems
