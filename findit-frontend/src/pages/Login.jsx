import './Login.css'
import Navbar from '../components/Navbar'
import { useState } from 'react'
import { Eye, EyeOff, Package, CircleAlert } from 'lucide-react'
import api from '../api/axiosConfig'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
const [loading, setLoading] = useState(false)

const handleLogin = async (e) => {
  e.preventDefault()

  setError('')
  setLoading(true)

  try {
    const response = await api.post('/users/login', {
      email,
      password
    })

    localStorage.setItem('token', response.data.token)
    localStorage.setItem('user', JSON.stringify(response.data.user))

   window.location.href = '/?loginSuccess=true'

  } catch (err) {
    setError(
      err.response?.data?.message || 'Invalid email or password'
    )
  } finally {
    setLoading(false)
  }
}
 return (
  <div className="login-page">

    <Navbar />

    <main className="login-container">

      <section className="login-form-section">
       <div className="login-form-content">

  <div className="login-heading">
    <span className="login-eyebrow">WELCOME BACK</span>

    <h1>Sign in to FindIt</h1>

    <p>
      Reconnect with what matters. Sign in to continue your
      lost and found journey.
    </p>
  </div>
<form className="login-form" onSubmit={handleLogin}>

  <div className="login-input-group">
    <label htmlFor="loginEmail">Email Address</label>

   <input
  type="email"
  id="loginEmail"
  placeholder="Enter your email address"
  autoComplete="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
  </div>
<div className="login-input-group">
  <label htmlFor="loginPassword">Password</label>

 <div className="password-input-wrapper">

 <input
  type={showPassword ? 'text' : 'password'}
  id="loginPassword"
  placeholder="Enter your password"
  autoComplete="current-password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>

  <button
    type="button"
    className="password-toggle-btn"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
  </button>

</div>
<div className="forgot-password">
<a href="/forgot-password">Forgot password?</a>
</div>
</div>
{error && (
  <div className="login-error">
    <CircleAlert size={19} />
    <span>{error}</span>
  </div>
)}
<button
  type="submit"
  className="login-submit-btn"
  disabled={loading}
>
  {loading ? 'Signing In...' : 'Sign In'}
  {!loading && <span>→</span>}
</button>
</form>
<div className="login-register-link">
  <p>
    Don't have an account? <a href="/register">Create account</a>
  </p>
</div>
</div>
      </section>

      <section className="login-visual-section">

  <div className="login-visual-content">

    <div className="login-visual-icon">
      <Package size={36} />
    </div>
<span className="login-visual-label">
  THE FINDIT COMMUNITY
</span>
    <h2>Every lost item deserves a way home.</h2>

    <p>
      Join a community that helps people reconnect with
      their lost belongings through the power of kindness.
    </p>
<div className="login-visual-footer">
  <span>✦</span>
  <p>One community. Countless reunions.</p>
</div>
  </div>

</section>

    </main>

  </div>
)
}

export default Login