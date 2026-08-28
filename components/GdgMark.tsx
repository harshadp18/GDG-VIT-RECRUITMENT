export function GdgMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GDG brackets logo"
    >
      {/* left bracket < */}
      <rect
        x="7"
        y="2"
        width="5"
        height="20"
        rx="2.5"
        fill="#EA4335"
        transform="rotate(45 9.5 12)"
      />
      <rect
        x="7"
        y="10"
        width="5"
        height="20"
        rx="2.5"
        fill="#4285F4"
        transform="rotate(-45 9.5 20)"
      />
      {/* right bracket > */}
      <rect
        x="36"
        y="2"
        width="5"
        height="20"
        rx="2.5"
        fill="#34A853"
        transform="rotate(-45 38.5 12)"
      />
      <rect
        x="36"
        y="10"
        width="5"
        height="20"
        rx="2.5"
        fill="#FBBC04"
        transform="rotate(45 38.5 20)"
      />
    </svg>
  )
}
