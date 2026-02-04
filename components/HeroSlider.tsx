"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const slides = [
  {
    title: "Transform Your Digital Presence",
    subtitle: "Build powerful web applications that drive growth and engagement",
    gradient: "from-[#667eea] via-[#764ba2] to-[#f093fb]",
  },
  {
    title: "Innovation Meets Excellence",
    subtitle: "Cutting-edge solutions tailored to your business needs",
    gradient: "from-[#4facfe] via-[#00f2fe] to-[#43e97b]",
  },
  {
    title: "Scale Your Business",
    subtitle: "Enterprise-grade technology that grows with you",
    gradient: "from-[#fa709a] via-[#fee140] to-[#30cfd0]",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-screen overflow-hidden bg-black -mt-[72px] pt-[72px]">
      <div className="absolute inset-0 grid-bg opacity-30"></div>
      
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="absolute inset-0"
        >
          <div className={`absolute inset-0 bg-linear-to-br ${slides[current].gradient} opacity-20`}></div>
          
          <div className="flex items-center justify-center h-full relative z-10">
            <div className="text-center text-white px-4 max-w-5xl">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
              >
                <Sparkles size={16} className="text-purple-400" />
                <span className="text-sm">Trusted by 500+ companies  worldwide</span>
              </motion.div>

              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
              >
                <span className={`bg-linear-to-r ${slides[current].gradient} bg-clip-text text-transparent`}>
                  {slides[current].title}
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl mb-10 text-gray-300 max-w-3xl mx-auto"
              >
                {slides[current].subtitle}
              </motion.p>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 justify-center flex-wrap"
              >
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:cursor-pointer hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105">
                  Start Free Trial
                </button>
                <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:cursor-pointer   hover:bg-white/20
                 transition-all">
                  Watch Demo
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

    
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 transition-all z-10  hover:cursor-pointer  hover:scale-110"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 transition-all z-10 hover:cursor-pointer hover:scale-110"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            className={`h-2 rounded-full transition-all ${
              index === current 
                ? "bg-white w-8" 
                : "bg-white/30 w-2 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
