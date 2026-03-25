"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence, PanInfo } from "framer-motion";

type Project = {
  id: number;
  name: string;
  packageName: string;
  description: string;
  logo?: string;
  url: string;
};

type PackagePlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

const BRAND_GRADIENT =
  "linear-gradient(135deg, rgb(1, 205, 209) 0%, rgb(0, 193, 233) 20%, rgb(76, 175, 237) 45%, rgb(143, 120, 233) 72%, rgb(160, 93, 227) 100%)";

const gradientTextStyle: React.CSSProperties = {
  backgroundImage: BRAND_GRADIENT,
  WebkitBackgroundClip: "text",
  color: "transparent",
};

const packagePlans: PackagePlan[] = [
  {
    name: "Basic",
    price: "$500+",
    description:
      "A clean starter website for businesses that need a polished online presence.",
    features: [
      "Up to 3 pages",
      "Simple design",
      "Mobile responsive",
      "Contact form",
      "3 Revisions",
      "Optional Monthly Hosting and Maintenance",
    ],
  },
  {
    name: "Custom",
    price: "$800+",
    description:
      "A more tailored website with stronger styling, layout, and overall polish.",
    features: [
      "Up to 5 pages",
      "Custom design",
      "Mobile responsive",
      "Contact form",
      "Basic SEO",
      "Mobile Responsive",
      "5 Revisions",
      "Optional Monthly Hosting and Maintenance",
    ],
    featured: true,
  },
  {
    name: "Prestige",
    price: "$1000+",
    description:
      "A premium website package with the most refined presentation and structure.",
    features: [
      "Up to 7 pages",
      "Custom design",
      "Priority polish",
      "Contact form",
      "Basic SEO",
      "Mobile Responsive",
      "5 Revisions",
      "Optional Monthly Hosting and Maintenance",
    ],
  },
];

const projects: Project[] = [
  {
    id: 0,
    name: "Coming Soon",
    packageName: "Coming Soon",
    description: "Placeholder project ready to be replaced with your next client.",
    url: "#",
  },
  {
    id: 1,
    name: "Coming Soon",
    packageName: "Coming Soon",
    description: "Placeholder project ready to be replaced with your next client.",
    url: "#",
  },
  {
    id: 2,
    name: "Oni Aerial",
    packageName: "Custom Package",
    description:
      "A clean service-based website focused on credibility, visual polish, and getting inquiries.",
    logo: "/oniLogo.jpg",
    url: "https://oniaerial.com",
  },
  {
    id: 3,
    name: "Coming Soon",
    packageName: "Coming Soon",
    description: "Placeholder project ready to be replaced with your next client.",
    url: "#",
  },
  {
    id: 4,
    name: "Coming Soon",
    packageName: "Coming Soon",
    description: "Placeholder project ready to be replaced with your next client.",
    url: "#",
  },
  {
    id: 5,
    name: "Coming Soon",
    packageName: "Coming Soon",
    description: "Placeholder project ready to be replaced with your next client.",
    url: "#",
  },
];

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Tell me about your business",
    description:
      "Share your business, pages needed, and the style you want your website to have.",
  },
  {
    number: "02",
    title: "I design and build",
    description:
      "I create a clean, modern website based on your goals and package selection.",
  },
  {
    number: "03",
    title: "You review",
    description:
      "You send feedback and revision requests so we can refine the final result.",
  },
  {
    number: "04",
    title: "We launch",
    description:
      "Once approved, your website goes live and is ready to represent your business.",
  },
];

export default function Home() {
  const [activeProject, setActiveProject] = React.useState(2);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [pages, setPages] = React.useState(3);
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
  const onScroll = () => {
    setScrolled(window.scrollY > 24);
    setMobileMenuOpen(false);
  };

  onScroll();
  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);

  const incrementPages = () => setPages((p) => Math.min(p + 1, 10));
  const decrementPages = () => setPages((p) => Math.max(p - 1, 1));

  const rotateProject = (dir: 1 | -1) => {
    setDirection(dir);
    setActiveProject((prev) => (prev + dir + projects.length) % projects.length);
  };

  const getProjectAtOffset = (offset: number) =>
    projects[(activeProject + offset + projects.length) % projects.length];

  const visibleOffsets = [-2, -1, 0, 1, 2] as const;
  const activeProjectData = projects[activeProject];

  const handleMobileSwipeEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipe = info.offset.x;
    const velocity = info.velocity.x;

    if (swipe < -60 || velocity < -500) {
      rotateProject(1);
    } else if (swipe > 60 || velocity > 500) {
      rotateProject(-1);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-900">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-black/8 bg-white/88 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Aeri Web Design"
              width={132}
              height={36}
              className="h-8 w-auto sm:h-9"
              priority
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a
              href="#packages"
              className="font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.18)]"
              style={gradientTextStyle}
            >
              Packages
            </a>
            <a
              href="#projects"
              className="font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.18)]"
              style={gradientTextStyle}
            >
              Projects
            </a>
            <a
              href="#process"
              className="font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.18)]"
              style={gradientTextStyle}
            >
              Process
            </a>
            <a
              href="#contact"
              className="font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.18)]"
              style={gradientTextStyle}
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(76,175,237,0.22)] transition hover:opacity-95"
              style={{ backgroundImage: BRAND_GRADIENT }}
            >
              Get a Quote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-[0_12px_30px_rgba(15,23,42,0.08)] backdrop-blur md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="sr-only">Open menu</span>
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-[2px] w-5 origin-center rounded-full bg-zinc-900 transition duration-300 ${
                  mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-zinc-900 transition duration-300 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2px] w-5 origin-center rounded-full bg-zinc-900 transition duration-300 ${
                  mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-black/8 bg-white/95 px-5 py-4 backdrop-blur-xl">
            <nav className="flex flex-col gap-3">
              <a
                href="#packages"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium"
                style={gradientTextStyle}
              >
                Packages
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium"
                style={gradientTextStyle}
              >
                Projects
              </a>
              <a
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium"
                style={gradientTextStyle}
              >
                Process
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium"
                style={gradientTextStyle}
              >
                Contact
              </a>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(76,175,237,0.22)] transition hover:opacity-95"
                style={{ backgroundImage: BRAND_GRADIENT }}
              >
                Get a Quote
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative min-h-screen overflow-hidden">
          <div className="absolute inset-0 sm:hidden">
            <Image
              src="/heroMobile.jpg"
              alt="Hero mobile"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="absolute inset-0 hidden sm:block">
            <Image
              src="/hero.jpg"
              alt="Hero"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </section>

        <section
          id="packages"
          className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.28em]" style={gradientTextStyle}>
              Packages
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Simple Priced Packages
            </h2>
            <p className="mt-4 text-zinc-600">
              Clear pricing for businesses that want a modern, professional website.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            {packagePlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex h-full ${
                  plan.featured ? "lg:-translate-y-2 lg:scale-[1.03]" : ""
                }`}
              >
                {plan.featured ? (
                  <div
                    className="flex h-full w-full rounded-[30px] p-[1.5px] shadow-[0_18px_60px_rgba(76,175,237,0.18)]"
                    style={{ backgroundImage: BRAND_GRADIENT }}
                  >
                    <div className="flex h-full w-full flex-col rounded-[29px] bg-white p-8">
                      <div className="text-sm uppercase tracking-[0.24em] text-zinc-500">
                        {plan.name}
                      </div>
                      <div className="mt-4 text-4xl font-semibold">{plan.price}</div>
                      <p className="mt-4 text-sm leading-7 text-zinc-600">{plan.description}</p>

                      <div className="mt-6 flex-1 space-y-3">
                        {plan.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3 text-sm text-zinc-700">
                            <span
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold text-white"
                              style={{ backgroundImage: BRAND_GRADIENT }}
                            >
                              ✓
                            </span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                    <div className="text-sm uppercase tracking-[0.24em] text-zinc-500">
                      {plan.name}
                    </div>
                    <div className="mt-4 text-4xl font-semibold">{plan.price}</div>
                    <p className="mt-4 text-sm leading-7 text-zinc-600">{plan.description}</p>

                    <div className="mt-6 flex-1 space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-sm text-zinc-700">
                          <span
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold text-white"
                            style={{ backgroundImage: BRAND_GRADIENT }}
                          >
                            ✓
                          </span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 w-full px-0 py-16 sm:py-18 lg:py-20">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-6 lg:px-8">
            <p className="text-sm uppercase tracking-[0.28em]" style={gradientTextStyle}>
              Projects
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-zinc-600">Swipe To View</p>
          </div>

          <div className="mt-8 sm:mt-0">
            <div className="mx-auto hidden w-full max-w-[1800px] overflow-hidden px-4 sm:block sm:px-6 lg:px-8">
              <div className="relative h-[420px] lg:h-[560px]">
                <AnimatePresence initial={false} custom={direction}>
                  {visibleOffsets.map((offset) => {
                    const project = getProjectAtOffset(offset);
                    const absOffset = Math.abs(offset);
                    const isCenter = offset === 0;
                    const isNear = absOffset === 1;
                    const isFar = absOffset === 2;

                    const xMap: Record<number, number> = {
                      [-2]: -520,
                      [-1]: -250,
                      [0]: 0,
                      [1]: 250,
                      [2]: 520,
                    };

                    const yMap: Record<number, number> = {
                      [-2]: 72,
                      [-1]: 36,
                      [0]: 0,
                      [1]: 36,
                      [2]: 72,
                    };

                    const scaleMap: Record<number, number> = {
                      [-2]: 0.72,
                      [-1]: 0.86,
                      [0]: 1,
                      [1]: 0.86,
                      [2]: 0.72,
                    };

                    const opacityMap: Record<number, number> = {
                      [-2]: 0.2,
                      [-1]: 0.5,
                      [0]: 1,
                      [1]: 0.5,
                      [2]: 0.2,
                    };

                    const blurMap: Record<number, string> = {
                      [-2]: "blur(3px)",
                      [-1]: "blur(1.5px)",
                      [0]: "blur(0px)",
                      [1]: "blur(1.5px)",
                      [2]: "blur(3px)",
                    };

                    return (
                      <motion.a
                        key={`${project.id}-${offset}-${activeProject}`}
                        href={project.url}
                        target={project.url !== "#" ? "_blank" : undefined}
                        rel={project.url !== "#" ? "noopener noreferrer" : undefined}
                        className={`absolute left-1/2 top-1/2 flex aspect-[4/3] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28px] bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ${
                          isCenter ? "w-[380px] lg:w-[540px]" : ""
                        } ${isNear ? "w-[300px] lg:w-[430px]" : ""} ${
                          isFar ? "hidden lg:flex w-[320px]" : ""
                        }`}
                        custom={direction}
                        initial={{
                          x: xMap[offset] + direction * 80,
                          y: yMap[offset],
                          scale: scaleMap[offset] * 0.96,
                          opacity: 0,
                        }}
                        animate={{
                          x: xMap[offset],
                          y: yMap[offset],
                          scale: scaleMap[offset],
                          opacity: opacityMap[offset],
                          filter: blurMap[offset],
                        }}
                        exit={{
                          x: xMap[offset] - direction * 80,
                          y: yMap[offset],
                          scale: scaleMap[offset] * 0.96,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.55,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          zIndex: 20 - absOffset,
                        }}
                      >
                        <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                          {project.logo ? (
                            <Image
                              src={project.logo}
                              alt={project.name}
                              fill
                              className="object-cover"
                              sizes="(max-width: 1024px) 100vw, 500px"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-zinc-50">
                              <div className="text-base font-semibold text-zinc-900 sm:text-lg lg:text-xl">
                                {project.name}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.a>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            <div className="mx-auto block w-full max-w-md overflow-hidden px-5 sm:hidden">
              <div className="relative h-[340px]">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.a
                    key={activeProjectData.id}
                    href={activeProjectData.url}
                    target={activeProjectData.url !== "#" ? "_blank" : undefined}
                    rel={activeProjectData.url !== "#" ? "noopener noreferrer" : undefined}
                    className="absolute inset-0 rounded-[28px] bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)]"
                    custom={direction}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleMobileSwipeEnd}
                    initial={{ x: direction === 1 ? 80 : -80, opacity: 0, scale: 0.96 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ x: direction === 1 ? -80 : 80, opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                      {activeProjectData.logo ? (
                        <Image
                          src={activeProjectData.logo}
                          alt={activeProjectData.name}
                          fill
                          className="object-cover"
                          sizes="100vw"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-zinc-50">
                          <div className="text-center">
                            <div className="text-xl font-semibold text-zinc-900">
                              {activeProjectData.name}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.a>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-2 hidden items-center justify-center gap-4 px-5 sm:flex sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => rotateProject(-1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)] transition hover:scale-[1.04]"
                aria-label="Previous project"
              >
                <span style={gradientTextStyle}>←</span>
              </button>

              <button
                type="button"
                onClick={() => rotateProject(1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)] transition hover:scale-[1.04]"
                aria-label="Next project"
              >
                <span style={gradientTextStyle}>→</span>
              </button>
            </div>
          </div>
        </section>

        <section
          id="process"
          className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.28em]" style={gradientTextStyle}>
              Process
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              A simple build process
            </h2>
            <p className="mt-4 text-zinc-600">
              Everything is designed to be straightforward from start to launch.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-[28px] bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
              >
                <div
                  className="inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.22em] text-white"
                  style={{ backgroundImage: BRAND_GRADIENT }}
                >
                  {step.number}
                </div>
                <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 mx-auto max-w-5xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div
            className="rounded-[32px] bg-white p-[1.5px] shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
            style={{ backgroundImage: BRAND_GRADIENT }}
          >
            <div className="rounded-[31px] bg-white p-6 md:p-10">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm uppercase tracking-[0.28em]" style={gradientTextStyle}>
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                  Start your project
                </h2>
                <p className="mt-4 text-zinc-600">
                  Tell me about your business and what kind of website you need.
                </p>
              </div>

              <form className="mt-10 grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-zinc-600">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-black/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-600">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-black/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-600">Business Name</label>
                  <input
                    type="text"
                    placeholder="Your business name"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-black/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-600">Number of Pages</label>
                  <div className="flex items-center overflow-hidden rounded-2xl border border-black/10 bg-white">
                    <button
                      type="button"
                      onClick={decrementPages}
                      className="px-4 py-3 text-lg text-zinc-600 transition hover:bg-black/[0.03] hover:text-black"
                    >
                      −
                    </button>
                    <div className="flex-1 text-center text-zinc-900">{pages}</div>
                    <button
                      type="button"
                      onClick={incrementPages}
                      className="px-4 py-3 text-lg text-zinc-600 transition hover:bg-black/[0.03] hover:text-black"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm text-zinc-600">Services You Provide</label>
                  <textarea
                    placeholder="Tell me what your business does"
                    rows={5}
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-black/20"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(76,175,237,0.22)] transition hover:opacity-95"
                    style={{ backgroundImage: BRAND_GRADIENT }}
                  >
                    Request a Quote
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/8 px-5 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-medium uppercase tracking-[0.26em]" style={gradientTextStyle}>
              Aeri Web Design
            </div>
            <div className="mt-1">Modern websites for businesses that want to look premium.</div>
          </div>
          <div>© 2026 Aeri Web Design</div>
        </div>
      </footer>
    </div>
  );
}