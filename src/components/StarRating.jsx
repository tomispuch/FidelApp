import { useState } from 'react'

export default function StarRating({ value, editable = false, onChange, size = 'md' }) {
  const [hovered, setHovered] = useState(0)

  const sizes = { sm: 'text-xl', md: 'text-3xl', lg: 'text-5xl', xl: 'text-6xl' }

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = editable ? star <= (hovered || value) : star <= value
        return (
          <button
            key={star}
            type="button"
            disabled={!editable}
            onClick={() => editable && onChange?.(star)}
            onMouseEnter={() => editable && setHovered(star)}
            onMouseLeave={() => editable && setHovered(0)}
            className={`${sizes[size]} transition-transform duration-150 ${editable ? 'cursor-pointer hover:scale-110' : 'cursor-default'} ${!editable ? 'pointer-events-none' : ''}`}
          >
            <span className={filled ? 'text-yellow-400' : 'text-white/20'}>★</span>
          </button>
        )
      })}
    </div>
  )
}
