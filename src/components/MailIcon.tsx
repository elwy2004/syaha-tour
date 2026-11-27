/** Envelope glyph, sized by font-size and coloured by currentColor. */
export function MailIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        d="M3.5 5.5h17v13h-17zM3.8 6l8.2 6.6L20.2 6"
      />
    </svg>
  )
}
