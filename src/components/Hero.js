import React from 'react';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 px-6 overflow-hidden min-h-[80vh] flex items-center justify-center">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/50 dark:bg-amber-900/10 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose-100/50 dark:bg-rose-900/10 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-4xl mx-auto text-center z-10">
        <span className="text-amber-600 dark:text-amber-400 tracking-[0.3em] text-xs font-bold uppercase mb-6 block">
          Fall / Winter Collection 2025
        </span>
        <h1 className="text-6xl md:text-8xl font-serif font-medium leading-tight mb-8">
          Refine Your <br />
          <span className="italic text-zinc-500">Aesthetic.</span>
        </h1>
        <p className="text-lg text-zinc-500 max-w-lg mx-auto mb-12 font-light">
          Curated accessories for the modern minimalist. Timeless watches, artisan jewelry, and Italian leather.
        </p>
        <div className="flex justify-center gap-4">
          <button className="btn-primary px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase">
            Shop Collection
          </button>
          <button className="px-10 py-4 rounded-full border border-zinc-300 dark:border-zinc-700 text-sm font-bold tracking-widest uppercase hover:bg-zinc-50 dark:hover:bg-zinc-900 transition">
            View Lookbook
          </button>
        </div>
      </div>
    </section>
  );
}