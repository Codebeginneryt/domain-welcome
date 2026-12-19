import { motion } from "motion/react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    content: (
      <a href="tel:+918708438281" className="transition-colors hover:text-navy">
        +91 870 843 8281
      </a>
    ),
  },
  {
    icon: Mail,
    label: "Email",
    content: (
      <a
        href="mailto:namamimedical2021@gmail.com"
        className="transition-colors hover:text-navy break-all"
      >
        namamimedical2021@gmail.com
      </a>
    ),
  },
  {
    icon: MapPin,
    label: "Address",
    content: (
      <span>
        Opposite Ginni Skin Care Hospital, Panchwati Road, Near Panchwati Chowk
        <br />
        Ekta Nagar, Palwal, Haryana
      </span>
    ),
  },
  {
    icon: Clock,
    label: "Hours",
    content: <span>Mon – Sat: 9:00 AM – 8:00 PM</span>,
  },
];

export function ComingSoon() {
  return (
    <main className="relative min-h-[100svh] overflow-hidden">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(74,144,196,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_70%,rgba(11,42,91,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_10%_80%,rgba(107,143,191,0.15),transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center sm:px-8">
        <motion.img
          src="/namami-logo.jpg"
          alt="Namami Medical Agency — Always Deliver More Than Expectations"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-10 w-[min(100%,420px)] object-contain drop-shadow-[0_12px_40px_rgba(11,42,91,0.12)] sm:mb-12 sm:w-[min(100%,480px)]"
        />

        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.35em] text-sky"
        >
          New website
        </motion.p>

        <motion.h1
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-3 font-display text-4xl font-medium tracking-tight text-navy sm:text-5xl md:text-6xl"
        >
          Coming Soon
        </motion.h1>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-4 max-w-md font-sans text-base leading-relaxed text-slate sm:text-lg"
        >
          We are preparing something better for you. Reach us anytime while we finish the new site.
        </motion.p>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 h-px w-16 bg-gradient-to-r from-transparent via-sky to-transparent"
          aria-hidden
        />

        <motion.section
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 w-full max-w-lg"
          aria-labelledby="visit-heading"
        >
          <h2
            id="visit-heading"
            className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-sky"
          >
            Visit us
          </h2>

          <ul className="mt-6 space-y-5 text-left">
            {contactItems.map(({ icon: Icon, label, content }) => (
              <li key={label} className="flex gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/[0.06] text-navy">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-xs font-medium uppercase tracking-wider text-sky/80">
                    {label}
                  </p>
                  <p className="mt-0.5 font-sans text-[0.95rem] leading-snug text-navy/85">
                    {content}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.p
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-14 font-serif text-sm italic text-sky"
        >
          Always Deliver More Than Expectations
        </motion.p>
      </div>
    </main>
  );
}
