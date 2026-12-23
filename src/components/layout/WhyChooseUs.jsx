import { Gift, HandHeart, Heart, Sparkles } from 'lucide-react'
import { FlipCard, Reveal } from '../common/Motion'

const features = [
  {
    number: '01',
    icon: HandHeart,
    title: 'Made by Hand',
    description: 'Every creation is thoughtfully handcrafted with patience.',
    detail:
      'Zero factory assembly lines — each piece takes hours of focused hand-crocheting and careful tension checking so it lasts for years.',
  },
  {
    number: '02',
    icon: Heart,
    title: 'Made with Love',
    description: 'Personal touches make every piece feel unmistakably yours.',
    detail:
      'From yarn selection to neat hidden ends, every subtle finish reflects pride in slow craftsmanship and genuine care.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Unique Designs',
    description: 'Expressive pieces that bring quiet character to daily life.',
    detail:
      'Soft earthy palettes meet modern silhouettes — versatile enough to elevate both minimal outfits and warm home corners.',
  },
  {
    number: '04',
    icon: Gift,
    title: 'Perfect for Gifting',
    description: 'Thoughtful handmade keepsakes for meaningful moments.',
    detail:
      'Beautifully wrapped and ready to delight — a heartfelt gift that carries real human time and story.',
  },
]

function WhyChooseUs() {
  return (
    <section className="linen-texture bg-ivory px-4 py-20 sm:px-6 md:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            The Kalon Difference
          </p>
          <h2 className="mt-4 font-heading text-4xl font-normal leading-tight text-espresso sm:text-5xl">
            Little Things. <span className="italic text-terracotta">Made Special.</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-taupe">
            Hover or tap any card to flip and discover why handmade truly
            feels different.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon

            return (
              <Reveal key={item.title} delay={index * 100} className="group">
                <FlipCard
                  aspectClass="aspect-[4/4.3]"
                  front={
                    <div className="flex h-full flex-col justify-between rounded-sm border border-linen bg-alabaster p-7">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-oat text-terracotta">
                          <Icon size={22} strokeWidth={1.5} />
                        </div>
                        <span className="font-heading text-2xl italic text-linen">
                          {item.number}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-heading text-2xl text-espresso">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-6 text-taupe">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  }
                  back={
                    <div className="flex h-full flex-col justify-between rounded-sm bg-espresso p-7 text-ivory">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">
                        Promise {item.number}
                      </span>

                      <div>
                        <h3 className="font-heading text-2xl italic text-ivory">
                          {item.title}
                        </h3>
                        <div className="my-3.5 h-px w-10 bg-terracotta" />
                        <p className="text-sm leading-6 text-ivory/80">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  }
                />
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
