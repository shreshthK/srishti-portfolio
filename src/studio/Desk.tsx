import { useEffect, useState, type CSSProperties } from 'react'
import { PiFlowerBold, PiSparkleFill } from 'react-icons/pi'
import studio from './art/studio-glasses.webp'

const secrets = {
  coffee: { label: 'Refill the coffee', message: 'Refill automated!' },
  plane: { label: 'Launch the paper plane', message: 'Cleared for takeoff!' },
  star: { label: 'Make a wish', message: 'Wish submitted!' },
}

type Secret = keyof typeof secrets

function Burst() {
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const angle = i * 2.4
        const distance = 45 + (i * 17) % 94
        const Shape = i % 3 ? PiSparkleFill : PiFlowerBold
        return <Shape key={i} style={{
          '--x': Math.sin(angle) * distance + 'px',
          '--y': Math.cos(angle) * distance + 'px',
        } as CSSProperties} />
      })}
    </span>
  )
}

export function Desk() {
  const [found, setFound] = useState<Secret[]>([])
  const [effect, setEffect] = useState<{ id: Secret, at: number, complete: boolean }>()
  useEffect(() => {
    if (!effect) return
    const timeout = window.setTimeout(() => setEffect(undefined), 2700)
    return () => clearTimeout(timeout)
  }, [effect])

  function discover(id: Secret) {
    const next = found.includes(id) ? found : [...found, id]
    setEffect({ id, at: Date.now(), complete: next.length === 3 && found.length < 3 })
    setFound(next)
  }

  return (
    <div className="desk">
      <img src={studio} width="1254" height="1254" alt="Srishti in round glasses at her laptop, with coffee and a workflow sketch" />
      {(Object.keys(secrets) as Secret[]).map(id => (
        <button key={id} className={'secret ' + id} aria-label={secrets[id].label} onClick={() => discover(id)}>
          {effect?.id === id && <span key={effect.at} aria-hidden="true">
            {id === 'plane' && <svg className="flight" viewBox="0 0 100 70" fill="#dbbafa" stroke="#201912" strokeWidth="3" strokeLinejoin="round">
              <path d="M3 27 96 3 54 67 35 51 19 63 22 42Z" />
              <path d="M35 51 22 42 96 3" fill="none" />
            </svg>}
            {id === 'coffee' && <span className="coffee-hearts">♥ ♥ ♥</span>}
            {(id === 'star' || effect.complete) && <Burst />}
          </span>}
        </button>
      ))}
      <div role="status" className="desk-status">
        {effect && <span key={effect.at}>
          {effect.complete ? 'You found all three!' : secrets[effect.id].message}
          <b>{found.length}/3</b>
        </span>}
      </div>
    </div>
  )
}
