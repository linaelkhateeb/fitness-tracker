import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Check, X, AlertCircle } from 'lucide-react'

const EmailVerification = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading')
  const [email, setEmail] = useState('')

  useEffect(() => {
    const statusParam = searchParams.get('status')
    const emailParam = searchParams.get('email')
    
    if (statusParam === 'success') {
      setStatus('success')
      setEmail(emailParam || 'user@example.com')
    } else if (statusParam === 'failed') {
      setStatus('failed')
      setEmail(emailParam || 'user@example.com')
    } else {
      setStatus('loading')
    }
  }, [searchParams])

  const handleResend = () => {
    // Simulate resend verification
    setTimeout(() => {
      setStatus('success')
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-4"
      >
        {status === 'success' && (
          <div className="glass-card p-8 text-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-20 h-20 rounded-full bg-green-500/10 mx-auto mb-6 flex items-center justify-center"
            >
              <Check className="h-10 w-10 text-green-400" />
            </motion.div>
            
            <h1 className="text-2xl font-bold text-white mb-4">
              Email Verified Successfully!
            </h1>
            
            <p className="text-gray-300 mb-8">
              Your email <span className="text-primary-400 font-medium">{email}</span> has been verified.
              You can now access all features of your FitTrack account.
            </p>
            
            <div className="space-y-4">
              <Link
                to="/dashboard"
                className="btn-primary w-full"
              >
                Go to Dashboard
              </Link>
              
              <Link
                to="/login"
                className="btn-secondary w-full text-sm"
              >
                Back to Login
              </Link>
            </div>
          </div>
        )}

        {status === 'failed' && (
          <div className="glass-card p-8 text-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-20 h-20 rounded-full bg-red-500/10 mx-auto mb-6 flex items-center justify-center"
            >
              <X className="h-10 w-10 text-red-400" />
            </motion.div>
            
            <h1 className="text-2xl font-bold text-white mb-4">
              Verification Failed
            </h1>
            
            <p className="text-gray-300 mb-8">
              We couldn't verify your email <span className="text-primary-400 font-medium">{email}</span>.
              The verification link may have expired or is invalid.
            </p>
            
            <div className="space-y-4">
              <button
                onClick={handleResend}
                className="btn-primary w-full"
              >
                Resend Verification Email
              </button>
              
              <Link
                to="/login"
                className="btn-secondary w-full text-sm"
              >
                Back to Login
              </Link>
            </div>
          </div>
        )}

        {status === 'loading' && (
          <div className="glass-card p-8 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-6"
            />
            
            <h1 className="text-2xl font-bold text-white mb-4">
              Verifying Your Email...
            </h1>
            
            <p className="text-gray-300 mb-8">
              Please wait while we verify your email address.
              This should only take a few moments.
            </p>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/20">
                <Mail className="h-6 w-6 text-primary-400 mx-auto mb-2" />
                <p className="text-sm text-gray-300">
                  Check your inbox for the verification email
                </p>
              </div>
              
              <Link
                to="/login"
                className="btn-secondary w-full text-sm"
              >
                Back to Login
              </Link>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default EmailVerification
