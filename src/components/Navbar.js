import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, User, Search } from 'lucide-react';

export default function Navbar({ cartCount }) {
  return (
    <nav className="fixed top-0 w-full z-50 glass px-8 py-5 flex justify-between items-center transition-all">
      {/* Logo */}
      <Link to="/" className="text-3xl font-serif font-black tracking-widest text-zinc-900 dark:text-white uppercase">
        Aura.
      </Link>
      
      {/* Center Links */}
      <div className="hidden md:flex space-x-10 text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400 uppercase">
        <Link to="/" className="hover:text-black dark:hover:text-white transition">New Arrivals</Link>
        <a href="/#watches" className="hover:text-black dark:hover:text-white transition">Watches</a>
        <a href="/#jewelry" className="hover:text-black dark:hover:text-white transition">Jewelry</a>
        <a href="/#bags" className="hover:text-black dark:hover:text-white transition">Handbags</a>
      </div>

      {/* Icons */}
      <div className="flex items-center gap-6">
        <Search size={20} className="cursor-pointer hover:text-zinc-500" />
        <Link to="/login" className="hover:text-zinc-500 transition">
          <User size={20} />
        </Link>
        
        <Link to="/cart" className="relative">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}