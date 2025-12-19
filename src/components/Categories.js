import React from 'react';

const categories = [
  { title: "Chronographs", id: "watches", desc: "Swiss movement.", icon: "⌚", size: "md:col-span-2" },
  { title: "Fine Jewelry", id: "jewelry", desc: "18k Gold & Silver.", icon: "💍", size: "md:col-span-1" },
  { title: "Leather Goods", id: "bags", desc: "Italian craftsmanship.", icon: "👜", size: "md:col-span-1" },
  { title: "Eyewear", id: "glasses", desc: "UV Protection.", icon: "🕶️", size: "md:col-span-2" },
];

export default function Categories() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((c, i) => (
          <div id={c.id} key={i} className={`${c.size} glass p-10 rounded-[2rem] group hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all duration-500 cursor-pointer`}>
            <div className="flex justify-between items-start mb-10">
              <span className="text-4xl group-hover:scale-110 transition-transform duration-500">{c.icon}</span>
              <span className="text-xs font-bold tracking-widest text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">EXPLORE</span>
            </div>
            <h3 className="text-2xl font-serif font-medium mb-2">{c.title}</h3>
            <p className="text-zinc-500 text-sm">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}