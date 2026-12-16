import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import api from '../api/axiosConfig'
import './ViewClaims.css'
import { useNavigate } from 'react-router-dom'
const ViewClaims = () => {

  const { itemId } = useParams()
  const navigate = useNavigate()

  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [itemDetails, setItemDetails] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null)
  const [processingClaimId, setProcessingClaimId] = useState(null)
  const [connectedProfile, setConnectedProfile] = useState(null)
const [profileLoading, setProfileLoading] = useState(false)
const [showConnectedProfile, setShowConnectedProfile] = useState(false)
const [phoneActionLoading, setPhoneActionLoading] = useState(false)
const [connectedClaimId, setConnectedClaimId] = useState(null)
  const [toast, setToast] = useState({
  message: '',
  type: ''
})

const [notification, setNotification] = useState({
  type: '',
  message: ''
})

  useEffect(() => {
  const fetchClaims = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get(`/items/${itemId}/claims`)
      
      setClaims(response.data)
      if (response.data.length > 0) {
  const firstClaim = response.data[0]

  setItemDetails({
    name: firstClaim.itemName,
    image: firstClaim.imageUrl,
    category: firstClaim.category,
    location: firstClaim.location,
    itemDate: firstClaim.itemDate,
    itemId: firstClaim.itemId
  })
}

    } catch (error) {
      console.error('Failed to fetch claims:', error)
      setError('Unable to load claims. Please try again.')

    } finally {
      setLoading(false)
    }
  }

  fetchClaims()
}, [itemId])

const handleApproveClaim = async (claimId) => {
  try {
    setProcessingClaimId(claimId)

    await api.patch(`/claims/${claimId}/approve`)

    const response = await api.get(`/items/${itemId}/claims`)
    setClaims(response.data)

    setToast({
  message: 'Claim approved successfully!',
  type: 'success'
})

  } catch (error) {
    console.error('Failed to approve claim:', error)

    setToast({
  message: error.response?.data?.message ||
    'Unable to approve claim. Please try again.',
  type: 'error'
})

  } finally {
    setProcessingClaimId(null)
  }
}

const handleRejectClaim = async (claimId) => {
  try {
    setProcessingClaimId(claimId)

    await api.patch(`/claims/${claimId}/reject`)

    const response = await api.get(`/items/${itemId}/claims`)
    setClaims(response.data)

   setToast({
  message: 'Claim rejected successfully!',
  type: 'success'
})

  } catch (error) {
    console.error('Failed to reject claim:', error)

    setToast({
  message: error.response?.data?.message ||
    'Unable to reject claim. Please try again.',
  type: 'error'
})

  } finally {
    setProcessingClaimId(null)
  }
}
const handleViewClaimantProfile = async (claimId) => {
  try {
    setProfileLoading(true)
    setConnectedClaimId(claimId)
    setShowConnectedProfile(false)

    const response = await api.get(
      `/claims/${claimId}/connected-profile`
    )

    setConnectedProfile(response.data)
    setShowConnectedProfile(true)

  } catch (error) {
    console.error('Failed to fetch claimant profile:', error)

  setNotification({
  type: 'error',
  message:
    error.response?.data?.message ||
    'Unable to load claimant profile. Please try again.'
})
  } finally {
    setProfileLoading(false)
  }
}

const handleRequestPhoneNumber = async () => {
  try {
    setPhoneActionLoading(true)

    await api.post(
      `/claims/${connectedClaimId}/phone-request`
    )

    const response = await api.get(
      `/claims/${connectedClaimId}/connected-profile`
    )

    setConnectedProfile(response.data)

     setNotification({
  type: 'success',
  message: 'Phone number request sent successfully!'
})

  } catch (error) {
    console.error('Phone request failed:', error)
   setNotification({
  type: 'error',
  message: error.response?.data?.message ||
    'Unable to send phone number request.'
})
  } finally {
    setPhoneActionLoading(false)
  }
}

const handleRespondToPhoneRequest = async (approved) => {
  try {
    setPhoneActionLoading(true)

    const action = approved ? 'approve' : 'decline'

    await api.patch(
      `/claims/${connectedClaimId}/phone-request/${action}`
    )

    const response = await api.get(
      `/claims/${connectedClaimId}/connected-profile`
    )

    setConnectedProfile(response.data)

    setNotification({
  type: 'success',
  message: approved
    ? 'Phone number sharing approved successfully!'
    : 'Phone number request declined.'
})

  } catch (error) {
    console.error('Phone request response failed:', error)
    setNotification({
  type: 'error',
  message: error.response?.data?.message ||
    'Unable to process phone request.'
})
  } finally {
    setPhoneActionLoading(false)
  }
}

const handleRevokePhoneSharing = async () => {
  try {
    setPhoneActionLoading(true)

    await api.patch(
      `/claims/${connectedClaimId}/phone-sharing/revoke`
    )

    const response = await api.get(
      `/claims/${connectedClaimId}/connected-profile`
    )

    setConnectedProfile(response.data)

    setNotification({
  type: 'success',
  message: 'Phone sharing permission revoked successfully.'
})

  } catch (error) {
    console.error('Phone sharing revoke failed:', error)
     setNotification({
  type: 'error',
  message: error.response?.data?.message ||
    'Unable to revoke phone sharing.'
})
  } finally {
    setPhoneActionLoading(false)
  }
}


  return (
    <>
      <Navbar />

     <main className="view-claims-page">

     {notification.message && !showConnectedProfile && (
  <div className={`notification-card ${notification.type}`}>
    <span className="notification-icon">
      {notification.type === 'success' ? '✓' : '✕'}
    </span>

    <p>{notification.message}</p>

    <button
      type="button"
      onClick={() => setNotification({ type: '', message: '' })}
    >
      ×
    </button>
  </div>
)}
      {toast.message && (
  <div
    className={`view-claims-toast ${toast.type}`}
    role="alert"
  >
    <span>{toast.message}</span>

    <button onClick={() => setToast({ message: '', type: '' })}>
      ×
    </button>
  </div>
)}
  <h1>Manage Claims</h1>
  <p>Review claims submitted for your found item.</p>
  <button
  className="back-to-reports-btn"
  onClick={() => navigate('/my-reports')}
>
  ← Back to My Reports
</button>
    {itemDetails && (
  <div className="found-item-summary">

    <img
      src={itemDetails.image || '/placeholder.png'}
      alt={itemDetails.name}
      onError={e => {
        e.currentTarget.onerror = null
        e.currentTarget.src = '/placeholder.png'
      }}
    />

    <div className="found-item-info">
      <span>FOUND ITEM</span>

      <h2>{itemDetails.name}</h2>

      <p>Category: {itemDetails.category}</p>

      <p>Location: {itemDetails.location}</p>

      <p>
        Reported on:{' '}
        {itemDetails.itemDate
          ? new Date(itemDetails.itemDate).toLocaleDateString()
          : 'Not available'}
      </p>

      <p>Item ID: #{itemDetails.itemId}</p>
    </div>

  </div>
)}
  {loading && <p>Loading claims...</p>}

  {!loading && error && (
    <p>{error}</p>
  )}

  {!loading && !error && claims.length === 0 && (
    <p>No claims have been submitted for this item yet.</p>
  )}

 {!loading && !error && claims.length > 0 && (
  <div className="claims-list">

    {claims.map(claim => (
      <article className="claim-card" key={claim.id}>

        {/* Claim Header */}
        <div className="claim-card-header">
          <div>
            <span>CLAIMANT</span>
            <h2>{claim.userName}</h2>
          </div>

          <span className={`claim-status ${claim.status.toLowerCase()}`}>
            {claim.status}
          </span>
        </div>

        {/* Claim Information */}
        <div className="claim-card-details">

          <div>
            <span>Lost Date</span>
            <strong>{claim.lostDate || 'Not provided'}</strong>
          </div>

          <div>
            <span>Submitted On</span>
            <strong>
              {claim.createdAt
                ? new Date(claim.createdAt).toLocaleDateString()
                : 'Not available'}
            </strong>
          </div>

        </div>

        {/* Identifying Details */}
        <div className="claim-card-section">
          <h3>Identifying Details</h3>
          <p>{claim.identifyingDetails}</p>
        </div>

        {/* Additional Message */}
        <div className="claim-card-section">
          <h3>Additional Message</h3>
          <p>{claim.additionalMessage || 'No additional message provided.'}</p>
        </div>

        {/* Attachment */}
        {claim.attachmentUrl && (
  <div className="claim-card-section">
    <h3>Supporting Attachment</h3>

    {/\.(jpg|jpeg|png|gif|webp)$/i.test(
      claim.attachmentUrl.split('?')[0]
    ) ? (
      <a
        href={claim.attachmentUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src={claim.attachmentUrl}
          alt="Claim supporting attachment"
          className="claim-attachment-preview"
        />
      </a>
    ) : (
      <a
        href={claim.attachmentUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>📄 View Supporting Document</span>
      </a>
    )}
  </div>
)}
                  {claim.status === 'PENDING' && (
          <div className="claim-card-actions">
           <button
  disabled={processingClaimId === claim.id}
  onClick={() => setConfirmAction({
    claimId: claim.id,
    action: 'APPROVE'
  })}
>
  {processingClaimId === claim.id
    ? 'Processing...'
    : 'Accept Claim'}
</button>

           <button
  disabled={processingClaimId === claim.id}
  onClick={() => setConfirmAction({
    claimId: claim.id,
    action: 'REJECT'
  })}
>
  {processingClaimId === claim.id
    ? 'Processing...'
    : 'Reject Claim'}
</button>
          </div>
        )}
        {claim.status === 'APPROVED' && (
  <div className="claim-card-actions">
    <button
      className="view-claimant-profile-btn"
      onClick={() => handleViewClaimantProfile(claim.id)}
      disabled={profileLoading}
    >
      {profileLoading
        ? 'Loading...'
        : 'View Claimant Profile'}
    </button>
  </div>
)}
      </article>
      
    ))}
  
  </div>
)}
{confirmAction && (
  <div className="confirmation-overlay">
    <div className="confirmation-dialog">
      <h2>
        {confirmAction.action === 'APPROVE'
          ? 'Accept this claim?'
          : 'Reject this claim?'}
      </h2>

      <p>
        {confirmAction.action === 'APPROVE'
          ? 'Are you sure you want to approve this claim? Other pending claims for this item will be rejected.'
          : 'Are you sure you want to reject this claim? This action cannot be undone.'}
      </p>

      <div className="confirmation-actions">
        <button onClick={() => setConfirmAction(null)}>
          Cancel
        </button>

        <button
          onClick={() => {
            if (confirmAction.action === 'APPROVE') {
              handleApproveClaim(confirmAction.claimId)
            } else {
              handleRejectClaim(confirmAction.claimId)
            }

            setConfirmAction(null)
          }}
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
)}
{showConnectedProfile && connectedProfile && (
  <div className="connected-profile-overlay">
    <div className="connected-profile-modal">

      <button
        className="connected-profile-close"
        onClick={() => setShowConnectedProfile(false)}
      >
        ×
      </button>
      {notification.message && (
  <div className={`notification-card ${notification.type}`}>
    <span className="notification-icon">
      {notification.type === 'success' ? '✓' : '✕'}
    </span>

    <p>{notification.message}</p>

    <button
      type="button"
      onClick={() => setNotification({ type: '', message: '' })}
    >
      ×
    </button>
  </div>
)}
      <img
        src={connectedProfile.profileImageUrl || '/placeholder.png'}
        alt={connectedProfile.name}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = '/placeholder.png'
        }}
      />

      <h2>{connectedProfile.name}</h2>
      <p>Approved Claimant Profile</p>

      <div className="connected-profile-details">
        <div>
          <span>Email</span>
          <strong>{connectedProfile.email}</strong>
        </div>

        <div>
  <span>Phone</span>

  <strong>
    {connectedProfile.phone || 'Private'}
  </strong>
</div>

<div className="phone-sharing-actions">

  {connectedProfile.targetPhoneShareStatus === 'NOT_REQUESTED' ||
   connectedProfile.targetPhoneShareStatus === 'DECLINED' ||
   connectedProfile.targetPhoneShareStatus === 'REVOKED' ? (
    <button className="phone-btn request"
      onClick={handleRequestPhoneNumber}
      disabled={phoneActionLoading}
    >
      {phoneActionLoading ? 'Please wait...' : 'Request Phone Number'}
    </button>
  ) : null}

  {connectedProfile.targetPhoneShareStatus === 'PENDING' && (
   <p className="phone-status-message pending">
  <span>⏳</span> Phone number request pending...
</p>
  )}

  {connectedProfile.myPhoneShareStatus === 'PENDING' && (
    <div>
      <p className="phone-status-message incoming">
  <span>📩</span> They are requesting your phone number.
</p>

      <button className="phone-btn approve"
        onClick={() => handleRespondToPhoneRequest(true)}
        disabled={phoneActionLoading}
      >
        Approve
      </button>

      <button className="phone-btn decline"
        onClick={() => handleRespondToPhoneRequest(false)}
        disabled={phoneActionLoading}
      >
        Decline
      </button>
    </div>
  )}

  {connectedProfile.targetPhoneShareStatus === 'APPROVED' && (
    <p className="phone-status-message approved">
  <span>✓</span> Phone sharing approved.
</p>
  )}

  {connectedProfile.myPhoneShareStatus === 'APPROVED' && (
    <button className="phone-btn revoke"
      onClick={handleRevokePhoneSharing}
      disabled={phoneActionLoading}
    >
      {phoneActionLoading ? 'Please wait...' : 'Revoke My Phone Sharing'}
    </button>
  )}

</div>
      </div>

    </div>
  </div>
)}
</main>
    </>
  )
}

export default ViewClaims