import React from 'react';
import { Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="pt-40 pb-20 px-6 min-h-screen max-w-4xl mx-auto">
      <h1 className="text-4xl font-serif font-medium mb-12 text-center">Shopping Bag</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-20 glass rounded-[2rem]">
          <p className="text-zinc-500 mb-8 font-serif">Your bag is empty.</p>
          <Link to="/" className="btn-primary px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest">Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid gap-12">
          <div className="space-y-6">
            {cart.map((item, index) => (
              <div key={index} className="flex gap-6 items-center py-6 border-b border-zinc-200 dark:border-zinc-800">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-3xl">
                  {item.image}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-zinc-500">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-xl mb-2">${item.price}</p>
                  <button onClick={() => removeFromCart(index)} className="text-xs text-red-500 underline">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="glass p-10 rounded-[2rem] space-y-4">
            <div className="flex justify-between text-zinc-500">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-2xl font-serif border-t border-zinc-200 dark:border-zinc-700 pt-4 mt-4">
              <span>Total</span>
              <span>${total}</span>
            </div>
            
            <button className="btn-primary w-full py-5 rounded-xl font-bold uppercase tracking-widest mt-6 flex justify-between px-8 items-center">
              <span>Checkout</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}