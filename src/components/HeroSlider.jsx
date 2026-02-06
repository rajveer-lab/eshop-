import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HeroSlider({ slides = [], interval = 4500 }) {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    start();
    return () => stop();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function start() {
    stop();
    timer.current = setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
  }

  function stop() {
    if (timer.current) clearTimeout(timer.current);
  }

  const prev = () => {
    stop();
    setIndex(i => (i - 1 + slides.length) % slides.length);
  };

  const next = () => {
    stop();
    setIndex(i => (i + 1) % slides.length);
  };

  if (!slides || slides.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden rounded-b-3xl">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div key={i} className="min-w-full h-[520px] md:h-[680px] relative flex items-center justify-center">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${s.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent" />
            <div className="relative z-10 text-center px-6 md:px-12">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-lg">{s.title}</h2>
              <p className="text-lg md:text-xl text-white/90 mb-6 max-w-2xl mx-auto">{s.subtitle}</p>
              {s.ctaText && (
                <Link to={s.ctaLink || '/shop'} className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-transform">
                  {s.ctaText}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button onClick={prev} aria-label="Previous" className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full shadow hover:scale-105 transition">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next} aria-label="Next" className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full shadow hover:scale-105 transition">
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
