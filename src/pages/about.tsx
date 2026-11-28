import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { about } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>{about.meta.title}</title>
        <meta name="description" content={about.meta.description} />
        <meta property="og:title" content={about.meta.title} />
        <meta property="og:description" content={about.meta.description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ─── HERO ─── */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <img
            src="/assets/uploads/projects/about-hero.jpg"
            alt="New build in progress — plastering and finishing work"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-2xl"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-4">
                {about.hero.label}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
                {about.hero.heading}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-white/75 leading-relaxed">
                {about.hero.subheading}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ─── STORY ─── */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="flex flex-col gap-5"
              >
                <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent">
                  {about.story.label}
                </motion.p>
                <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
                  {about.story.heading}
                </motion.h2>
                {about.story.paragraphs.map((para, i) => (
                  <motion.p key={i} variants={fadeUp} className="text-muted-foreground leading-relaxed">
                    {para}
                  </motion.p>
                ))}
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="overflow-hidden rounded-xl shadow-lg"
              >
                <img
                  src="/assets/uploads/projects/about-craftsmanship.jpg"
                  alt="Craftsman finishing a stone fireplace surround"
                  className="w-full h-[420px] object-cover"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── STATS ─── */}
        <section className="py-16 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-2 text-center">
                {about.experience.label}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
                {about.experience.heading}
              </motion.h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {about.experience.stats.map((stat) => (
                  <motion.div key={stat.id} variants={fadeUp} className="text-center">
                    <p className="text-4xl font-bold text-accent">{stat.value}</p>
                    <p className="text-sm text-white/60 mt-2 font-medium">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── VALUES ─── */}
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
                {about.values.label}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary">
                {about.values.heading}
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {about.values.items.map((value) => (
                <motion.div
                  key={value.id}
                  variants={fadeUp}
                  className="bg-background rounded-xl p-7 border border-border shadow-sm flex flex-col gap-4"
                >
                  <CheckCircle className="h-6 w-6 text-accent" />
                  <h3 className="text-lg font-bold text-primary">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─── TEAM ─── */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-14"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-3">
                {about.team.label}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                {about.team.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl text-lg">
                {about.team.subheading}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {about.team.members.map((member, index) => (
                <motion.div
                  key={member.id}
                  variants={fadeUp}
                  className="flex flex-col gap-4"
                >
                  {/* Avatar placeholder */}
                  <div className="w-full h-56 rounded-xl bg-muted border border-border overflow-hidden flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-secondary">
                          {member.name.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-xs">Add photo</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-1">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-lg font-bold text-primary">{member.name}</h3>
                    <p className="text-sm font-medium text-secondary mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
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
                {about.cta.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/70 text-lg mb-8 leading-relaxed">
                {about.cta.body}
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-accent text-white font-bold rounded hover:bg-accent/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg text-base"
                >
                  {about.cta.buttonLabel}
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
