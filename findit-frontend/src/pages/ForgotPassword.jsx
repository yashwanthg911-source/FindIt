
import './ForgotPassword.css'
import Navbar from '../components/Navbar'
import { useState } from 'react'
import api from '../api/axiosConfig'

function ForgotPassword() {

  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleForgotPassword = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError('')
    setSubmitted(false)

    try {

      await api.post('/users/forgot-password', {
        email: email
      })

      setSubmitted(true)

    } catch (error) {

      console.error('Forgot password error:', error)

      setError(
        error.response?.data?.message ||
        'Unable to send reset instructions. Please try again.'
      )

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="forgot-password-page">

      <Navbar />

      <main className="forgot-password-container">

        <div className="forgot-password-card">

          <div className="forgot-password-icon">
            ✉
          </div>

          <span className="forgot-password-eyebrow">
            ACCOUNT RECOVERY
          </span>

          <h1>Forgot your password?</h1>

          <p>
            Don't worry! Enter the email address associated with your
            FindIt account and we'll help you reset your password.
          </p>

          <form
            className="forgot-password-form"
            onSubmit={handleForgotPassword}
          >

            <label htmlFor="forgotEmail">
              Email Address
            </label>

            <input
              type="email"
              id="forgotEmail"
              placeholder="Enter your registered email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
              {!loading && <span>→</span>}
            </button>

          </form>

          {submitted && (
            <div className="forgot-password-success">
              <h3>Check your inbox!</h3>
              <p>
                If an account exists with this email address,
                you will receive instructions to reset your password.
              </p>
            </div>
          )}

          {error && (
            <div className="forgot-password-error">
              {error}
            </div>
          )}

          <div className="forgot-password-back">
            <a href="/login">← Back to Sign In</a>
          </div>

        </div>

      </main>

    </div>
  )
}

export default ForgotPassword
