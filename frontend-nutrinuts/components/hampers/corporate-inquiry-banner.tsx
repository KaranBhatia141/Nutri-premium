import { Mail, MessageCircle, Building2, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CorporateInquiryBanner() {
  return (
    <section className="mt-16 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/5 to-secondary/30 border border-primary/20 p-8 md:p-12">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs tracking-wider uppercase">
            <Building2 size={16} /> B2B & Bulk Orders
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Looking for Corporate Gifting & Custom Boxes?
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base">
            Delight your employees, clients, and partners. We provide custom branding, personalized greeting notes, and bulk doorstep delivery across all locations.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
          <a
            href="https://wa.me/?text=Hi%2C%20I%20am%20interested%20in%20Nutri%20Premium%20Gift%20Hampers%20for%20bulk%20gifting."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white gap-2">
              <MessageCircle size={18} /> Chat on WhatsApp
            </Button>
          </a>
          <a href="mailto:support@nutripremium.com?subject=Corporate%20Gift%20Hamper%20Inquiry">
            <Button variant="outline" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 gap-2">
              <Mail size={18} /> Request Custom Quote
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

