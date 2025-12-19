import React from 'react';

const facilityData = [
  { title: "Iron Sanctuary", tag: "GYM", desc: "Biometric machines & 50+ lifting racks.", icon: "🏋️", size: "md:col-span-2" },
  { title: "Azure Laps", tag: "POOL", desc: "25m heated Olympic pool.", icon: "🏊", size: "md:col-span-1" },
  { title: "Zen Retreat", tag: "SPA", desc: "Cryotherapy & salt saunas.", icon: "🧖", size: "md:col-span-1" },
  { title: "Aero Studio", tag: "CLASSES", desc: "HIIT, Yoga, and Reformer Pilates.", icon: "🧘", size: "md:col-span-2" },
];

export default function Facilities() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {facilityData.map((f, i) => (
          <div key={i} className={`${f.size} glass p-8 rounded-[2.5rem] group hover:bg-purple-600 transition-all duration-500 cursor-pointer`}>
            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{f.icon}</div>
            <span className="text-purple-600 group-hover:text-white font-bold text-xs tracking-widest">{f.tag}</span>
            <h3 className="text-3xl font-bold mt-2 group-hover:text-white dark:text-white">{f.title}</h3>
            <p className="text-slate-500 group-hover:text-purple-100 mt-4">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}