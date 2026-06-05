"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  ChefHat,
  Clock3,
  Eye,
  Filter,
  Menu,
  Palette,
  Play,
  ShoppingBag,
  Sparkles,
  Star,
  X
} from "lucide-react";
import { useMemo, useState } from "react";

const nav = ["Demos", "Menu", "Shop", "Gallery", "Reserve"];

const heroSlides = [
  {
    title: "Delice",
    kicker: "Restaurant & food ecommerce theme",
    copy: "A polished Next.js preview for cafes, bakeries, fine dining, fast food, pubs and artisan food shops.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2200&q=85"
  },
  {
    title: "Taste-first demos",
    kicker: "9 homepage moods",
    copy: "Classic, animated, one-page, shop-first and reservation-first layouts designed to sell at first glance.",
    image: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=2200&q=85"
  },
  {
    title: "Food shop ready",
    kicker: "Products, quick view, carts",
    copy: "Built to present menus, bundles, table booking and ecommerce products in one premium experience.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2200&q=85"
  }
];

const demos = [
  ["Fine Dining", "Reservation-led full-screen story", "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"],
  ["Bakery", "Warm pastry shop with product blocks", "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"],
  ["Coffee Bar", "Editorial cafe homepage", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"],
  ["Fast Food", "High-conversion order layout", "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"],
  ["Pizza", "Family restaurant with deals", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80"],
  ["Organic", "Fresh market and farm food", "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80"]
];

const menuItems = [
  ["Basil Burrata Toast", "Charred sourdough, tomato jam, pistachio crumble", "$18"],
  ["Saffron Seafood Risotto", "Prawn, mussel, parmesan, roasted lemon", "$34"],
  ["Truffle Mushroom Pizza", "Wood-fired crust, wild mushroom, fontina", "$26"],
  ["Cocoa Berry Tart", "Dark chocolate, raspberry, whipped mascarpone", "$14"]
];

const products = [
  ["Chef's Tasting Box", "$49", "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80"],
  ["Patisserie Collection", "$32", "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"],
  ["Artisan Coffee Kit", "$28", "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"],
  ["Weekend Brunch Pack", "$42", "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80"]
];

const gallery = [
  ["food", "https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=700&q=80"],
  ["place", "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=80"],
  ["food", "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80"],
  ["shop", "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80"],
  ["place", "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80"],
  ["shop", "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=700&q=80"]
];

const filters = ["all", "food", "place", "shop"];

function MotionSection({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const { scrollY } = useScroll();
  const heroLift = useTransform(scrollY, [0, 700], [0, 140]);
  const visibleGallery = useMemo(
    () => gallery.filter(([type]) => activeFilter === "all" || type === activeFilter),
    [activeFilter]
  );

  return (
    <main className="min-h-screen font-sans text-ink">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/70 text-white backdrop-blur-xl">
        <div className="flex h-16 w-full items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10">
          <a className="font-display text-2xl font-bold tracking-wide sm:text-3xl" href="#top">Delice</a>
          <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[0.22em] text-white/76 lg:flex">
            {nav.map((item) => (
              <a key={item} className="transition hover:text-saffron" href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <button className="grid size-11 place-items-center rounded-full border border-white/20 transition hover:border-saffron hover:text-saffron" aria-label="Open cart">
              <ShoppingBag size={19} />
            </button>
            <a className="rounded-full bg-saffron px-5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-ink shadow-glow transition hover:bg-white" href="#reserve">
              Buy Theme
            </a>
          </div>
          <button className="grid size-11 place-items-center rounded-full border border-white/20 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.aside
            className="fixed inset-0 z-[60] bg-ink text-white lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <div className="flex h-16 items-center justify-between px-4 sm:h-20 sm:px-5">
              <span className="font-display text-2xl font-bold sm:text-3xl">Delice</span>
              <button className="grid size-11 place-items-center rounded-full border border-white/20" onClick={() => setOpen(false)} aria-label="Close menu">
                <X />
              </button>
            </div>
            <div className="grid gap-1 px-4 pt-8 sm:px-5">
              {nav.map((item) => (
                <a key={item} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 font-display text-3xl sm:py-5 sm:text-4xl" href={`#${item.toLowerCase()}`}>{item}</a>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <section id="top" className="grain relative min-h-screen overflow-hidden bg-ink text-white">
        <AnimatePresence mode="wait">
          <motion.img
            key={heroSlides[slide].image}
            className="absolute inset-0 h-full w-full object-cover"
            src={heroSlides[slide].image}
            alt=""
            style={{ y: heroLift }}
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.44 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/72 to-ink/20" />
        <div className="relative z-10 flex min-h-[720px] w-full items-center px-4 pb-20 pt-24 sm:min-h-screen sm:px-6 sm:pt-28 lg:px-10">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] sm:mb-6 sm:gap-3 sm:px-4 sm:text-sm sm:tracking-[0.2em]">
              <Sparkles size={16} className="text-saffron" /> {heroSlides[slide].kicker}
            </motion.div>
            <AnimatePresence mode="wait">
              <motion.div key={slide} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.55 }}>
                <h1 className="font-display text-[clamp(3.15rem,15vw,11rem)] font-black leading-[0.94] text-balance sm:leading-none">{heroSlides[slide].title}</h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 sm:mt-6 sm:text-lg sm:leading-8 md:text-2xl">{heroSlides[slide].copy}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a className="inline-flex items-center justify-center gap-3 rounded-full bg-flame px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-glow transition hover:bg-saffron hover:text-ink sm:px-8 sm:tracking-[0.18em]" href="#demos">
                Explore Demos <ArrowRight size={19} />
              </a>
              <button className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:border-saffron hover:text-saffron sm:px-8 sm:tracking-[0.18em]">
                <Play size={19} /> Watch Preview
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setSlide(index)}
              aria-label={`Show slide ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${index === slide ? "w-12 bg-saffron" : "w-6 bg-white/36"}`}
            />
          ))}
        </div>
      </section>

      <MotionSection className="bg-white py-8 sm:py-10">
        <div className="grid w-full grid-cols-2 gap-3 px-4 text-center sm:grid-cols-3 sm:gap-4 sm:px-6 lg:grid-cols-6 lg:px-10">
          {["32 pages", "9 homes", "Shop ready", "Parallax", "Masonry", "Quick view"].map((item) => (
            <div key={item} className="rounded border border-ink/10 bg-cream px-3 py-4 text-xs font-black uppercase tracking-[0.12em] text-coal sm:px-4 sm:py-5 sm:text-sm sm:tracking-[0.18em]">{item}</div>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="demos" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="w-full">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-flame">Homepage collection</p>
              <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl md:text-7xl">Sell every food concept</h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-coal/72 sm:text-lg sm:leading-8">Each demo feels premium on its own, while the system stays flexible for WordPress themes, HTML templates, ecommerce shops and one-page restaurant sites.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {demos.map(([title, copy, image], index) => (
              <motion.article
                key={title}
                className="group overflow-hidden rounded-lg bg-white shadow-[0_18px_60px_rgba(22,21,21,0.1)]"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img className="h-full w-full object-cover transition duration-700 group-hover:scale-110" src={image} alt={`${title} restaurant demo`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <button className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-white text-ink opacity-0 transition group-hover:scale-100 group-hover:opacity-100" aria-label={`Preview ${title}`}>
                    <Eye />
                  </button>
                  <span className="absolute left-4 top-4 rounded-full bg-saffron px-3 py-1 text-xs font-black uppercase tracking-[0.16em]">Home {index + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl font-bold">{title}</h3>
                  <p className="mt-2 text-coal/68">{copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="menu" className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <img className="absolute inset-0 h-full w-full object-cover opacity-18" src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=2200&q=85" alt="" />
        <div className="relative grid w-full gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-saffron">Animated menu</p>
            <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl md:text-7xl">A menu that feels alive</h2>
            <p className="mt-5 text-base leading-7 text-white/72 sm:mt-6 sm:text-lg sm:leading-8">Compact enough for scanning, expressive enough to make a buyer imagine their own restaurant inside the theme.</p>
          </div>
          <div className="grid gap-4">
            {menuItems.map(([title, copy, price]) => (
              <motion.div key={title} className="flex flex-col justify-between gap-2 border-b border-white/12 pb-5 sm:flex-row sm:items-start sm:gap-4" whileHover={{ x: 8 }}>
                <div>
                  <h3 className="font-display text-2xl font-bold">{title}</h3>
                  <p className="mt-1 text-white/62">{copy}</p>
                </div>
                <span className="font-display text-3xl text-saffron">{price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="shop" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="w-full">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-basil">Ecommerce pages</p>
              <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl md:text-7xl">Food shop built in</h2>
            </div>
            <a className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white sm:w-fit sm:tracking-[0.16em]" href="#reserve">
              Start selling <ArrowRight size={18} />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map(([title, price, image]) => (
              <article key={title} className="group overflow-hidden rounded-lg border border-ink/10 bg-cream">
                <div className="relative aspect-square overflow-hidden">
                  <img className="h-full w-full object-cover transition duration-700 group-hover:scale-110" src={image} alt={title} />
                  <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-sm font-black">{price}</div>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex text-saffron">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
                  <h3 className="font-display text-2xl font-bold">{title}</h3>
                  <button className="mt-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-flame">Quick view <ChevronDown size={16} /></button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="gallery" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="w-full">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-flame">Isotope style gallery</p>
              <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl md:text-7xl">Filterable stories</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveFilter(item)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-black uppercase tracking-[0.12em] transition sm:px-5 sm:text-sm sm:tracking-[0.16em] ${activeFilter === item ? "bg-flame text-white" : "bg-white text-ink"}`}
                >
                  <Filter size={15} /> {item}
                </button>
              ))}
            </div>
          </div>
          <motion.div layout className="grid auto-rows-[220px] gap-4 sm:auto-rows-[260px] sm:gap-5 md:grid-cols-3">
            <AnimatePresence>
              {visibleGallery.map(([type, image], index) => (
                <motion.figure
                  layout
                  key={image}
                  className={`relative overflow-hidden rounded-lg ${index === 0 ? "md:row-span-2" : ""}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                >
                  <img className="h-full w-full object-cover" src={image} alt={`${type} gallery item`} />
                  <figcaption className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em]">{type}</figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </MotionSection>

      <MotionSection id="reserve" className="bg-ink px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-10">
        <div className="grid w-full gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-saffron">Reservation and purchase CTA</p>
            <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl md:text-7xl">Ready for ThemeForest buyers</h2>
            <div className="mt-8 grid gap-4">
              {[
                [BadgeCheck, "Responsive Next.js TypeScript build"],
                [Palette, "Color-rich sections without broken preview assets"],
                [ChefHat, "Restaurant, cafe, bakery, pizza and shop layouts"],
                [Clock3, "Scroll reveals, hover motion and mobile menu"]
              ].map(([Icon, text]) => (
                <div key={text as string} className="flex items-center gap-4 text-white/80">
                  <span className="grid size-11 place-items-center rounded-full bg-white/10 text-saffron"><Icon size={20} /></span>
                  <span>{text as string}</span>
                </div>
              ))}
            </div>
          </div>
          <form className="rounded-lg bg-white p-5 text-ink shadow-glow sm:p-6 md:p-9">
            <div className="grid gap-5 md:grid-cols-2">
              {["Name", "Email", "Theme type", "Launch date"].map((label) => (
                <label key={label} className="grid gap-2 text-xs font-bold uppercase tracking-[0.12em] text-coal/64 sm:text-sm sm:tracking-[0.15em]">
                  {label}
                  <input className="h-14 rounded border border-ink/12 bg-cream px-4 text-base font-semibold normal-case tracking-normal outline-none focus:border-flame" placeholder={label} />
                </label>
              ))}
            </div>
            <label className="mt-5 grid gap-2 text-xs font-bold uppercase tracking-[0.12em] text-coal/64 sm:text-sm sm:tracking-[0.15em]">
              Project notes
              <textarea className="min-h-32 rounded border border-ink/12 bg-cream p-4 text-base font-semibold normal-case tracking-normal outline-none focus:border-flame" placeholder="Restaurant, cafe, WooCommerce, HTML, WordPress..." />
            </label>
            <button className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-flame px-6 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-ink sm:px-8 sm:tracking-[0.18em]">
              <CalendarDays size={19} /> Request demo
            </button>
          </form>
        </div>
      </MotionSection>

      <footer className="bg-white px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex w-full flex-col justify-between gap-4 text-sm text-coal/64 md:flex-row">
          <p className="font-display text-3xl font-bold text-ink">Delice</p>
          <p>Next.js + Tailwind CSS + Framer Motion restaurant theme preview.</p>
        </div>
      </footer>
    </main>
  );
}
