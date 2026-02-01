import Link from 'next/link';
import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-solid border-[#e7edf3] dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-4 flex items-center justify-between whitespace-nowrap">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="size-8 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.578 8.578C5.528 11.628 3.451 15.514 2.609 19.745C1.768 23.976 2.2 28.361 3.851 32.346C5.501 36.331 8.297 39.738 11.883 42.134C15.47 44.53 19.687 45.81 24 45.81C28.314 45.81 32.53 44.53 36.117 42.134C39.703 39.738 42.499 36.331 44.149 32.346C45.8 28.361 46.232 23.976 45.39 19.745C44.549 15.514 42.472 11.628 39.422 8.578L24 24L8.578 8.578Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">PRECIOUS<span className="text-primary">CORE</span></h2>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold hover:text-primary transition-colors">Live Rates</Link>
            <Link href="/shop" className="text-sm font-semibold hover:text-primary transition-colors">Gold Products</Link>
            <Link href="/shop" className="text-sm font-semibold hover:text-primary transition-colors">Silver Products</Link>
            <Link href="/schemes" className="text-sm font-semibold hover:text-primary transition-colors">Schemes</Link>
            <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors">About Us</Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center bg-[#e7edf3] dark:bg-slate-800 rounded-lg px-3 py-1.5 border border-transparent focus-within:border-primary">
            <span className="material-symbols-outlined text-[#4c739a] text-xl">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-[#4c739a] outline-none ml-2" placeholder="Search products..." />
          </div>
          <Link href="/dashboard" className="flex items-center justify-center rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold tracking-wide hover:bg-primary/90 transition-all shadow-md">
            Login / Register
          </Link>
        </div>
      </div>
    </header>
  );
}
