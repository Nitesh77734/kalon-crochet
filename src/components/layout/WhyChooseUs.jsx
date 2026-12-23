
import {
  Heart,
  HandHeart,
  Sparkles,
  Gift,
} from 'lucide-react'

const features = [
  {
    icon: HandHeart,
    title: 'Made by Hand',
    description:
      'Every creation is thoughtfully handcrafted with patience and care.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description:
      'Little details and personal touches make every piece special.',
  },
  {
    icon: Sparkles,
    title: 'Unique Designs',
    description:
      'Discover creative pieces that bring personality to everyday life.',
  },
  {
    icon: Gift,
    title: 'Perfect for Gifting',
    description:
      'Thoughtful handmade creations for meaningful little moments.',
  },
]

function WhyChooseUs() {
  return (
    <section className="bg-oat px-5 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">

        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
            The Kalon Difference
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-espresso md:text-5xl">
            Little Things. Made Special.
          </h2>

          <p className="mt-5 text-sm leading-7 text-taupe">
            We celebrate the beauty of handmade craftsmanship
            and the little details that make every creation meaningful.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                style={{ transitionDelay: `${index * 120}ms` }}
                className="reveal hover-lift bg-ivory px-7 py-9"
              >
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-oat text-terracotta">
                  <Icon size={23} strokeWidth={1.5} />
                </div>

                <h3 className="font-heading text-xl text-espresso">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-taupe">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
