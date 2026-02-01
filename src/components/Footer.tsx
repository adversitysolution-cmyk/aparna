import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 py-12 border-t border-[#e7edf3] dark:border-slate-800 mt-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="size-6 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.578 8.578C5.528 11.628 3.451 15.514 2.609 19.745C1.768 23.976 2.2 28.361 3.851 32.346C5.501 36.331 8.297 39.738 11.883 42.134C15.47 44.53 19.687 45.81 24 45.81C28.314 45.81 32.53 44.53 36.117 42.134C39.703 39.738 42.499 36.331 44.149 32.346C45.8 28.361 46.232 23.976 45.39 19.745C44.549 15.514 42.472 11.628 39.422 8.578L24 24L8.578 8.578Z" fill="currentColor"></path>
            </svg>
          </div>
          <h2 className="text-lg font-bold">PRECIOUS<span className="text-primary">CORE</span></h2>
        </div>
        <p className="text-[#4c739a] dark:text-slate-500 text-sm">© 2023 MetalCommerce Inc. All rates are subject to market volatility.</p>
        <div className="flex gap-6">
          <Link href="#" className="text-[#4c739a] hover:text-primary transition-colors"><span className="material-symbols-outlined">public</span></Link>
          <Link href="#" className="text-[#4c739a] hover:text-primary transition-colors"><span className="material-symbols-outlined">help</span></Link>
          <Link href="#" className="text-[#4c739a] hover:text-primary transition-colors"><span className="material-symbols-outlined">security</span></Link>
        </div>
      </div>
    </footer>
  );
}
