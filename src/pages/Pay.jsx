import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { useCart, DELIVERY_FEE } from '../CartContext'

const methods = [
  { id: 'gcash', label: 'GCash', color: '#2F80ED', hint: 'Scan with GCash.' },
  { id: 'maya', label: 'Maya', color: '#1B9E4B', hint: 'Scan with Maya.' },
  { id: 'bank', label: 'Bank', color: '#6B4E9B', hint: 'Scan with your bank app.' },
]

export default function Pay() {
  const { items, subtotal, placeOrder } = useCart()
  const navigate = useNavigate()
  const [secs, setSecs] = useState(300)
  const [paid, setPaid] = useState(false)
  const [method, setMethod] = useState(methods[0])
  const [ref] = useState(() => Math.floor(100000 + Math.random() * 900000))
  const total = subtotal + DELIVERY_FEE

  useEffect(() => {
    if (paid || secs <= 0) return
    const t = setTimeout(() => setSecs((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [secs, paid])

  useEffect(() => {
    if (!paid) return
    const t = setTimeout(() => {
      placeOrder(total)
      navigate('/confirmation')
    }, 1600)
    return () => clearTimeout(t)
  }, [paid])

  if (paid) {
    return (
      <div className="page pay">
        <motion.svg
          viewBox="0 0 52 52"
          className="check-svg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        >
          <circle cx="26" cy="26" r="24" fill="var(--wasabi)" stroke="var(--nori)" strokeWidth="2.5" />
          <motion.path
            d="M14 27 l8 8 l16 -17"
            fill="none"
            stroke="var(--nori)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          />
        </motion.svg>
        <h1>Payment received ✓</h1>
        <p>₱{total} via {method.label} · Ref #{ref}</p>
        <p className="demo-note">Packing your box...</p>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h1>Nothing to pay for</h1>
        <Link to="/build" className="cta link-cta">Build a roll</Link>
      </div>
    )
  }

  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  return (
    <div className="page pay">
      <h1>Pay with QR</h1>

      <div className="methods">
        {methods.map((m) => (
          <button
            key={m.id}
            className={method.id === m.id ? 'method on' : 'method'}
            style={method.id === m.id ? { background: m.color, borderColor: m.color } : undefined}
            onClick={() => setMethod(m)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p>{method.hint}</p>

      <div className="qr-card" style={{ borderColor: method.color }}>
        <QRCodeSVG
          value={`SUSHAE-BOX-DEMO|METHOD=${method.id}|REF=${ref}|AMOUNT=${total}`}
          size={220}
          marginSize={2}
        />
        <strong className="qr-amount">₱{total}</strong>
        <small>Ref #{ref}</small>
        <small>{secs > 0 ? `Code expires in ${mm}:${ss}` : 'Code expired'}</small>
      </div>

      <button className="cta" onClick={() => setPaid(true)} disabled={secs <= 0}>
        Simulate payment received
      </button>
      <p className="demo-note">Demo only: no real payment is made.</p>
    </div>
  )
}