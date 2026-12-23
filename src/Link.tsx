import type { ReactNode } from 'react'

type Props = { href: string; className?: string; children: ReactNode; download?: boolean; label?: string }

/** A link that opens outside sites in a new tab. With no address yet, it is a plain placeholder. */
export default function Link({ href, className, children, download, label }: Props) {
  if (!href) return <span className={className} data-placeholder>{children}</span>
  const outside = /^https?:/.test(href)
  return (
    <a className={className} href={href} download={download} aria-label={label}
      {...(outside ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
      {outside && !label && <span className="sr"> (opens in a new tab)</span>}
    </a>
  )
}
