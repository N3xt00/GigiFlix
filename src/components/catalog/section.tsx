export function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="py-12">
      <div className="container-cinematic">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">
          {title}
        </h2>
        <div className="relative">{children}</div>
      </div>
    </section>
  )
}
