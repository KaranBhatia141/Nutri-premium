const features = [
  { label: 'Organic', value: 'Certified' },
  { label: 'Source', value: 'Fair Trade' },
  { label: 'Freshness', value: 'Guaranteed' },
]

export function ProductFeatures() {
  return (
    <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
      {features.map((feature, i) => (
        <div key={i} className="text-center">
          <p className="text-xs text-muted-foreground uppercase mb-1">{feature.label}</p>
          <p className="font-semibold text-foreground">{feature.value}</p>
        </div>
      ))}
    </div>
  )
}