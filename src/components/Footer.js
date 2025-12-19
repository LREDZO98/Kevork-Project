import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif mb-6">AURA.</h2>
          <p className="text-zinc-500 max-w-sm font-serif">We craft objects that inspire. Quality materials, sustainable practices, and timeless design.</p>
        </div>
        
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Customer Care</h4>
          <ul className="space-y-3 text-zinc-400 text-sm">
            <li className="hover:text-white cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-white cursor-pointer">Size Guide</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Follow Us</h4>
          <ul className="space-y-3 text-zinc-400 text-sm">
            <li className="hover:text-white cursor-pointer">Instagram</li>
            <li className="hover:text-white cursor-pointer">Pinterest</li>
            <li className="hover:text-white cursor-pointer">TikTok</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}