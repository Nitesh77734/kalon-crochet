import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BookOpen, Clock3 } from 'lucide-react'
import { useStoreSettings } from '../context/useStoreSettings'
import { Reveal, SafeImage } from '../components/common/Motion'

const articles = [
  {
    id: 'more-than-handmade',
    category: 'CRAFT & CREATIVITY',
    title: 'More Than Just a Handmade Creation.',
    date: 'DECEMBER 15, 2026',
    readTime: '5 MIN READ',
    imageKey: 'journal_featured_image_url',
    variant: 'bags',
    intro:
      'Every stitch carries time, care and creativity. Handmade crochet is more than a beautiful object — it is a reflection of patience, imagination and the love that goes into creating something lasting.',
    sections: [
      {
        heading: 'The Beauty of Creating Slowly',
        paragraphs: [
          'In a world where everything moves quickly, handmade crafts remind us to slow down. Every stitch takes attention, every pattern needs patience, and every finished creation carries a little piece of the person who made it.',
          'Crochet is not simply about making something useful. It is about enjoying the process and appreciating the small details along the way.',
        ],
      },
      {
        heading: 'Made with Care, Made to Be Loved',
        paragraphs: [
          'Unlike mass-produced products, handmade creations have their own personality. Small details, thoughtful colours, and carefully chosen patterns make every piece feel special.',
          'Whether it is a cosy accessory or a decorative piece for your home, handmade crochet brings warmth and character into everyday life.',
        ],
      },
      {
        heading: 'A Little More Meaning in Everyday Life',
        paragraphs: [
          'Choosing handmade means appreciating the time, skill, and effort behind an object. It is a way to bring creativity into our homes and support thoughtful craftsmanship.',
          'At Kalon, we believe the most beautiful things are often the ones made with patience and care.',
        ],
      },
    ],
  },
  {
    id: 'slow-handmade-living',
    category: 'CRAFT & CREATIVITY',
    title: 'The Beauty of Slow, Handmade Living',
    date: 'DECEMBER 12, 2026',
    readTime: '4 MIN READ',
    imageKey: 'journal_story_1_image_url',
    variant: 'bags',
    intro:
      'Discover why handmade creations bring warmth, meaning and personality into our everyday lives. Sometimes the simplest things make life feel a little more special.',
    sections: [
      {
        heading: 'Finding Joy in the Little Things',
        paragraphs: [
          'Slow living is about appreciating everyday moments instead of always rushing towards the next thing. Handmade crafts fit naturally into this way of life.',
          'A carefully made crochet piece can add warmth to a room and remind us that beautiful things do not need to be complicated.',
        ],
      },
      {
        heading: 'The Value of Handmade',
        paragraphs: [
          'Every handmade creation takes time, attention and creativity. The little details make each piece unique and give it a character of its own.',
          'When we choose handmade, we choose to appreciate the process as much as the final product.',
        ],
      },
      {
        heading: 'Make Space for Creativity',
        paragraphs: [
          'Bring handmade pieces into your everyday surroundings. A thoughtful accessory, a soft cushion or a decorative crochet detail can make a space feel more personal.',
          'A slower, more thoughtful lifestyle begins with appreciating the things around us.',
        ],
      },
    ],
  },
  {
    id: 'beginner-crochet-guide',
    category: 'CROCHET GUIDES',
    title: 'A Beginner’s Guide to Crochet',
    date: 'DECEMBER 08, 2026',
    readTime: '5 MIN READ',
    imageKey: 'journal_story_2_image_url',
    variant: 'accessories',
    intro:
      'Curious about crochet? Discover the basics of this creative craft and learn why making something with your own hands can be such a rewarding experience.',
    sections: [
      {
        heading: 'What Is Crochet?',
        paragraphs: [
          'Crochet is a craft in which yarn is turned into fabric using a crochet hook. Different stitches and patterns can create everything from small accessories to beautiful home decorations.',
          'It is a creative activity that allows you to experiment with colours, textures and designs.',
        ],
      },
      {
        heading: 'Start with the Basics',
        paragraphs: [
          'Beginners usually start by learning how to hold the hook and yarn, make a slip knot and create a foundation chain.',
          'Once you become comfortable with these basics, you can explore simple stitches and small beginner-friendly projects.',
        ],
      },
      {
        heading: 'Enjoy the Learning Process',
        paragraphs: [
          'Learning a new craft takes patience. Start with simple patterns, practise regularly and remember that every small improvement matters.',
          'The best part of crochet is seeing your ideas slowly turn into something you can hold and use.',
        ],
      },
    ],
  },
  {
    id: 'little-details-home',
    category: 'LIFESTYLE',
    title: 'Little Details That Make a Home',
    date: 'DECEMBER 02, 2026',
    readTime: '4 MIN READ',
    imageKey: 'journal_story_3_image_url',
    variant: 'decor',
    intro:
      'A home becomes special through the little details that reflect who we are. Thoughtfully handmade pieces can bring warmth and personality into our favourite spaces.',
    sections: [
      {
        heading: 'A Personal Touch',
        paragraphs: [
          'The feeling of home is often created by small details. Favourite colours, meaningful objects and thoughtful decorations make a space feel personal.',
          'Handmade crochet pieces can add a soft and welcoming touch without making a room feel crowded.',
        ],
      },
      {
        heading: 'Mixing Comfort with Creativity',
        paragraphs: [
          'Crochet accessories can work beautifully with natural textures, wooden furniture and neutral interiors.',
          'A small decorative piece can become a lovely detail that brings the entire space together.',
        ],
      },
      {
        heading: 'Make Your Space Your Own',
        paragraphs: [
          'There is no single way to create a beautiful home. Choose pieces that make you feel comfortable and reflect your own style.',
          'Sometimes, it is the smallest handmade details that make a space truly yours.',
        ],
      },
    ],
  },
]

function JournalDetails() {
  const { id } = useParams()
  const { settings } = useStoreSettings()
  const article = articles.find((item) => item.id === id)

  if (!article) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-alabaster px-5 text-center">
        <BookOpen size={40} className="text-terracotta" strokeWidth={1.3} />
        <h1 className="mt-5 font-heading text-4xl text-espresso">
          Story Not Found
        </h1>
        <p className="mt-3 text-sm text-taupe">
          Sorry, this journal story could not be found.
        </p>
        <Link
          to="/journal"
          className="btn-luxury mt-7 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
        >
          <ArrowLeft size={15} />
          Back to Journal
        </Link>
      </main>
    )
  }

  const relatedArticles = articles
    .filter((item) => item.id !== article.id)
    .slice(0, 2)

  return (
    <main className="page-enter min-h-screen bg-alabaster">
      {/* Header */}
      <section className="px-4 pb-12 pt-12 sm:px-6 md:pb-16 md:pt-16 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-taupe transition hover:text-terracotta"
          >
            <ArrowLeft size={14} />
            Back to Journal
          </Link>

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            {article.category}
          </p>

          <h1 className="mt-4 font-heading text-4xl font-normal leading-tight text-espresso sm:text-5xl md:text-6xl">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-taupe">
            <span>{article.date}</span>
            <span className="h-1 w-1 rounded-full bg-terracotta" />
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={12} />
              {article.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Hero Visual */}
      <section className="px-4 sm:px-6 lg:px-10">
        <Reveal variant="curtain" className="mx-auto max-w-5xl">
          <div className="aspect-[16/9] overflow-hidden rounded-sm bg-oat">
            <SafeImage
              src={settings[article.imageKey]}
              alt={article.title}
              fallbackVariant={article.variant}
              fallbackLabel="Kalon Journal"
              fallbackSublabel={article.category}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Body */}
      <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="border-l-2 border-terracotta pl-6 font-heading text-2xl italic leading-relaxed text-espresso sm:text-3xl">
            {article.intro}
          </p>

          <div className="mt-14 space-y-12">
            {article.sections.map((section, index) => (
              <Reveal key={section.heading}>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-terracotta">
                  0{index + 1}
                </p>
                <h2 className="mt-2 font-heading text-3xl text-espresso sm:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm leading-8 text-taupe sm:text-[15px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border-y border-linen py-8">
            <p className="font-heading text-2xl italic text-espresso">
              Made with love, made to last.
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta">
              The Kalon Crochet Journal
            </p>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-oat/75 px-4 py-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                Keep Exploring
              </p>
              <h2 className="mt-2 font-heading text-3xl text-espresso sm:text-4xl">
                Related Stories
              </h2>
            </div>
            <Link
              to="/journal"
              className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso hover:text-terracotta sm:inline-flex"
            >
              All Stories <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {relatedArticles.map((item) => (
              <Link key={item.id} to={`/journal/${item.id}`} className="group">
                <div className="image-zoom aspect-[16/10] overflow-hidden rounded-sm bg-ivory">
                  <SafeImage
                    src={settings[item.imageKey]}
                    alt={item.title}
                    fallbackVariant={item.variant}
                    fallbackLabel={item.title}
                    fallbackSublabel={item.category}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  {item.category}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <h3 className="font-heading text-2xl text-espresso transition group-hover:text-terracotta">
                    {item.title}
                  </h3>
                  <ArrowUpRight size={18} className="shrink-0 text-terracotta" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default JournalDetails
