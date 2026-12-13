/**
 * The SemioVis symbol, negative variant for dark backgrounds (Logo-Kit,
 * docs/brand/semiovis-simbolo-negativo.svg). Keep it at 24 px or larger.
 */
export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
      <path fill="#FFFFFF" fillRule="evenodd"
        d="M0 0H512V512H0Z M64 60H448V154L254 414L145 250H64Z M64 250L190 452H64Z M448 270V452H312Z" />
      <circle cx="331" cy="158" r="70" fill="#E34A1B" />
    </svg>
  )
}
