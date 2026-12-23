import type { ReactNode } from 'react'
import type { StickerId } from './store'

/** outline: the sticker's shape. inside: its colours. */
const art: Record<StickerId, { outline: string; fill: string; inside: ReactNode }> = {
  work: {
    outline: 'M7 14a3 3 0 0 1 3-3h9l4 5h15a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z', fill: '#96232A',
    inside: <path d="M7 24a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#C92F35" />,
  },
  more: {
    outline: 'M11 9h26a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4z', fill: '#49C5EE',
    inside: <>
      <path d="m7 34 9-10 8 8 5-5 12 10a4 4 0 0 1-4 2H11a4 4 0 0 1-4-4z" fill="#2F6B4F" />
      <circle cx="32" cy="18" r="4" fill="#FFC94A" />
    </>,
  },
  play: {
    outline: 'M9 9h30v20L29 39H9z', fill: '#FF8FC0',
    inside: <><path d="M39 29H29v10z" fill="#C92F35" fillOpacity=".55" /><path d="M20 17v13l11-6.5z" fill="#14182B" /></>,
  },
  about: {
    outline: 'm24 6 5.6 11.6 12.7 1.7-9.3 8.8 2.3 12.6L24 34.6l-11.3 6.1L15 28.1l-9.3-8.8 12.7-1.7z', fill: '#FFC94A',
    inside: <path d="M20.5 24.5h.01M27.5 24.5h.01M20.5 28.5q3.5 3 7 0" stroke="#14182B" strokeWidth="2.4" strokeLinecap="round" fill="none" />,
  },
  desk: {
    outline: 'M8 40l3-11.5L30.5 9a4 4 0 0 1 5.7 0l2.8 2.8a4 4 0 0 1 0 5.7L19.5 37z', fill: '#2F4BDE',
    inside: <>
      <path d="M8 40l3-11.5 8.5 8.5z" fill="#FFE7AE" /><path d="M8 40l1.1-4.2 3.1 3.1z" fill="#14182B" />
      <path d="m27.5 12 8.5 8.5 3-3a4 4 0 0 0 0-5.7L36.2 9a4 4 0 0 0-5.7 0z" fill="#FF8FC0" />
    </>,
  },
  contact: {
    outline: 'M10 12h28a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z', fill: '#7BDDA4',
    inside: <path d="m8 15.5 13.4 11a4 4 0 0 0 5.2 0l13.4-11" stroke="#14182B" strokeWidth="2.6" strokeLinecap="round" fill="none" />,
  },
}

export default function StickerArt({ id, size = 48, empty = false }: { id: StickerId; size?: number; empty?: boolean }) {
  const { outline, fill, inside } = art[id]
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {empty
        ? <path d={outline} stroke="#3B4160" strokeWidth="1.8" strokeDasharray="4 3.5" strokeLinejoin="round" />
        : <>
          <path d={outline} fill="#14182B" fillOpacity=".18" stroke="#14182B" strokeOpacity=".18" strokeWidth="7" strokeLinejoin="round" />
          <path d={outline} fill={fill} stroke="#fff" strokeWidth="5.5" strokeLinejoin="round" />
          <path d={outline} fill={fill} />
          {inside}
        </>}
    </svg>
  )
}
