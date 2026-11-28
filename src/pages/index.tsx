import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { home } from 'virtual:content';

const galleryImages = [
  '/assets/uploads/projects/interior-replaster.jpg',
  '/assets/uploads/projects/exterior-render.jpg',
  '/assets/uploads/projects/skim-texture.jpg',
  '/assets/uploads/projects/onsite-crew.jpg',
  '/assets/uploads/projects/interior-finish.jpg',
  '/assets/uploads/projects/exterior-finish.jpg',
];

const serviceImages = [
  '/assets/uploads/projects/room-plastering.jpg',
  '/assets/uploads/projects/render-scaffold.jpg',
  '/assets/uploads/projects/fireplace-skimming.jpg',
  '/assets/uploads/projects/plastic-sheeting.jpg',
  '/assets/uploads/projects/brick-repairs.jpg',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>DK Plastering and Finishers — Expert Plastering in Cape Town</title>
        <meta name="description" content="Professional plastering and finishing services for Cape Town homeowners. Interior, exterior, skimming, waterproofing and repairs. Get a free quote today." />
        <meta property="og:title" content="DK Plastering and Finishers — Expert Plastering in Cape Town" />
        <meta property="og:description" content="Professional plastering and finishing services for Cape Town homeowners. Interior, exterior, skimming, waterproofing and repairs." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ─── HERO ─── */}
        <section className="relative min-h-[88vh] flex items-center overflow-hidden">
          <img
            src="/assets/uploads/projects/hero-home.jpg"
            alt="DK Plastering team plastering the exterior walls of a building on site"
            className="absolute inset-0 w-full h-full object-cover object-[75%_center]"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-2xl"
            >
              <motion.p
                variants={fadeUp}
                className="text-sm font-semibold tracking-widest uppercase text-accent mb-4"
              >
                Cape Town Plastering Specialists
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              >
                {home.hero.headline}
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-lg text-white/80 leading-relaxed mb-10 max-w-xl"
              >
                {home.hero.subheading}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-7 py-3.5 bg-accent text-white font-semibold rounded hover:bg-accent/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                >
                  {home.hero.cta}
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-7 py-3.5 border-2 border-white/60 text-white font-semibold rounded hover:border-white hover:bg-white/10 transition-all duration-200"
                >
                  Our Services
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── DIAGONAL DIVIDER ─── */}
        <div className="relative h-16 bg-background overflow-hidden -mt-1">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <polygon points="0,64 1440,0 1440,64" fill="hsl(var(--background))" />
          </svg>
        </div>

        {/* ─── STATS BAND ─── */}
        <section className="bg-background py-10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {home.stats.items.map((stat) => (
                <motion.div key={stat.id} variants={fadeUp} className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─── SERVICES ─── */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-16"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-3">
                {home.services.sectionLabel}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                {home.services.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl text-lg">
                {home.services.subheading}
              </motion.p>
            </motion.div>

            <div className="flex flex-col gap-20">
              {home.services.items.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={stagger}
                  className={[
                    'grid grid-cols-1 md:grid-cols-2 gap-10 items-center',
                    index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : '',
                  ].join(' ')}
                >
                  <motion.div variants={fadeUp} className="overflow-hidden rounded-lg shadow-md">
                    <img
                      src={serviceImages[index] ?? serviceImages[0]}
                      alt={service.imageAlt}
                      className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </motion.div>
                  <motion.div variants={fadeUp} className="flex flex-col gap-4">
                    <span className="text-xs font-semibold tracking-widest uppercase text-accent">
                      Service {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-primary">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-base">{service.description}</p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-primary transition-colors mt-2 group"
                    >
                      Get a quote for this service
                      <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                    </Link>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── GALLERY ─── */}
        <section className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-12"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-3">
                {home.gallery.sectionLabel}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                {home.gallery.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl text-lg">
                {home.gallery.subheading}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {home.gallery.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-lg shadow-sm cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                >
                  <img
                    src={galleryImages[index] ?? galleryImages[0]}
                    alt={item.imageAlt}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 pointer-events-none" />
                  <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="text-white font-semibold text-sm tracking-wide">{item.title}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-10 text-center"
            >
              <Link
                to="/gallery"
                className="inline-flex items-center px-6 py-3 border-2 border-primary text-primary font-semibold rounded hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              >
                View Full Gallery
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        {/* Avatar photo slots keyed by reviewer id */}
        <section className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="text-center mb-14"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-3">
                {home.testimonials.sectionLabel}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                {home.testimonials.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-xl mx-auto">
                {home.testimonials.subheading}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {home.testimonials.items.map((item) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="bg-background rounded-xl p-7 border border-border shadow-sm flex flex-col gap-5 hover:shadow-md transition-shadow duration-300"
                >
                  {/* Stars */}
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className={i < item.rating ? 'text-accent' : 'text-border'}
                        width="16"
                        height="16"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1">
                    <span className="text-accent text-2xl font-serif leading-none mr-1" aria-hidden="true">"</span>
                    {item.quote}
                    <span className="text-accent text-2xl font-serif leading-none ml-1" aria-hidden="true">"</span>
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-2 border-t border-border">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full shrink-0 border border-border bg-accent/15 flex items-center justify-center text-sm font-bold text-accent"
                    >
                      {item.name
                        .split(' ')
                        .map((n: string) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-primary leading-tight">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-24 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm font-semibold tracking-widest uppercase text-accent mb-4">
                  Get Started
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                  {home.cta.heading}
                </h2>
                <p className="text-white/70 text-lg leading-relaxed">
                  {home.cta.body}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold rounded hover:bg-accent/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg text-base"
                >
                  {home.cta.primaryCta}
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/40 text-white font-semibold rounded hover:border-white hover:bg-white/10 transition-all duration-200 text-base"
                >
                  {home.cta.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
