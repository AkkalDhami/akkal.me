import type { SVGProps } from "react"

const CRIMSON = "#DC143C"
const BLUE = "#003893"
const WHITE = "#FFFFFF"

// Non-rectangular outline of the flag (two stacked pennants).
const OUTLINE = "0,0 100,60 29,60 96,122 0,122"

// 12-pointed sun, centered at (25, 91).
function starPoints(
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  points: number
) {
  const step = Math.PI / points
  return Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner
    const angle = i * step - Math.PI / 2
    return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`
  }).join(" ")
}

const SUN = starPoints(25, 91, 14, 8.5, 12)

export function NepalFlag({
  title = "Flag of Nepal",
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 100 122"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>

      <defs>
        <clipPath id="nepal-flag-clip">
          <polygon points={OUTLINE} />
        </clipPath>
      </defs>

      {/* Crimson field with a blue border (stroke is clipped to the outline) */}
      <g clipPath="url(#nepal-flag-clip)">
        <polygon
          points={OUTLINE}
          fill={CRIMSON}
          stroke={BLUE}
          strokeWidth={12}
          strokeLinejoin="miter"
          strokeMiterlimit={10}
        />
      </g>

      {/* Moon: crescent bowl with rays */}
      <path d="M15,42 A9,9 0 0 0 33,42 Q24,47 15,42 Z" fill={WHITE} />
      <polygon
        points="16,45 17,34 20,39 21,31 23,38 24,29 25,38 27,31 28,39 31,34 32,45"
        fill={WHITE}
      />

      {/* Sun */}
      <polygon points={SUN} fill={WHITE} />
    </svg>
  )
}
