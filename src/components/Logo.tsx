export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#" className={`flex items-center gap-2 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L21 20H3L12 3Z" fill="#ff4d00" />
      </svg>
      <span className="text-lg font-bold tracking-tight text-white">Growthecture</span>
    </a>
  )
}
