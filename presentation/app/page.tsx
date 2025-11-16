"use client";

import { useEffect, useState, useRef } from "react";

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = containerRef.current.scrollTop;
        const scrollHeight = containerRef.current.scrollHeight - containerRef.current.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        setScrollProgress(progress);

        // Calculate active slide based on scroll position
        const slideHeight = containerRef.current.clientHeight;
        const currentSlide = Math.round(scrollTop / slideHeight);
        setActiveSlide(currentSlide);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const scrollToSlide = (index: number) => {
    if (containerRef.current) {
      const slideHeight = containerRef.current.clientHeight;
      containerRef.current.scrollTo({
        top: slideHeight * index,
        behavior: "smooth",
      });
    }
  };

  const slides = [
    {
      id: 1,
      title: "Welcome to the Future",
      subtitle: "An Extraordinary Presentation Experience",
      gradient: "from-purple-600 via-pink-600 to-red-600",
      animation: "fade-zoom",
    },
    {
      id: 2,
      title: "Smooth Transitions",
      subtitle: "Every scroll tells a story",
      gradient: "from-blue-600 via-cyan-600 to-teal-600",
      animation: "slide-left",
    },
    {
      id: 3,
      title: "Parallax Effects",
      subtitle: "Depth and dimension in motion",
      gradient: "from-green-600 via-emerald-600 to-lime-600",
      animation: "parallax",
    },
    {
      id: 4,
      title: "Dynamic Animations",
      subtitle: "Bringing ideas to life",
      gradient: "from-orange-600 via-amber-600 to-yellow-600",
      animation: "rotate-scale",
    },
    {
      id: 5,
      title: "Interactive Design",
      subtitle: "Engage with every element",
      gradient: "from-indigo-600 via-purple-600 to-pink-600",
      animation: "slide-up",
    },
    {
      id: 6,
      title: "Thank You",
      subtitle: "Let's create something amazing together",
      gradient: "from-rose-600 via-fuchsia-600 to-violet-600",
      animation: "fade-zoom",
    },
  ];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navigation Dots */}
      <div className="fixed right-8 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-4">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => scrollToSlide(index)}
            className={`h-3 w-3 rounded-full transition-all duration-300 hover:scale-150 ${
              activeSlide === index
                ? "bg-white scale-125"
                : "bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="fixed bottom-8 left-8 z-50 text-white/60 font-mono text-sm">
        {activeSlide + 1} / {slides.length}
      </div>

      {/* Scroll Container */}
      <div
        ref={containerRef}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {slides.map((slide, index) => (
          <section
            key={slide.id}
            className="relative h-screen w-full snap-start snap-always flex items-center justify-center overflow-hidden"
          >
            {/* Animated Background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-90`}
              style={{
                transform:
                  slide.animation === "parallax"
                    ? `translateY(${(activeSlide - index) * 50}px)`
                    : "none",
                transition: "transform 0.6s ease-out",
              }}
            />

            {/* Animated Shapes */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute top-20 left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
                style={{
                  transform:
                    activeSlide === index
                      ? "translate(0, 0) scale(1)"
                      : "translate(-100px, -100px) scale(0.5)",
                  transition: "transform 1s ease-out",
                }}
              />
              <div
                className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-white/10 blur-3xl"
                style={{
                  transform:
                    activeSlide === index
                      ? "translate(0, 0) scale(1)"
                      : "translate(100px, 100px) scale(0.5)",
                  transition: "transform 1s ease-out 0.2s",
                }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl px-8 text-center">
              <div
                className={`transition-all duration-1000 ${
                  activeSlide === index
                    ? "opacity-100 translate-y-0"
                    : slide.animation === "slide-left"
                    ? "opacity-0 translate-x-20"
                    : slide.animation === "slide-up"
                    ? "opacity-0 translate-y-20"
                    : slide.animation === "rotate-scale"
                    ? "opacity-0 scale-75 rotate-12"
                    : "opacity-0 scale-90"
                }`}
              >
                <h1 className="text-7xl md:text-9xl font-bold text-white mb-8 tracking-tight">
                  {slide.title.split(" ").map((word, i) => (
                    <span
                      key={i}
                      className="inline-block"
                      style={{
                        animation:
                          activeSlide === index
                            ? `slideUp 0.8s ease-out ${i * 0.1}s both`
                            : "none",
                      }}
                    >
                      {word}{" "}
                    </span>
                  ))}
                </h1>
                <p
                  className="text-2xl md:text-4xl text-white/90 font-light"
                  style={{
                    animation:
                      activeSlide === index
                        ? "fadeIn 1s ease-out 0.5s both"
                        : "none",
                  }}
                >
                  {slide.subtitle}
                </p>

                {/* Decorative Elements */}
                <div className="mt-16 flex justify-center gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-2 w-16 bg-white/40 rounded-full"
                      style={{
                        animation:
                          activeSlide === index
                            ? `expandWidth 0.6s ease-out ${0.8 + i * 0.1}s both`
                            : "none",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Scroll Indicator (only on first slide) */}
            {index === 0 && activeSlide === 0 && (
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                <span className="text-white/60 text-sm font-light">Scroll to explore</span>
                <svg
                  className="w-6 h-6 text-white/60"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Global Animations */}
      <style jsx global>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes expandWidth {
          from {
            width: 0;
          }
          to {
            width: 4rem;
          }
        }
      `}</style>
    </div>
  );
}
