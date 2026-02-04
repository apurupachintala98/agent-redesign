import Header from '../src/components/Header'
import Hero from '../src/components/Hero'
import Services from '../src/components/Services'

export const metadata = {
  title: 'Data Intelligence Platform',
  description: 'Your Strategic Partner for an AI-Native world',
}

export default function Home() {
  return (
    <main className="min-h-screen" style={{background: "rgb(102 34 203/var(--tw-bg-opacity,1))"}}>
      <Header />
      <Hero />
      <Services />
    </main>
  )
}
