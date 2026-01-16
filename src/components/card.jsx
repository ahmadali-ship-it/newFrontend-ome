export default function Card({
  icon: Icon,
  title,
  count,
  iconBg = "bg-blue-100",
  iconColor = "text-blue-600",
}) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div
          className={`h-12 w-12 rounded-lg flex items-center justify-center ${iconBg}`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <h2 className="text-2xl font-semibold">{count}</h2>
        </div>
      </div>
    </div>
  )
}
