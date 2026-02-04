'use client';

import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import AppCodeSelection from './AppCodeSelection'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [loginMode, setLoginMode] = useState<'standard' | 'sso'>('standard')
  const [email, setEmail] = useState('studio_admin@elevancehealth.com')
  const [password, setPassword] = useState('admin@123')
  const [domainId, setDomainId] = useState('')
  const [ssoPassword, setSsoPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showAppCodeSelection, setShowAppCodeSelection] = useState(false)
  const [ssoValidated, setSsoValidated] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleStandardLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://agentbuilder-be.edl.dev.awsdns.internal.das/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          isSso: false,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      const mockAppCodes = data.appCodes || [
        { id: '1', name: 'Agent Studio v1' },
        { id: '2', name: 'Agent Studio v2' },
        { id: '3', name: 'Agent Analytics' },
      ]

      login(data.token || 'mock-token', mockAppCodes)
      onClose()
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleSSOValidate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'https://pbee9gz5pe-vpce-0bd9a454888e84407.execute-api.us-east-1.amazonaws.com/prod/validateldapcredentials',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: domainId,
            password: ssoPassword,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'SSO validation failed')
      }

      const mockAppCodes = data.appCodes || [
        { id: '1', name: 'Agent Studio v1' },
        { id: '2', name: 'Agent Studio v2' },
        { id: '3', name: 'Agent Analytics' },
      ]

      login(data.token || 'mock-sso-token', mockAppCodes)
      setSsoValidated(true)
      setShowAppCodeSelection(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleAppCodeSelectionError = (errorMsg: string) => {
    setError(errorMsg)
  }

  const handleAppCodeSelectionComplete = () => {
    setShowAppCodeSelection(false)
    setSsoValidated(false)
    setDomainId('')
    setSsoPassword('')
  }

  const handleSSOCancel = () => {
    setSsoValidated(false)
    setShowAppCodeSelection(false)
    setDomainId('')
    setSsoPassword('')
    setError('')
  }

  if (!isOpen) return null

  return (
    <div className="login-modal-overlay">
      <div className="login-modal-content">
        <button onClick={onClose} className="login-modal-close">
          <X size={24} className="text-gray-600" />
        </button>

        <div className="login-modal-header">
          <div className="login-modal-icon">
            <div className="icon-glow"></div>
          </div>
          <h2 className="login-modal-title">Agent Studio</h2>
        </div>

        <div className="login-modal-body">
          {error && (
            <div className="login-error-alert">
              <div className="error-icon">!</div>
              <p>{error}</p>
            </div>
          )}

          {showAppCodeSelection ? (
            <div className="login-app-selection">
              <AppCodeSelection
                onComplete={handleAppCodeSelectionComplete}
                onError={handleAppCodeSelectionError}
              />
              <button
                onClick={handleSSOCancel}
                className="login-back-button"
              >
                Back
              </button>
            </div>
          ) : (
            <>
              <div className="login-mode-tabs">
                <button
                  onClick={() => {
                    setLoginMode('standard')
                    setError('')
                  }}
                  className={`login-tab ${loginMode === 'standard' ? 'active' : ''}`}
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setLoginMode('sso')
                    setError('')
                  }}
                  className={`login-tab ${loginMode === 'sso' ? 'active' : ''}`}
                >
                  Elevance SSO
                </button>
              </div>

              {loginMode === 'standard' && (
                <form onSubmit={handleStandardLogin} className="login-form">
                  <div className="login-form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="login-input"
                      required
                    />
                  </div>
                  <div className="login-form-group">
                    <label>Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="login-input"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="login-submit-button"
                  >
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Logging in...
                      </>
                    ) : (
                      'Login'
                    )}
                  </button>
                </form>
              )}

              {loginMode === 'sso' && (
                <form onSubmit={handleSSOValidate} className="login-form">
                  <div className="login-form-group">
                    <label>Domain ID</label>
                    <input
                      type="text"
                      value={domainId}
                      onChange={(e) => setDomainId(e.target.value)}
                      placeholder="Enter your domain ID"
                      className="login-input"
                      required
                    />
                  </div>
                  <div className="login-form-group">
                    <label>Password</label>
                    <input
                      type="password"
                      value={ssoPassword}
                      onChange={(e) => setSsoPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="login-input"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="login-submit-button"
                  >
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Validating...
                      </>
                    ) : (
                      'Validate'
                    )}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
        <div className="login-modal-footer">
          <p className="login-footer-text">
            Don't have an account?{' '}
            <a
              href="mailto:bhargava.meka@elevancehealth.com"
              className="login-footer-link"
            >
              Contact admin
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
