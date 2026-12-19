import './Profile.css'
import Navbar from '../components/Navbar'
import { useState, useEffect } from 'react'
import api from '../api/axiosConfig'
import { useNavigate } from 'react-router-dom'
import { Camera, Trash2 } from 'lucide-react'

function Profile() {

const [isEditing, setIsEditing] = useState(false)
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [phone, setPhone] = useState('')
const [role, setRole] = useState('')
const [createdAt, setCreatedAt] = useState('')
const [profileImageUrl, setProfileImageUrl] = useState('')
const [selectedImage, setSelectedImage] = useState(null)
const [imagePreview, setImagePreview] = useState('')
const [imageUploading, setImageUploading] = useState(false)
const [successMessage, setSuccessMessage] = useState('')
const [errorMessage, setErrorMessage] = useState('')
const [isImageMenuOpen, setIsImageMenuOpen] = useState(false)
const [myReports, setMyReports] = useState([])
const [myClaims, setMyClaims] = useState([])

useEffect(() => {
  const fetchProfile = async () => {
    try {
      const response = await api.get('/users/me')

      const profile = response.data

      setName(profile.name)
      setEmail(profile.email)
      setPhone(profile.phone || '')
      setRole(profile.role)
      setCreatedAt(profile.createdAt)
      setProfileImageUrl(profile.profileImageUrl || '')

    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  fetchProfile()
}, [])

useEffect(() => {
  const fetchActivity = async () => {
    try {
      const [reportsResponse, claimsResponse] = await Promise.all([
        api.get('/items/my-reports'),
        api.get('/claims/my-claims')
      ])

      setMyReports(reportsResponse.data)
      setMyClaims(claimsResponse.data)

    } catch (error) {
      console.error('Failed to fetch profile activity:', error)
    }
  }

  fetchActivity()
}, [])

useEffect(() => {
  if (!successMessage) return

  const timer = setTimeout(() => {
    setSuccessMessage('')
  }, 4000)

  return () => clearTimeout(timer)
}, [successMessage])

const openImagePicker = () => {
  document.getElementById('profile-image-input').click()
  setIsImageMenuOpen(false)
}

const handleImageChange = (e) => {
  const file = e.target.files[0]

  if (!file) return

  setSuccessMessage('')
  setErrorMessage('')

  if (!file.type.startsWith('image/')) {
    setErrorMessage('Please select a valid image file')
    e.target.value = ''
    return
  }

  if (file.size > 5 * 1024 * 1024) {
    setErrorMessage('Profile picture must be smaller than 5 MB')
    e.target.value = ''
    return
  }

  setSelectedImage(file)
  setImagePreview(URL.createObjectURL(file))
}

const handleUploadProfileImage = async () => {
  if (!selectedImage) {
    setErrorMessage('Please select an image first')
    return
  }

  setSuccessMessage('')
  setErrorMessage('')

  const formData = new FormData()
  formData.append('file', selectedImage)

  try {
    setImageUploading(true)

    const response = await api.post(
      '/users/me/profile-image',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    )

    setProfileImageUrl(response.data.profileImageUrl)
    setImagePreview('')
    setSelectedImage(null)

    setSuccessMessage('Profile picture updated successfully!')

  } catch (error) {
    console.error('Profile image upload failed:', error)

    setErrorMessage(
      error.response?.data?.message ||
      'Failed to upload profile picture'
    )
  } finally {
    setImageUploading(false)
  }
}


const handleRemoveProfileImage = async () => {
  setSuccessMessage('')
  setErrorMessage('')

  try {
    await api.delete('/users/me/profile-image')

    setProfileImageUrl('')
    setImagePreview('')
    setSelectedImage(null)

    setSuccessMessage('Profile picture removed successfully!')

  } catch (error) {
    console.error('Profile picture removal failed:', error)

    setErrorMessage(
      error.response?.data?.message ||
      'Failed to remove profile picture'
    )
  }
}

const navigate = useNavigate()

const handleSaveProfile = async (e) => {
  e.preventDefault()
setSuccessMessage('')
setErrorMessage('')
  try {
    const response = await api.put('/users/me', {
      name,
      email,
      phone,
      profileImageUrl
    })

    const updatedProfile = response.data

    setName(updatedProfile.name)
    setEmail(updatedProfile.email)
    setPhone(updatedProfile.phone || '')
    setRole(updatedProfile.role)
    setCreatedAt(updatedProfile.createdAt)
    setProfileImageUrl(updatedProfile.profileImageUrl || '')

    setIsEditing(false)

    setSuccessMessage('Profile updated successfully!')
setErrorMessage('')

  } catch (error) {
    console.error('Profile update failed:', error)

    setErrorMessage(
  error.response?.data?.message ||
  'Failed to update profile'
)
setSuccessMessage('')
  }
}

  return (
    <div className="profile-page">
      <Navbar />

      <main className="profile-container">
        {successMessage && (
  <div className="profile-alert success">
    {successMessage}
  </div>
)}

{errorMessage && (
  <div className="profile-alert error">
    {errorMessage}
  </div>
)}
        <div className="profile-header">
          <span className="profile-eyebrow">MY ACCOUNT</span>

          <h1>My Profile</h1>

          <p>
            Manage your personal information and keep track
            of your FindIt activity.
          </p>
        </div>
          <section className="profile-overview">

 <div className="profile-avatar">
  {imagePreview || profileImageUrl ? (
    <img
      src={imagePreview || profileImageUrl}
      alt="Profile"
      className="profile-avatar-image"
    />
  ) : (
    name ? name.charAt(0).toUpperCase() : 'Y'
  )}

 <button
  type="button"
  className="profile-camera-button"
  title="Profile picture options"
  onClick={() => setIsImageMenuOpen(!isImageMenuOpen)}
>
  <Camera size={15} />
</button>

{isImageMenuOpen && (
  <div className="profile-image-menu">

<button
  type="button"
  onClick={openImagePicker}
>
  <Camera size={15} />
  Change Picture
</button>

    {profileImageUrl && (
      <button
        type="button"
       onClick={() => {
  setIsImageMenuOpen(false)
  handleRemoveProfileImage()
}}
      >
       <Trash2 size={16} />
        Remove Picture
      </button>
    )}

  </div>
)}

  <input
    type="file"
    id="profile-image-input"
    accept="image/*"
    onChange={handleImageChange}
    hidden
  />
</div>

{selectedImage && (
  <button
    type="button"
    className="profile-upload-button"
    onClick={handleUploadProfileImage}
    disabled={imageUploading}
  >
    {imageUploading ? 'Uploading...' : 'Upload Picture'}
  </button>
)}
  <div className="profile-user-info">
   <h2>{name}</h2>
   <p>{role || 'FindIt Member'}</p>

<span>
  Member since {
    createdAt
      ? new Date(createdAt).getFullYear()
      : '...'
  }
</span>
  </div>

  <button
  className="profile-edit-btn"
  onClick={() => setIsEditing(!isEditing)}
>
  {isEditing ? 'Cancel Editing' : 'Edit Profile'}
</button>

</section>
<section className="profile-details">

  <div className="profile-section-heading">
    <div>
      <h2>Personal Information</h2>
      <p>Your account details</p>
    </div>
  </div>

  {!isEditing && (
  <div className="profile-details-grid">

    <div className="profile-detail-item">
      <span>Full Name</span>
     <h3>{name}</h3>
    </div>

    <div className="profile-detail-item">
      <span>Email Address</span>
     <h3>{email}</h3>
    </div>

    <div className="profile-detail-item">
      <span>Phone Number</span>
     <h3>{phone || 'Not added yet'}</h3>
    </div>

   <div className="profile-detail-item">
  <span>Account Type</span>
  <h3>
    {role === 'ADMIN' ? 'Administrator' : 'Standard Member'}
  </h3>
</div>

    </div>
)}
{isEditing && (
  <form
  className="profile-edit-form"
  onSubmit={handleSaveProfile}
>

    <div className="profile-edit-field">
      <label>Full Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>

    <div className="profile-edit-field">
      <label>Email Address</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </div>

    <div className="profile-edit-field">
      <label>Phone Number</label>
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
    </div>

    <button type="submit">Save Changes</button>

  </form>
)}
</section>
<section className="profile-activity">

  <div className="profile-section-heading">
    <div>
      <h2>My Activity</h2>
      <p>Track your contributions to the FindIt community</p>
    </div>
  </div>

  <div className="profile-stats-grid">

    <div className="profile-stat-card">
      <div className="profile-stat-icon lost-icon">📦</div>
      <span>Lost Reports</span>
      <h3>{myReports.filter(report => report.reportType === 'LOST').length}</h3>
    </div>

    <div className="profile-stat-card">
      <div className="profile-stat-icon found-icon">🎒</div>
      <span>Found Reports</span>
      <h3>{myReports.filter(report => report.reportType === 'FOUND').length}</h3>
    </div>

    <div className="profile-stat-card">
      <div className="profile-stat-icon claims-icon">🔍</div>
      <span>Claims Submitted</span>
      <h3>{myClaims.length}</h3>
    </div>

  </div>

</section>
<section className="profile-reports">

  <div className="profile-section-heading">
    <div>
      <h2>My Reports</h2>
      <p>Items you have reported on FindIt</p>
    </div>

    <button
  className="profile-view-all-btn"
 onClick={() => navigate('/my-reports')}
>
  View All Reports
</button>
  </div>

  {myReports.length === 0 ? (
  <div className="profile-empty-state">
    <div className="profile-empty-icon">📋</div>

    <h3>No reports yet</h3>

    <p>
      Items you report as lost or found will appear here.
      Start by reporting your first item.
    </p>

    <button
      className="profile-report-btn"
      onClick={() => navigate('/report')}
    >
      Report an Item
    </button>
  </div>
) : (
 <div className="profile-reports-preview">
  <p className="profile-reports-count">
    You have reported {myReports.length} item(s).
  </p>

  {myReports.slice(0, 2).map(report => (
    <div className="profile-report-preview-card" key={report.id}>
      <h3>{report.itemName}</h3>

      <p>
        {report.reportType} · {report.location}
      </p>
    </div>
  ))}
</div>
)}

</section>
<section className="profile-claims">

  <div className="profile-section-heading">
  <div>
    <h2>My Claims</h2>
    <p>Track the items you have claimed</p>
  </div>

  <button
    className="profile-view-all-btn"
    onClick={() => navigate('/my-claims')}
  >
    View All Claims
  </button>
</div>

 {myClaims.length === 0 ? (
  <div className="profile-empty-state">
    <div className="profile-empty-icon">🔎</div>

    <h3>No claims submitted</h3>

    <p>
      When you submit a claim for a found item,
      you can track its status here.
    </p>

    <button
      className="profile-browse-btn"
      onClick={() => navigate('/items')}
    >
      Browse Items
    </button>
  </div>
) : (
  <div className="profile-claims-preview">
  <p className="profile-claims-count">
    You have submitted {myClaims.length} claim(s).
  </p>

  {myClaims.slice(0, 2).map(claim => (
    <div className="profile-claim-preview-card" key={claim.id}>
      <h3>{claim.itemName}</h3>

      <p>{claim.location}</p>

      <span className={`profile-claim-status ${claim.status.toLowerCase()}`}>
        {claim.status}
      </span>
    </div>
  ))}
</div>
)}

</section>
<section className="profile-settings">

  <div className="profile-section-heading">
    <div>
      <h2>Account Settings</h2>
      <p>Manage your account security</p>
    </div>
  </div>

  <div className="profile-setting-item">
    <div>
      <h3>Change Password</h3>
      <p>Update your password to keep your account secure.</p>
    </div>

  <button
  className="profile-setting-btn"
  onClick={() => navigate('/forgot-password')}
>
  Change Password
</button>
  </div>

  <div className="profile-setting-item">
    <div>
      <h3>Sign Out</h3>
      <p>Sign out of your FindIt account on this device.</p>
    </div>

   <button
  className="profile-logout-btn"
  onClick={() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    window.location.href = '/?logoutSuccess=true'
  }}
>
  Log Out
</button>
  </div>

</section>
      </main>
    </div>
  )
}

export default Profile