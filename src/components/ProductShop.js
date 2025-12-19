import React from 'react';

export default function ProductShop({ addToCart }) {
  const products = [
    { id: 1, name: "The Minimalist Watch", price: 199, category: "Watch", image: "⌚" },
    { id: 2, name: "Gold Chain Necklace", price: 85, category: "Jewelry", image: "📿" },
    { id: 3, name: "Leather Tote Bag", price: 250, category: "Bags", image: "👜" },
    { id: 4, name: "Aviator Sunglasses", price: 120, category: "Eyewear", image: "🕶️" },
  ];

  return (
    <section className="py-20 bg-white dark:bg-zinc-900 rounded-[3rem] mx-4 mb-10 shadow-xl">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-medium mb-4">Trending Essentials</h2>
          <p className="text-zinc-500">Hand-picked items for this season.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Product Image Placeholder */}
              <div className="bg-zinc-100 dark:bg-zinc-800 rounded-[2rem] h-64 flex items-center justify-center text-6xl mb-6 transition-transform group-hover:scale-[1.02]">
                {product.image}
              </div>
              
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-bold text-lg">{product.name}</h4>
                  <p className="text-sm text-zinc-500">{product.category}</p>
                </div>
                <span className="font-serif text-lg">${product.price}</span>
              </div>
              
              <button 
                onClick={() => addToCart(product)}
                className="w-full mt-6 py-3 border border-black dark:border-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                Add to Bag
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}