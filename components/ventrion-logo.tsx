import { cn } from "@/lib/utils"

export function VentrionMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 430 524"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-auto", className)}
    >
      <polygon points="0,0 214,97 99,150 99,331 0,379" fill="currentColor" />
      <polygon points="0,398 111,345 350,468 240,524" fill="currentColor" />
      <polygon points="196,204 430,97 430,218 295,281 295,420 196,370" fill="currentColor" />
      <polygon points="314,330 430,276 430,424 365,457 314,431" fill="currentColor" />
    </svg>
  )
}

export function VentrionLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1080 320"
      fill="none"
      aria-hidden="true"
      className={cn("h-11 w-auto text-foreground", className)}
    >
      <g transform="translate(0, 10) scale(0.57)" fill="currentColor">
        <polygon points="0,0 214,97 99,150 99,331 0,379" />
        <polygon points="0,398 111,345 350,468 240,524" />
        <polygon points="196,204 430,97 430,218 295,281 295,420 196,370" />
        <polygon points="314,330 430,276 430,424 365,457 314,431" />
      </g>
      <text
        x="286"
        y="164"
        fill="currentColor"
        fontFamily="var(--font-inter), 'Inter', system-ui, sans-serif"
        fontSize="106"
        fontWeight="700"
        letterSpacing="10"
      >
        VENTRION
      </text>
      <text
        x="291"
        y="224"
        fill="currentColor"
        fillOpacity="0.82"
        fontFamily="var(--font-inter), 'Inter', system-ui, sans-serif"
        fontSize="54"
        fontWeight="500"
        letterSpacing="26"
      >
        LAB
      </text>
    </svg>
  )
}
