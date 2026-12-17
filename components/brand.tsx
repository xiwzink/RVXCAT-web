type IconProps = { className?: string }

export function CatMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M5 4 L13 11 H19 L27 4 V26 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 Z" fill="currentColor" />
      <rect x="10" y="16" width="4" height="4" rx="0.5" fill="var(--accent)" />
      <rect x="18" y="16" width="4" height="4" rx="0.5" fill="var(--accent)" />
    </svg>
  )
}

export function XLogo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function GithubMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.575.105.785-.25.785-.555 0-.275-.01-1-.015-1.96-3.2.695-3.875-1.545-3.875-1.545-.525-1.33-1.28-1.685-1.28-1.685-1.045-.715.08-.7.08-.7 1.155.08 1.765 1.185 1.765 1.185 1.025 1.76 2.69 1.25 3.35.955.105-.745.4-1.25.73-1.54-2.555-.29-5.24-1.28-5.24-5.69 0-1.255.45-2.285 1.185-3.09-.12-.29-.515-1.46.11-3.045 0 0 .965-.31 3.165 1.18a10.95 10.95 0 0 1 5.76 0c2.2-1.49 3.165-1.18 3.165-1.18.625 1.585.23 2.755.115 3.045.74.805 1.185 1.835 1.185 3.09 0 4.42-2.69 5.395-5.255 5.68.41.355.78 1.055.78 2.13 0 1.54-.015 2.78-.015 3.16 0 .31.205.67.79.555C20.21 21.385 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export function RobloxMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor" fillRule="evenodd">
      <path d="M5.2 1.5 22.5 6.2 17.8 22.5 1.5 17.8 6.2 1.5Zm5.4 8.1-1 3.8 3.8 1 1-3.8-3.8-1Z" transform="rotate(0 12 12)" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <span className="flex size-9 items-center justify-center rounded-md border-2 border-border bg-primary text-primary-foreground shadow-block">
        <CatMark className="size-6" />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight">RVXCat</span>
    </span>
  )
}
