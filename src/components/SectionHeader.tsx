interface SectionHeaderProps {
  tag: string
  title: string
  highlight: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  tag,
  title,
  highlight,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const parts = title.split(highlight)
  const isCenter = align === 'center'

  return (
    <div
      className={`mb-12 flex flex-col gap-6 lg:mb-16 ${
        isCenter ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between'
      }`}
    >
      <div className={isCenter ? 'max-w-3xl' : 'max-w-2xl'}>
        <span className="mb-4 inline-block text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {tag}
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
          {parts[0]}
          <span className="text-accent">{highlight}</span>
          {parts[1] ?? ''}
        </h2>
      </div>
      {description && (
        <p
          className={`max-w-md text-base leading-relaxed text-muted ${
            isCenter ? '' : 'lg:text-right'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
