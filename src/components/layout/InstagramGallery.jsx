import { ArrowUpRight } from 'lucide-react'
import { useStoreSettings } from '../../context/useStoreSettings'
import { Reveal, SafeImage } from '../common/Motion'

const galleryItems = [
  {
    number: '01',
    label: 'Handmade Details',
    imageField: 'gallery_image_1_url',
    variant: 'bags',
  },
  {
    number: '02',
    label: 'Everyday Crochet',
    imageField: 'gallery_image_2_url',
    variant: 'accessories',
  },
  {
    number: '03',
    label: 'Made with Love',
    imageField: 'gallery_image_3_url',
    variant: 'decor',
  },
  {
    number: '04',
    label: 'Little Joys',
    imageField: 'gallery_image_4_url',
    variant: 'bags',
  },
]

function InstagramGallery() {
  const { settings } = useStoreSettings()
  const instagramUrl =
    'https://www.instagram.com/fromyarn2you?dmpr=MWdjeDRreTF6MmE1ZQ=='

  return (
    <section className="overflow-hidden bg-alabaster px-4 py-20 sm:px-6 md:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
              A Glimpse of Kalon
            </p>
            <h2 className="mt-3 font-heading text-4xl font-normal text-espresso sm:text-5xl">
              Kalon <span className="italic text-terracotta">Moments.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-taupe">
              Textures, quiet process shots, and the charm of handmade pieces
              out in the wild.
            </p>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-linen bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition hover:border-espresso hover:bg-espresso hover:text-ivory"
          >
            Follow on Instagram
            <ArrowUpRight size={15} />
          </a>
        </Reveal>

        {/* Staggered Gallery */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.number}
              variant="curtain"
              delay={index * 110}
              className={index % 2 === 1 ? 'md:mt-10' : ''}
            >
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group block"
              >
                <div className="image-zoom relative aspect-[4/5] overflow-hidden rounded-sm bg-oat">
                  <SafeImage
                    src={settings[item.imageField]}
                    alt={item.label}
                    fallbackVariant={item.variant}
                    fallbackLabel={item.label}
                    fallbackSublabel={`Moment ${item.number}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />

                  <div className="absolute inset-0 flex items-end bg-espresso/0 p-4 transition-colors duration-500 group-hover:bg-espresso/38">
                    <span className="inline-flex translate-y-3 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.label}
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-taupe">
                  {item.number} / {item.label}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InstagramGallery
