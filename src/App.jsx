import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const timeline = [
  {
    title: "Registration and Idea Submission Open",
    date: "Thu, Jul 04, 2025",
  },
  {
    title: "Introductory and Problem Statement Explainer Session",
    date: "Thu, Jul 08, 2025",
  },
  {
    title: "Mentor–Mentee Connects Begins",
    date: "Thu, Jul 08, 2025",
  },
  {
    title: "Mentor–Mentee Connects Ends",
    date: "Tue, Jul 16, 2025",
  },
];

const imageCards = [
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80",
];

export default function HackathonLandingPage() {
  const [activeStep, setActiveStep] = useState(0);

  const active = useMemo(() => timeline[activeStep], [activeStep]);

  const nextStep = () => setActiveStep((prev) => (prev + 1) % timeline.length);
  const prevStep = () => setActiveStep((prev) => (prev - 1 + timeline.length) % timeline.length);

  return (
    <main className="min-h-screen overflow-hidden bg-[#08070d] text-white">
      <section className="relative flex min-h-screen items-center justify-center px-4 py-16 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(130,60,255,0.35),transparent_35%),radial-gradient(circle_at_50%_30%,rgba(89,45,255,0.15),transparent_28%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:60px_60px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr_1fr]">
          <InfoCard
            align="left"
            title1="Mentorship from Experts"
            text1="Gain invaluable insights and guidance from experienced technologists and domain experts."
            title2="Networking"
            text2="Connect with peers, professionals, and innovation leaders from across the nation."
          />

          <section aria-labelledby="participate-heading" className="relative flex flex-col items-center">
            <p id="participate-heading" className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Why Participate?
            </p>

            <div className="absolute top-16 h-96 w-96 max-w-[85vw] rounded-full border border-violet-500/20" />
            <motion.div
              className="absolute top-20 h-80 w-80 max-w-[78vw] rounded-full border border-violet-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute top-28 h-64 w-64 max-w-[70vw] rounded-full border border-violet-500/40"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute top-36 h-48 w-48 rounded-full bg-violet-600/10 blur-2xl"
              animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <motion.img
              src="https://pngimg.com/uploads/astronaut/astronaut_PNG33.png"
              alt="Floating astronaut"
              className="relative z-10 h-[340px] w-auto object-contain drop-shadow-[0_30px_50px_rgba(139,92,246,0.45)] sm:h-[430px]"
              animate={{ y: [0, -18, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              loading="lazy"
            />
          </section>

          <InfoCard
            align="right"
            title1="Internship Opportunities"
            text1="Stand a chance to secure internships at top institutions and innovation labs."
            title2="Real-World Impact"
            text2="Contribute to meaningful challenges that aim to improve lives and systems at scale."
          />
        </div>
      </section>

      <section className="relative px-4 py-20 sm:px-8" aria-labelledby="schedule-heading">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur md:p-10">
          <h2 id="schedule-heading" className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
            Hackathon Schedule
          </h2>

          <div className="mt-12">
            <div className="relative h-2 rounded-full bg-violet-950">
              <motion.div
                className="absolute left-0 top-0 h-full rounded-full bg-violet-500"
                animate={{ width: `${((activeStep + 1) / timeline.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 90, damping: 18 }}
              />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {timeline.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`rounded-2xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-violet-400 ${
                    activeStep === index
                      ? "border-violet-400 bg-violet-500/20 shadow-lg shadow-violet-900/40"
                      : "border-white/10 bg-white/[0.03] hover:border-violet-400/60 hover:bg-white/[0.06]"
                  }`}
                  aria-current={activeStep === index ? "step" : undefined}
                >
                  <h3 className="text-sm font-semibold text-violet-300">{item.title}</h3>
                  <p className="mt-3 text-xs text-white/70">{item.date}</p>
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-10 rounded-3xl border border-violet-500/30 bg-violet-500/10 p-6 text-center"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-violet-300">Selected Timeline Point</p>
            <h3 className="mt-3 text-xl font-bold">{active.title}</h3>
            <p className="mt-2 text-white/70">{active.date}</p>
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button onClick={prevStep} className="rounded-full border border-white/10 p-3 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-violet-400" aria-label="Previous timeline item">
              <ChevronLeft size={20} />
            </button>
            <input
              aria-label="Timeline slider"
              type="range"
              min="0"
              max={timeline.length - 1}
              value={activeStep}
              onChange={(e) => setActiveStep(Number(e.target.value))}
              className="w-56 accent-violet-500"
            />
            <button onClick={nextStep} className="rounded-full border border-white/10 p-3 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-violet-400" aria-label="Next timeline item">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="relative px-4 py-20 sm:px-8" aria-labelledby="gallery-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">Rewards and Benefits</p>
            <h2 id="gallery-heading" className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Explore immersive innovation experiences
            </h2>
            <p className="mt-5 max-w-xl text-white/65">
              Hover or tap the image cards to see smooth cursor interaction effects. The layout remains responsive across desktop, tablet, and mobile screens.
            </p>
          </div>

          <div className="relative min-h-[560px] rounded-[2rem] bg-white/[0.03] p-6">
            {imageCards.map((src, index) => (
              <motion.img
                key={src}
                src={src}
                alt={`Innovation event visual ${index + 1}`}
                loading="lazy"
                whileHover={{ scale: 1.08, rotate: index % 2 === 0 ? -3 : 3, zIndex: 20 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className={`absolute rounded-sm object-cover shadow-2xl ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-violet-400 ${
                  index === 0
                    ? "left-10 top-12 h-48 w-32"
                    : index === 1
                    ? "right-16 top-6 h-64 w-56"
                    : index === 2
                    ? "left-0 top-48 h-44 w-72"
                    : "bottom-12 right-10 h-40 w-64"
                }`}
                tabIndex={0}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({ align, title1, text1, title2, text2 }) {
  const isRight = align === "right";

  return (
    <motion.article
      initial={{ opacity: 0, x: isRight ? 80 : -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className={`relative rounded-none bg-violet-600 p-8 shadow-2xl shadow-violet-900/30 ${isRight ? "lg:text-left" : "lg:text-right"}`}
    >
      <div className={`absolute top-1/2 hidden h-16 w-24 -translate-y-1/2 bg-violet-600 lg:block ${isRight ? "-left-24" : "-right-24"}`} />
      <div className={`absolute top-1/2 hidden h-16 w-6 -translate-y-1/2 bg-white lg:block ${isRight ? "-left-6" : "-right-6"}`} />
      <h3 className="text-lg font-bold">{title1}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/80">{text1}</p>
      <h3 className="mt-8 text-lg font-bold">{title2}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/80">{text2}</p>
    </motion.article>
  );
}
