type IconProps = { size?: number; className?: string }

export function Chevron({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Spark({ size = 14, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0c.6 4.800 3.200 7.400 8 8-4.800.6-7.400 3.200-8 8-.6-4.800-3.200-7.400-8-8 4.800-.6 7.400-3.200 8-8Z" />
    </svg>
  )
}

export function Stars({ size = 18 }: { size?: number }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" style={{ display: 'inline-flex', gap: 4 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="m10 1.500 2.630 5.330 5.870.85-4.250 4.150 1 5.850L10 14.920l-5.250 2.760 1-5.850L1.500 7.680l5.870-.85L10 1.500Z" />
        </svg>
      ))}
    </span>
  )
}
