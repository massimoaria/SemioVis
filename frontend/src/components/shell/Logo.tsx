export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <rect x="1" y="1" width="24" height="24" rx="7" fill="none" stroke="#ECECEE" strokeWidth="1.5" />
      <circle cx="9" cy="10" r="3" fill="#F0A84B" />
      <path d="M6 19 L20 7" stroke="#6CB6FF" strokeWidth="1.8" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" fill="#B89CFF" />
    </svg>
  )
}
