import { ArrowUpRight, Sparkles } from 'lucide-react'

const marqueeItems = [
  'Handcrafted Stitch by Stitch',
  'Small-Batch Slow Fashion',
  'Thoughtfully Gift Wrapped',
  'Made With Love in India',
  'Heirloom-Quality Yarn',
  'Timeless Handmade Luxury',
]

function MarqueeStrip() {
  const repeated = [...marqueeItems, ...marqueeItems]

  return (
    <div className="marquee-wrapper overflow-hidden border-y border-linen/90 bg-espresso py-3.5 text-ivory">
      <div className="marquee-track flex items-center gap-10 pr-10">
        {repeated.map((text, index) => (
          <div
            key={`${text}-${index}`}
            className="flex shrink-0 items-center gap-10"
          >
            <span className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory/90">
              <Sparkles size={11} className="text-brass" />
              {text}
            </span>
            <ArrowUpRight size={12} className="text-terracotta/80" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarqueeStrip
