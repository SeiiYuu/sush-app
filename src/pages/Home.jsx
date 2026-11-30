import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ingredients, presets, BASE_PRICE } from '../data/ingredients'
import './Home.css'

const byId = (id) => ingredients.find((i) => i.id === id)
const heroStrips = ['crab', 'avocado', 'cucumber', 'salmon', 'egg']
const ROW = 24

const steps = [
  { n: '1', title: 'Pick a base', text: 'Start from a favorite or a blank nori.' },
  { n: '2', title: 'Build it', text: 'Tap ingredients and watch them drop in.' },
  { n: '3', title: 'Scan and pay', text: 'Pay by QR and track your box.' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <section className="home-hero">
        <div className="hero-text">
          <span className="eyebrow">寿司 · Sushae Box</span>
          <h1>
            Sushi, <em>your way.</em>
          </h1>
          <p>
            Build your roll, watch it come together on the nori, and have it
            delivered in a box.
          </p>
          <Link to="/build" className="cta link-cta hero-cta">
            Build your own roll
          </Link>
        </div>

        <div className="hero-art">
          <svg viewBox="0 0 300 300" role="img" aria-label="A sushi roll being built">
            <rect x="14" y="14" width="272" height="272" rx="8" fill="var(--nori)" />
            <rect x="30" y="36" width="240" height="244" rx="6" fill="var(--rice)" />
            {heroStrips.map((id, idx) => (
              <motion.g
                key={id}
                initial={{ y: -140, opacity: 0 }}
                animate={{ y: 90 + idx * ROW, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.2 + idx * 0.18 }}
              >
                <rect
                  x="52"
                  y="0"
                  width="196"
                  height={ROW - 3}
                  rx="8"
                  fill={byId(id).color}
                  stroke="rgba(0,0,0,0.2)"
                  strokeWidth="1.2"
                />
                <rect x="60" y="3" width="180" height="3" rx="1.5" fill="#fff" opacity="0.25" />
              </motion.g>
            ))}
          </svg>
        </div>
      </section>

      <h2 className="home-h2">Start from a favorite</h2>
      <div className="home-presets">
        {presets.map((p) => {
          const items = p.items.map(byId)
          const price = BASE_PRICE + items.reduce((s, i) => s + i.price, 0)
          return (
            <button
              key={p.id}
              className="home-preset"
              onClick={() => navigate('/build', { state: { preset: p.items } })}
            >
              <div className="mini-stack">
                {items
                  .filter((i) => i.type !== 'topping')
                  .map((i) => (
                    <span key={i.id} style={{ background: i.color }} />
                  ))}
              </div>
              <strong>
                {p.emoji} {p.name}
              </strong>
              <small>{items.map((i) => i.name).join(' · ')}</small>
              <span className="from">from ₱{price}</span>
            </button>
          )
        })}
      </div>

      <h2 className="home-h2">How it works</h2>
      <div className="how">
        {steps.map((s) => (
          <div key={s.n} className="how-step">
            <span className="how-n">{s.n}</span>
            <strong>{s.title}</strong>
            <small>{s.text}</small>
          </div>
        ))}
      </div>
    </div>
  )
}