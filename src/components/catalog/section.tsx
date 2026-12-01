export function Section({
  title,
  children,
  loading,
  empty,
  action,
}: {
  title: string
  children: React.ReactNode
  loading?: boolean
  empty?: boolean
  action?: React.ReactNode
}) {
  if (loading) {
    return (
      <section className="py-12">
        <div className="container-cinematic">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>
            {action}
          </div>
          <div className="flex gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-48 h-72 rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle">
                <div className="animate-pulse h-48 w-full bg-background-secondary" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background-primary/90 to-transparent">
                  <div className="animate-pulse h-10 w-40 bg-background-secondary mb-1" />
                  <div className="animate-pulse h-6 w-24 bg-background-secondary" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12">
      <div className="container-cinematic">
        <div className="flex items-center justify-between mb-6">
          {empty ? null : <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>}
          {action}
        </div>
        <div className="relative">{children}</div>
      </div>
    </section>
  )
}
