import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { services } from 'virtual:content';

const serviceImages = [
  '/airo-assets/images/services/interior-plastering',
  '/airo-assets/images/services/exterior-plastering',
  '/airo-assets/images/services/skimming-smoothing',
  '/airo-assets/images/services/waterproofing',
  '/airo-assets/images/services/repairs-patching',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>{services.meta.title}</title>
        <meta name="description" content={services.meta.description} />
        <meta property="og:title" content={services.meta.title} />
        <meta property="og:description" content={services.meta.description} />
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
                {services.hero.label}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                {services.hero.heading}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-white/70 leading-relaxed">
                {services.hero.subheading}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ─── SERVICES LIST ─── */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-24">
              {services.services.map((service, index) => (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={stagger}
                  className={[
                    'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center',
                    index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : '',
                  ].join(' ')}
                >
                  {/* Image */}
                  <motion.div variants={fadeUp} className="overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={serviceImages[index] ?? serviceImages[0]}
                      alt={service.imageAlt}
                      className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </motion.div>

                  {/* Content */}
                  <motion.div variants={fadeUp} className="flex flex-col gap-5">
                    <span className="text-xs font-semibold tracking-widest uppercase text-accent">
                      {String(index + 1).padStart(2, '0')} / {String(services.services.length).padStart(2, '0')}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-lg font-medium text-muted-foreground italic">
                      {service.tagline}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="flex flex-col gap-2 mt-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                          <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 mt-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded hover:bg-accent transition-colors duration-200 self-start"
                    >
                      Get a Quote
                    </Link>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PROCESS ─── */}
        <section className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-14"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-3">
                {services.process.label}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                {services.process.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl text-lg">
                {services.process.subheading}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {services.process.steps.map((step) => (
                <motion.div
                  key={step.id}
                  variants={fadeUp}
                  className="bg-background rounded-xl p-7 shadow-sm border border-border flex flex-col gap-4"
                >
                  <span className="text-4xl font-bold text-accent/30 leading-none">{step.number}</span>
                  <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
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
              className="max-w-2xl mx-auto"
            >
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-5">
                {services.cta.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/70 text-lg mb-8 leading-relaxed">
                {services.cta.body}
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-accent text-white font-bold rounded hover:bg-accent/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg text-base"
                >
                  {services.cta.buttonLabel}
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
