import { motion, AnimatePresence } from 'framer-motion'
import { ingredients } from '../data/ingredients'

const ROW = 19
const H = ROW - 2
const CENTER_Y = 160
const STRIP_X = 52
const STRIP_W = 196

const sesameDots = Array.from({ length: 36 }, (_, i) => [
  40 + ((i * 53) % 220),
  50 + ((i * 97) % 220),
  (i % 3) * 40,
])

const range = (n) => Array.from({ length: n }, (_, k) => k)

function Detail({ id }) {
  const x0 = STRIP_X

  switch (id) {
    case 'salmon':
      return (
        <>
          {range(9).map((k) => (
            <line key={k} x1={x0 + 10 + k * 22} y1="0" x2={x0 + 22 + k * 22} y2={H}
              stroke="#FFC9B5" strokeWidth="2.2" opacity="0.55" />
          ))}
        </>
      )
    case 'tuna':
      return (
        <>
          {range(6).map((k) => (
            <ellipse key={k} cx={x0 + 22 + k * 30} cy={H - 5} rx="6" ry="1.8"
              fill="#7F2433" opacity="0.5" />
          ))}
          <rect x={x0 + 10} y="3" width={STRIP_W - 20} height="2.5" rx="1.2" fill="#fff" opacity="0.28" />
        </>
      )
    case 'crab':
      return (
        <>
          <rect x={x0} y="0" width={STRIP_W} height="6" fill="#E5533D" />
          {range(14).map((k) => (
            <line key={k} x1={x0 + 8 + k * 14} y1="7" x2={x0 + 8 + k * 14} y2={H}
              stroke="#fff" strokeWidth="1.2" opacity="0.5" />
          ))}
        </>
      )
    case 'shrimp':
      return (
        <>
          {range(18).map((k) => (
            <circle key={k} cx={x0 + 10 + ((k * 37) % 150)} cy={3 + ((k * 7) % (H - 5))}
              r="1.7" fill="#B8691A" opacity="0.75" />
          ))}
          <ellipse cx={x0 + STRIP_W - 12} cy={H / 2} rx="10" ry="6" fill="#F08A6A" />
        </>
      )
    case 'egg':
      return (
        <>
          <line x1={x0} y1={H * 0.33} x2={x0 + STRIP_W} y2={H * 0.33} stroke="#E0B53A" strokeWidth="1.3" />
          <line x1={x0} y1={H * 0.66} x2={x0 + STRIP_W} y2={H * 0.66} stroke="#E0B53A" strokeWidth="1.3" />
        </>
      )
    case 'avocado':
      return (
        <>
          <rect x={x0} y={H - 5} width={STRIP_W} height="5" fill="#5E8A32" opacity="0.55" />
          <rect x={x0 + 14} y="3" width={STRIP_W - 28} height="3" rx="1.5" fill="#C9E08F" opacity="0.65" />
        </>
      )
    case 'cucumber':
      return (
        <>
          <rect x={x0} y="0" width={STRIP_W} height="3" fill="#7FA35B" />
          <rect x={x0} y={H - 3} width={STRIP_W} height="3" fill="#7FA35B" />
          {range(11).map((k) => (
            <ellipse key={k} cx={x0 + 14 + k * 17} cy={H / 2} rx="4.5" ry="2" fill="#EEF6DA" />
          ))}
        </>
      )
    case 'carrot':
      return (
        <>
          {range(10).map((k) => (
            <ellipse key={k} cx={x0 + 14 + k * 19} cy={H / 2} rx="5" ry="3"
              fill="none" stroke="#FFB35C" strokeWidth="1.2" opacity="0.85" />
          ))}
        </>
      )
    case 'cheese':
      return (
        <>
          <rect x={x0} y={H - 4} width={STRIP_W} height="4" fill="#D8D2BE" opacity="0.6" />
          <rect x={x0 + 14} y="3" width={STRIP_W - 28} height="3" rx="1.5" fill="#fff" opacity="0.9" />
        </>
      )
    default:
      return null
  }
}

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
        <clipPath id="strip-clip">
          <rect x={STRIP_X} y="0" width={STRIP_W} height={H} rx="7" />
        </clipPath>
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
            <rect x={STRIP_X} y="0" width={STRIP_W} height={H} rx="7" fill={item.color} />
            <g clipPath="url(#strip-clip)">
              <Detail id={item.id} />
            </g>
            <rect x={STRIP_X + 8} y="2.5" width={STRIP_W - 16} height="2.5" rx="1.2" fill="#fff" opacity="0.2" />
            <rect x={STRIP_X} y="0" width={STRIP_W} height={H} rx="7"
              fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1.2" />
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