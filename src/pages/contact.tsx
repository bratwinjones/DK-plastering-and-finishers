import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { contact } from 'virtual:content';
import QuoteRequestForm from '@/components/QuoteRequestForm';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>{contact.meta.title}</title>
        <meta name="description" content={contact.meta.description} />
        <meta property="og:title" content={contact.meta.title} />
        <meta property="og:description" content={contact.meta.description} />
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
                {contact.hero.label}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                {contact.hero.heading}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-white/70 leading-relaxed">
                {contact.hero.subheading}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ─── MAIN CONTENT ─── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">

              {/* ── LEFT: Contact details ── */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="lg:col-span-2 flex flex-col gap-8"
              >
                <motion.div variants={fadeUp}>
                  <h2 className="text-2xl font-bold text-primary mb-6">{contact.details.heading}</h2>

                  <div className="flex flex-col gap-5">
                    {/* Phone */}
                    <a
                      href={`tel:${contact.details.phone.replace(/\s/g, '')}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                        <Phone className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">Phone</p>
                        <p className="text-base font-semibold text-primary group-hover:text-accent transition-colors">{contact.details.phone}</p>
                      </div>
                    </a>

                    {/* Email */}
                    <a
                      href={`mailto:${contact.details.email}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                        <Mail className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">Email</p>
                        <p className="text-base font-semibold text-primary group-hover:text-accent transition-colors">{contact.details.email}</p>
                      </div>
                    </a>

                    {/* Location */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">Location</p>
                        <p className="text-base font-semibold text-primary">{contact.details.address}</p>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{contact.details.serviceArea}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Hours */}
                <motion.div variants={fadeUp} className="bg-muted rounded-xl p-6 border border-border">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-4 w-4 text-accent" />
                    <h3 className="text-sm font-bold text-primary uppercase tracking-wide">Business Hours</h3>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {contact.details.hours.map((row) => (
                      <div key={row.id} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{row.days}</span>
                        <span className="font-semibold text-primary">{row.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* ── RIGHT: Quote form ── */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="lg:col-span-3"
              >
                <motion.div variants={fadeUp} className="mb-7">
                  <h2 className="text-2xl font-bold text-primary mb-2">{contact.form.heading}</h2>
                  <p className="text-muted-foreground">{contact.form.subheading}</p>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <QuoteRequestForm />
                </motion.div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ─── MAP PLACEHOLDER ─── */}
        <section className="bg-muted border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-8"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-accent mb-2">
                Service Area
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-primary">
                We Cover Cape Town & Surrounds
              </motion.h2>
            </motion.div>

            {/* Map embed placeholder */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="w-full h-80 rounded-xl overflow-hidden border border-border shadow-sm bg-secondary/10 flex items-center justify-center"
            >
              <div className="text-center flex flex-col items-center gap-3 text-muted-foreground">
                <MapPin className="h-10 w-10 text-accent/50" />
                <p className="text-sm font-medium">Map coming soon</p>
                <p className="text-xs max-w-xs">Add a Google Maps embed here to show your service area. Ask me to add a map and I'll set it up.</p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
