import { j as jsxRuntimeExports } from "./_libs/react.mjs";
import { m as motion } from "./_libs/framer-motion.mjs";
import { P as Phone, M as Mail, a as MapPin, C as Clock } from "./_libs/lucide-react.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  })
};
const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    content: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+918708438281", className: "transition-colors hover:text-navy", children: "+91 870 843 8281" })
  },
  {
    icon: Mail,
    label: "Email",
    content: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: "mailto:namamimedical2021@gmail.com",
        className: "transition-colors hover:text-navy break-all",
        children: "namamimedical2021@gmail.com"
      }
    )
  },
  {
    icon: MapPin,
    label: "Address",
    content: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Opposite Ginni Skin Care Hospital, Panchwati Road, Near Panchwati Chowk",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "Ekta Nagar, Palwal, Haryana"
    ] })
  },
  {
    icon: Clock,
    label: "Hours",
    content: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mon – Sat: 9:00 AM – 8:00 PM" })
  }
];
function ComingSoon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "relative min-h-[100svh] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-0", "aria-hidden": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(74,144,196,0.22),transparent_55%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_70%,rgba(11,42,91,0.08),transparent_50%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_10%_80%,rgba(107,143,191,0.15),transparent_45%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-[0.35]",
          style: {
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center sm:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.img,
        {
          src: "/namami-logo.jpg",
          alt: "Namami Medical Agency — Always Deliver More Than Expectations",
          custom: 0,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "mb-10 w-[min(100%,420px)] object-contain drop-shadow-[0_12px_40px_rgba(11,42,91,0.12)] sm:mb-12 sm:w-[min(100%,480px)]"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          custom: 1,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "font-sans text-[0.7rem] font-medium uppercase tracking-[0.35em] text-sky",
          children: "New website"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h1,
        {
          custom: 2,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "mt-3 font-display text-4xl font-medium tracking-tight text-navy sm:text-5xl md:text-6xl",
          children: "Coming Soon"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          custom: 3,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "mt-4 max-w-md font-sans text-base leading-relaxed text-slate sm:text-lg",
          children: "We are preparing something better for you. Reach us anytime while we finish the new site."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          custom: 4,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "mt-8 h-px w-16 bg-gradient-to-r from-transparent via-sky to-transparent",
          "aria-hidden": true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          custom: 5,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "mt-10 w-full max-w-lg",
          "aria-labelledby": "visit-heading",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                id: "visit-heading",
                className: "font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-sky",
                children: "Visit us"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-5 text-left", children: contactItems.map(({ icon: Icon, label, content }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/[0.06] text-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4", strokeWidth: 1.75, "aria-hidden": true }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-xs font-medium uppercase tracking-wider text-sky/80", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 font-sans text-[0.95rem] leading-snug text-navy/85", children: content })
              ] })
            ] }, label)) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          custom: 6,
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          className: "mt-14 font-serif text-sm italic text-sky",
          children: "Always Deliver More Than Expectations"
        }
      )
    ] })
  ] });
}
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ComingSoon, {});
}
export {
  HomePage as component
};
