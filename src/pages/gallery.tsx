import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { gallery } from 'virtual:content';

// Before/after image pairs per project (in category order)
const projectImages: Record<string, { before: string; after: string }> = {
  'proj-int-1': {
    before: '/assets/uploads/projects/brick-repairs.jpg',
    after: '/assets/uploads/projects/after-lounge.jpg',
  },
  'proj-int-2': {
    before: '/assets/uploads/projects/onsite-crew.jpg',
    after: '/assets/uploads/projects/interior-replaster.jpg',
  },
  'proj-int-3': {
    before: '/assets/uploads/projects/fireplace-before.jpg',
    after: '/assets/uploads/projects/fireplace-after.jpg',
  },
  'proj-ext-1': {
    before: '/assets/uploads/projects/before-exterior.jpg',
    after: '/assets/uploads/projects/exterior-finish.jpg',
  },
  'proj-skim-1': {
    before: '/assets/uploads/projects/before-bedroom.jpg',
    after: '/assets/uploads/projects/room-plastering.jpg',
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

export default function GalleryPage() {
  return (
    <>
      <Helmet>
        <title>{gallery.meta.title}</title>
        <meta name="description" content={gallery.meta.description} />
        <meta property="og:title" content={gallery.meta.title} />
        <meta property="og:description" content={gallery.meta.description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ─── HERO ─── */}
        <section className="bg-primary py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-2xl"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-4">
                {gallery.hero.label}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                {gallery.hero.heading}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-white/70 leading-relaxed">
                {gallery.hero.subheading}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ─── PLACEHOLDER NOTE ─── */}
        <div className="bg-accent/10 border-b border-accent/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3">
            <span className="text-accent text-lg leading-none mt-0.5">ℹ</span>
            <div>
              <p className="text-sm font-semibold text-primary">{gallery.note.heading}</p>
              <p className="text-sm text-muted-foreground">{gallery.note.body}</p>
            </div>
          </div>
        </div>

        {/* ─── CATEGORIES ─── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-20">
              {gallery.categories.map((category, catIndex) => (
                <motion.div
                  key={category.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={stagger}
                >
                  {/* Category heading */}
                  <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
                    <span className="text-xs font-semibold tracking-widest uppercase text-accent">
                      {String(catIndex + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary">{category.label}</h2>
                    <div className="flex-1 h-px bg-border" />
                  </motion.div>

                  {/* Projects in this category */}
                  <div className="flex flex-col gap-14">
                    {category.projects.map((project) => {
                      const imgs = projectImages[project.id];
                      return (
                        <motion.div
                          key={project.id}
                          variants={fadeUp}
                          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
                        >
                          {/* Before / After images */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Before */}
                            <div className="flex flex-col gap-2">
                              <div className="overflow-hidden rounded-lg shadow-sm border border-border">
                                <img
                                  src={imgs?.before ?? '/assets/uploads/projects/onsite-crew.jpg'}
                                  alt={project.beforeAlt}
                                  className="w-full h-52 object-cover"
                                  loading="lazy"
                                />
                              </div>
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                <span className="w-2 h-2 rounded-full bg-secondary inline-block" />
                                Before
                              </span>
                            </div>
                            {/* After */}
                            <div className="flex flex-col gap-2">
                              <div className="overflow-hidden rounded-lg shadow-sm border border-border">
                                <img
                                  src={imgs?.after ?? '/assets/uploads/projects/interior-replaster.jpg'}
                                  alt={project.afterAlt}
                                  className="w-full h-52 object-cover"
                                  loading="lazy"
                                />
                              </div>
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
                                <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                                After
                              </span>
                            </div>
                          </div>

                          {/* Project details */}
                          <div className="flex flex-col gap-3 lg:pt-2">
                            <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                            <p className="text-sm text-accent font-medium">{project.location}</p>
                            <p className="text-muted-foreground leading-relaxed text-sm">{project.description}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FULL GRID ─── */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-10"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-3">
                More Work
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-primary">
                Additional Projects
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {[
                { slot: '/assets/uploads/projects/interior-replaster.jpg', label: 'Interior Plastering', alt: 'Finished interior plastered room' },
                { slot: '/assets/uploads/projects/exterior-render.jpg', label: 'Exterior Render', alt: 'Exterior rendered Cape Town home' },
                { slot: '/assets/uploads/projects/skim-texture.jpg', label: 'Skim Coat Finish', alt: 'Smooth skim coat plaster wall' },
                { slot: '/assets/uploads/projects/onsite-crew.jpg', label: 'On-Site Work', alt: 'Plastering contractor at work' },
                { slot: '/assets/uploads/projects/interior-finish.jpg', label: 'Interior Finish', alt: 'Renovated interior with fresh plaster' },
                { slot: '/assets/uploads/projects/exterior-finish.jpg', label: 'Exterior Finish', alt: 'Completed exterior plastering project' },
                { slot: '/assets/uploads/projects/gallery-01.jpg', label: 'Window & Door Detail', alt: 'Fresh plaster finish around a window and door' },
                { slot: '/assets/uploads/projects/gallery-02.jpg', label: 'Gable Rendering', alt: 'Team rendering the gable of a face-brick home' },
                { slot: '/assets/uploads/projects/gallery-03.jpg', label: 'Exterior Re-render', alt: 'Re-rendering the exterior of a face-brick home' },
                { slot: '/assets/uploads/projects/gallery-04.jpg', label: 'Garage Rendering', alt: 'Rendering a double garage from scaffold' },
                { slot: '/assets/uploads/projects/gallery-05.jpg', label: 'Completed Grey Render', alt: 'Finished grey exterior render on a modern home' },
                { slot: '/assets/uploads/projects/gallery-06.jpg', label: 'Ceiling Skimming', alt: 'Skimming a ceiling to a smooth finish' },
                { slot: '/assets/uploads/projects/gallery-07.jpg', label: 'Interior Block Plaster', alt: 'Plastering interior block walls ready for paint' },
                { slot: '/assets/uploads/projects/gallery-08.jpg', label: 'Floor Screeding', alt: 'Freshly screeded floor in a plastered room' },
                { slot: '/assets/uploads/projects/gallery-09.jpg', label: 'Blockwork Construction', alt: 'Building a new block wall on site' },
                { slot: '/assets/uploads/projects/gallery-10.jpg', label: 'Roofline Work', alt: 'Roofline and gutter work with ladder access' },
                { slot: '/assets/uploads/projects/gallery-11.jpg', label: 'Ready for Paint', alt: 'Plastered interior room with windows protected' },
                { slot: '/assets/uploads/projects/gallery-12.jpg', label: 'Doorway Finishing', alt: 'Fresh plaster around an interior doorway' },
                { slot: '/assets/uploads/projects/gallery-13.jpg', label: 'Scaffold Rendering', alt: 'Rendering a home exterior from scaffold' },
                { slot: '/assets/uploads/projects/gallery-14.jpg', label: 'Completed Garage', alt: 'Finished double garage exterior' },
                { slot: '/assets/uploads/projects/gallery-15.jpg', label: 'Site Preparation', alt: 'Clearing and preparing a building site' },
                { slot: '/assets/uploads/projects/gallery-16.jpg', label: 'Paving Installation', alt: 'New paving laid along a courtyard' },
                { slot: '/assets/uploads/projects/gallery-17.jpg', label: 'Paving Finishing', alt: 'Sweeping sand into new paving joints' },
                { slot: '/assets/uploads/projects/gallery-18.jpg', label: 'Boundary Wall', alt: 'Newly rendered boundary wall along the street' },
                { slot: '/assets/uploads/projects/gallery-19.jpg', label: 'Courtyard Paving', alt: 'Completed paving between home and boundary wall' },
                { slot: '/assets/uploads/projects/gallery-20.jpg', label: 'Joint Cleanup', alt: 'Finishing touches on freshly laid paving' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-lg shadow-sm cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                >
                  <img
                    src={item.slot}
                    alt={item.alt}
                    className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 pointer-events-none" />
                  <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="text-white font-semibold text-sm tracking-wide">{item.label}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-xl mx-auto"
            >
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-5">
                {gallery.cta.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/70 text-lg mb-8 leading-relaxed">
                {gallery.cta.body}
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-accent text-white font-bold rounded hover:bg-accent/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg text-base"
                >
                  {gallery.cta.buttonLabel}
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
