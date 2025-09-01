import { useEffect, useState } from 'react'
import Header from './components/Header'
import PackSelector from './components/PackSelector'
import Opener from './components/Opener'
import Collection from './components/Collection'

export default function App() {
  const [pool, setPool] = useState([])

  useEffect(() => {
    fetch('/src/data/players.json')
      .then(r => r.json())
      .then(setPool)
      .catch(() => setPool([]))
  }, [])

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,#0ea5e9_0%,transparent_35%),radial-gradient(circle_at_90%_20%,#f59e0b_0%,transparent_35%),radial-gradient(circle_at_50%_100%,#8b5cf6_0%,transparent_35%)] opacity-30" />
      <div className="container mx-auto px-3 md:px-6 pb-20">
        <Header />
        <PackSelector onSelect={(p) => window.scrollTo({top: document.body.scrollHeight, behavior:'smooth'})} />
        <Opener pool={pool} />
        <Collection />
        <footer className="mt-10 text-center text-xs opacity-70">
          <p>Built for the Cricket Pack Opening assignment • Frontend only • Mock RNG</p>
        </footer>
      </div>
    </div>
  )
}
