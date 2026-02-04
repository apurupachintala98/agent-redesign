'use client'

import './Hero.css'

export default function Hero() {
  return (
    <section className="flex justify-center" style={{padding: "6rem 1.5rem"}}>
      <div className="w-full max-w-7xl flex justify-between items-center gap-16">
        {/* Content */}
        <div className="flex-1 max-w-2xl">
          <h2 className="text-6xl font-bold leading-tight tracking-tight text-white italic" style={{marginBottom: "2rem"}}>
            Build Intelligent
            <br />
            <span className="italic underline decoration-2 underline-offset-2">AI Agents with Ease</span>
          </h2>

          <p className="text-lg leading-relaxed text-white/90 font-normal">
            The platform for designing, configuring, and deploying powerful agents on the data intelligence platform.
          </p>
        </div>

        {/* Decorative Squares */}
        <div className="flex-1 relative hidden lg:flex items-center justify-center h-96">
          <div className="absolute w-24 h-24 border-4 border-white top-8 right-24 animate-bounce-slow-1"></div>
          <div className="absolute w-24 h-24 border-4 border-white top-32 right-8 animate-bounce-slow-2"></div>
          <div className="absolute w-24 h-24 border-4 border-white top-48 right-28 animate-bounce-slow-3"></div>
        </div>
      </div>
    </section>
  )
}
