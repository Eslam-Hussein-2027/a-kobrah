import ICONS from './icons'

// Drawn pointing "forward" for RTL; mirrored in English by styles/ltr.css.
const DIRECTIONAL = new Set(['arrow', 'chevron'])

export default function Icon({ name, className = '' }) {
  const classes = ['i', DIRECTIONAL.has(name) && 'i-dir', className].filter(Boolean).join(' ')

  return (
    <svg className={classes} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  )
}
