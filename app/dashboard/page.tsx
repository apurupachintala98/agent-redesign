'use client'

import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { LogOut } from 'lucide-react'

export default function Dashboard() {
  const { isAuthenticated, appCodes, logout } = useAuth()
  const router = useRouter()
  const [selectedAppCode, setSelectedAppCode] = useState<string>('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  if (!mounted) return null

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <main className="min-h-screen" style={{background: "rgb(102 34 203/var(--tw-bg-opacity,1))"}}>
      {/* Header */}
      <header className="flex justify-center px-6 py-8 border-b border-white/10">
        <div className="w-full max-w-7xl flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Data Intelligence Platform - Agent Studio</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="flex justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome to Agent Studio</h2>
            <p className="text-white/70 mb-8">Select an app code to proceed</p>

            {/* App Codes Dropdown */}
            <div className="space-y-4">
              <label className="block">
                <span className="text-white font-medium mb-2 block">Available App Codes</span>
                <select
                  value={selectedAppCode}
                  onChange={(e) => setSelectedAppCode(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-300 hover:bg-white/20 transition-colors"
                >
                  <option value="">Select an app code...</option>
                  {appCodes.map((app) => (
                    <option key={app.id} value={app.id} className="bg-gray-800">
                      {app.name}
                    </option>
                  ))}
                </select>
              </label>

              {selectedAppCode && (
                <div className="mt-6 p-4 bg-white/10 rounded-lg border border-white/20">
                  <p className="text-white/70 text-sm">Selected App Code ID:</p>
                  <p className="text-white font-mono text-lg mt-1">{selectedAppCode}</p>
                </div>
              )}

              <button
                disabled={!selectedAppCode}
                className="w-full mt-6 bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Launch {selectedAppCode ? 'Agent Studio' : 'Select an app first'}
              </button>
            </div>
          </div>

          {/* App Codes Info */}
          <div className="mt-8 bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4">Available Applications</h3>
            <div className="grid gap-4">
              {appCodes.map((app) => (
                <div
                  key={app.id}
                  className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
                >
                  <h4 className="text-white font-semibold">{app.name}</h4>
                  <p className="text-white/60 text-sm mt-1">ID: {app.id}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
