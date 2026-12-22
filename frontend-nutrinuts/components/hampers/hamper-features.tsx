import { Gift, ShieldCheck, HeartHandshake, Truck } from 'lucide-react'

export function HamperFeatures() {
  const features = [
    { icon: Gift, title: 'Luxury Box Packaging', desc: 'Curated artisanal presentation' },
    { icon: HeartHandshake, title: 'Free Custom Greeting', desc: 'Add personalized gift note' },
    { icon: ShieldCheck, title: 'Grade-A Sealed Fresh', desc: 'Airtight nitrogen fresh seal' },
    { icon: Truck, title: 'Safe Doorstep Delivery', desc: 'Secure bubble wrap protection' },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
      {features.map((item, i) => {
        const Icon = item.icon
        return (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/40 border border-border/50">
            <Icon size={18} className="text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-foreground">{item.title}</p>
              <p className="text-[11px] text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

