'use client';

import { useState } from 'react'
import LoginModal from './LoginModal'

export default function Header() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)

  return (
    <>
      <header className="flex justify-center" style={{padding: "1rem 1.5rem"}}>
        <div className="w-full max-w-7xl flex justify-between items-center gap-8">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-white whitespace-nowrap">
              Data Intelligence Platform - Agent Studio
            </h1>
          </div>

          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="bg-white text-purple-600 rounded-lg font-semibold text-sm hover:bg-purple-50 transition-all duration-300 flex items-center border border-white flex-shrink-0" style={{padding: "0.5rem 1.5rem"}}
          >
            <span>Login</span>
            <span className="ml-2">→</span>
          </button>
        </div>
      </header>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  )
}
