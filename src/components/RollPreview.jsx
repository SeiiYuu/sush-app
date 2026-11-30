import { motion, AnimatePresence } from 'framer-motion'
import { ingredients } from '../data/ingredients'

const ROW = 17
const CENTER_Y = 160
const STRIP_X = 52
const STRIP_W = 196

const sesameDots = Array.from({ length: 36 }, (_, i) => [
  40 + ((i * 53) % 220),
  50 + ((i * 97) % 220),
  (i % 3) * 40,
])

export default function RollPreview({ selected }) {
  const fillings = ingredients.filter(
    (i) => i.type !== 'topping' && selected.includes(i.id)
  )
  const sesame = ingredients.find(
    (i) => i.type === 'topping' && selected.includes(i.id)
  )
  const startY = CENTER_Y - (fillings.length * ROW) / 2

  return (
    <svg
      viewBox="0 0 300 300"
      className="roll-svg"
      role="img"
      aria-label="Your sushi roll, laid out on nori"
    >
      <defs>
        <pattern id="rice-grain" width="14" height="14" patternUnits="userSpaceOnUse">
          <ellipse cx="3" cy="4" rx="2.6" ry="1.4" fill="#ffffff" opacity="0.9" transform="rotate(-25 3 4)" />
          <ellipse cx="10" cy="9" rx="2.6" ry="1.4" fill="#E4DCC8" opacity="0.8" transform="rotate(20 10 9)" />
        </pattern>
      </defs>

      {/* nori sheet */}
      <rect x="14" y="14" width="272" height="272" rx="8" fill="var(--nori)" />
      <rect x="20" y="20" width="260" height="260" rx="6" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

      {/* rice layer */}
      <rect x="30" y="36" width="240" height="244" rx="6" fill="var(--rice)" />
      <rect x="30" y="36" width="240" height="244" rx="6" fill="url(#rice-grain)" />

      {/* fillings drop in from above and stack in the center */}
      <AnimatePresence>
        {fillings.map((item, idx) => (
          <motion.g
            key={item.id}
            initial={{ y: -120, opacity: 0 }}
            animate={{ y: startY + idx * ROW, opacity: 1 }}
            exit={{ y: -120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <rect
              x={STRIP_X}
              y="0"
              width={STRIP_W}
              height={ROW - 2}
              rx="7"
              fill={item.color}
              stroke="rgba(0,0,0,0.18)"
              strokeWidth="1.2"
            />
            <rect x={STRIP_X + 8} y="2.5" width={STRIP_W - 16} height="3" rx="1.5" fill="#fff" opacity="0.28" />
          </motion.g>
        ))}

        {sesame && (
          <motion.g
            key={sesame.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {sesameDots.map(([x, y, r], i) => (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="3"
                ry="1.6"
                fill={sesame.color}
                transform={`rotate(${r} ${x} ${y})`}
              />
            ))}
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}