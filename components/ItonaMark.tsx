export default function ItonaMark({ size = '1em' }: { size?: number | string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#34D27B" />
      <path d="M27 8 40 21 37.2 23.8H11.2ZM8.8 26.2H34.8L21 40 8 27Z" fill="#0B2A20" />
      <rect x="8" y="27" width="13" height="13" fill="#F3F3EE" />
      <rect x="27" y="8" width="13" height="13" fill="#C6EBD4" />
    </svg>
  )
}
