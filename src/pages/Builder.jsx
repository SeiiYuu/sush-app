import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../CartContext'
import RollPreview from '../components/RollPreview'
import { ingredients, presets, BASE_PRICE } from '../data/ingredients'
import './Builder.css'

export default function Builder() {
  const location = useLocation()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [selected, setSelected] = useState(
    location.state?.preset ?? ['cheese', 'salmon', 'avocado', 'cucumber']
  )

  const toggle = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  const chosen = ingredients.filter((i) => selected.includes(i.id))
  const total = BASE_PRICE + chosen.reduce((sum, i) => sum + i.price, 0)
  const allergens = [...new Set(chosen.flatMap((i) => i.allergens))]

  const addToCart = () => {
    addItem({
      name: 'Custom roll',
      details: chosen.map((i) => i.name).join(', '),
      price: total,
    })
    navigate('/cart')
  }

  return (
    <div className="builder">
      <header className="builder-head">
        <h1>Build your roll.</h1>
        <p>Tap an ingredient to drop it onto the nori.</p>
      </header>

      <div className="builder-grid">
        <section className="tiles">
          <p className="label">Start from a favorite</p>
          <div className="presets">
            {presets.map((p) => (
              <button key={p.id} className="preset" onClick={() => setSelected(p.items)}>
                {p.emoji} {p.name}
              </button>
            ))}
          </div>

          <div className="tiles-head">
            <p className="label">Ingredients</p>
            <button className="clear" onClick={() => setSelected([])}>Clear all</button>
          </div>
          <div className="tile-grid">
            {ingredients.map((i) => (
              <button
                key={i.id}
                className={selected.includes(i.id) ? 'tile on' : 'tile'}
                onClick={() => toggle(i.id)}
              >
                <span className="swatch" style={{ background: i.color }} />
                <strong>{i.name}</strong>
                <small>+₱{i.price}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="stage">
          <RollPreview selected={selected} />
        </section>

        <aside className="ticket">
          <h3>Order ticket</h3>
          <p className="ticket-sub">Sushae Box · Kitchen copy</p>

          <div className="ticket-rows">
            <div className="ticket-row">
              <span>Base maki roll</span>
              <span>₱{BASE_PRICE}</span>
            </div>
            {chosen.map((i) => (
              <div className="ticket-row" key={i.id}>
                <span>{i.name}</span>
                <span>₱{i.price}</span>
              </div>
            ))}
          </div>

          <div className="ticket-total">
            <span>TOTAL</span>
            <strong>₱{total}</strong>
          </div>

          {allergens.length > 0 && (
            <p className="allergens">⚠️ Contains: {allergens.join(', ')}</p>
          )}

          <div className="barcode" />
          <button className="cta" onClick={addToCart} disabled={chosen.length === 0}>
            Add to cart
          </button>
        </aside>
      </div>
    </div>
  )
}