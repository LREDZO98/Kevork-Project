import React, { useState } from 'react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex justify-center items-center relative">
       {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-200/50 dark:bg-zinc-800/20 rounded-full blur-[120px] -z-10"></div>

      <div className="glass w-full max-w-md p-12 rounded-[2rem] relative">
        <h2 className="text-3xl font-serif mb-2 text-center">{isLogin ? 'Sign In' : 'Register'}</h2>
        <p className="text-center text-zinc-500 mb-10 text-sm">Access your order history and wishlist.</p>

        <form className="space-y-4">
          {!isLogin && (
            <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 p-3 outline-none focus:border-black dark:focus:border-white transition-colors" />
          )}
          <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 p-3 outline-none focus:border-black dark:focus:border-white transition-colors" />
          <input type="password" placeholder="Password" className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 p-3 outline-none focus:border-black dark:focus:border-white transition-colors" />
          
          <button className="btn-primary w-full py-4 rounded-full font-bold text-xs uppercase tracking-widest mt-8">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button onClick={() => setIsLogin(!isLogin)} className="text-xs font-bold text-zinc-500 hover:text-black dark:hover:text-white transition">
            {isLogin ? "Create an account" : "Back to Login"}
          </button>
        </div>
      </div>
    </div>
  );
}