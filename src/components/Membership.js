import React, { useState } from 'react';

export default function Memberships({ addToCart }) {
  const [annual, setAnnual] = useState(false);

  const tiers = [
    { id: 1, name: "Core", price: annual ? 49 : 65, features: ["Gym Access", "Locker Room"] },
    { id: 2, name: "Platinum", price: annual ? 89 : 110, features: ["Gym & Pool", "All Classes", "Spa Access"], popular: true },
    { id: 3, name: "Founder", price: annual ? 199 : 250, features: ["All Access", "Personal Trainer", "Massage Credits"] },
  ];

  return (
    <section id="memberships" className="py-20 bg-slate-900 text-white rounded-[3rem] mx-4 mb-10 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-8">Simple Memberships.</h2>
        
        <div className="flex justify-center items-center gap-4 mb-12">
          <span>Monthly</span>
          <button onClick={() => setAnnual(!annual)} className="w-14 h-8 bg-slate-700 rounded-full p-1 transition-all">
            <div className={`w-6 h-6 bg-purple-500 rounded-full transition-all ${annual ? 'translate-x-6' : ''}`} />
          </button>
          <span>Annual <span className="text-purple-400 text-sm">(-20%)</span></span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div key={i} className={`p-10 rounded-[2rem] border transition-all ${tier.popular ? 'bg-white text-slate-900 border-white scale-105' : 'bg-slate-800 border-slate-700'}`}>
              <h4 className="font-bold text-xl mb-4">{tier.name}</h4>
              <div className="text-5xl font-black mb-6">${tier.price}<span className="text-sm font-normal">/mo</span></div>
              <ul className="text-left space-y-4 mb-10 opacity-80">
                {tier.features.map((f, idx) => <li key={idx}>• {f}</li>)}
              </ul>
              <button 
                onClick={() => addToCart({ ...tier, price: tier.price })}
                className={`w-full py-4 rounded-2xl font-bold transition-transform active:scale-95 ${tier.popular ? 'btn-gradient' : 'bg-slate-700 hover:bg-slate-600'}`}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}