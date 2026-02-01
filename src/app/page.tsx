import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-20">
        {/* Hero Section */}
        <section className="py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <div className="flex flex-col gap-4">
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Premium Metal Trading</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-[#0d141b] dark:text-white">
                  Secure Your Future with <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Real-Time</span> Trading
                </h1>
                <p className="text-lg text-[#4c739a] dark:text-slate-400 max-w-xl">
                  Experience transparent gold and silver trading with hallmarked purity, secure digital vaults, and flexible investment schemes designed for your growth.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="flex items-center justify-center rounded-xl h-14 px-8 bg-primary text-white text-base font-bold shadow-lg hover:translate-y-[-2px] transition-all">
                  View Products
                </Link>
                <Link href="/schemes" className="flex items-center justify-center rounded-xl h-14 px-8 bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white border border-[#cfdbe7] dark:border-slate-700 text-base font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                  Join a Scheme
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-slate-900 border border-[#e7edf3] dark:border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent"></div>
                <img
                  alt="Luxury gold bars stacked on a dark surface"
                  className="w-full h-[400px] object-cover opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIMVZlYDLlWhPwSz4KB4pppzOi1sLqBs90FpsyssD1MEAk7sZpfC6T-sZh0kBV2wDbJy4He_dovnePdtftfqQPcZ4C-SHBye841Ru1SgiMfxSRy7L_AUVm7cZr4OrZJXCYKUBjio9B6WtYtVl76rwZz3bPZHWRrGWBtvEniExrP9B_XZOHq4HF4VNp-ptV4H01uXQPkWMvmL0JY5zlzWJjcbwYs9O1nI-oJyfVyQLVz0AD5B_R-Eto92UvREpqjqvuH7Td5o7VNQ"
                />
                <div className="absolute bottom-6 right-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur p-4 rounded-xl shadow-xl border border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                      <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-sm">trending_up</span>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#4c739a] dark:text-slate-500">Market Status</p>
                      <p className="text-sm font-bold text-green-600 dark:text-green-400">Bullish Trend</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Market Rates Section */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between px-4 pb-8 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Live Market Rates</h2>
              <p className="text-[#4c739a] dark:text-slate-400 text-sm mt-1">Real-time global spot prices updated every minute</p>
            </div>
            <div className="flex items-center gap-2 text-[#4c739a] dark:text-slate-500 bg-white dark:bg-slate-800/50 px-4 py-2 rounded-full border border-[#cfdbe7] dark:border-slate-800">
              <span className="material-symbols-outlined text-lg">schedule</span>
              <span className="text-xs font-medium">Last updated: October 24, 2023 10:30 AM EST</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {/* Gold 24K */}
            <div className="flex flex-col gap-4 rounded-2xl p-6 bg-white dark:bg-slate-900 border border-[#cfdbe7] dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full group-hover:bg-gold/10 transition-colors"></div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-gold">Gold 24K</span>
                <span className="material-symbols-outlined text-gold">payments</span>
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight">$65.42</p>
                <p className="text-xs text-[#4c739a] dark:text-slate-500 mt-1">per gram (99.9% Purity)</p>
              </div>
              <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                <span className="material-symbols-outlined text-base">arrow_drop_up</span>
                <span>+0.45%</span>
                <span className="text-[10px] text-slate-400 font-normal ml-1">Today</span>
              </div>
            </div>
            {/* Gold 22K */}
            <div className="flex flex-col gap-4 rounded-2xl p-6 bg-white dark:bg-slate-900 border border-[#cfdbe7] dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B8860B]">Gold 22K</span>
                <span className="material-symbols-outlined text-[#B8860B]">workspace_premium</span>
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight">$59.88</p>
                <p className="text-xs text-[#4c739a] dark:text-slate-500 mt-1">per gram (Ornamental)</p>
              </div>
              <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                <span className="material-symbols-outlined text-base">arrow_drop_up</span>
                <span>+0.38%</span>
              </div>
            </div>
            {/* Silver */}
            <div className="flex flex-col gap-4 rounded-2xl p-6 bg-white dark:bg-slate-900 border border-[#cfdbe7] dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-silver/5 rounded-bl-full group-hover:bg-silver/10 transition-colors"></div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Silver 999</span>
                <span className="material-symbols-outlined text-slate-400">toll</span>
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight">$0.82</p>
                <p className="text-xs text-[#4c739a] dark:text-slate-500 mt-1">per gram (Fine Silver)</p>
              </div>
              <div className="flex items-center gap-1 text-red-500 font-bold text-sm">
                <span className="material-symbols-outlined text-base">arrow_drop_down</span>
                <span>-0.12%</span>
                <span className="text-[10px] text-slate-400 font-normal ml-1">Today</span>
              </div>
            </div>
            {/* Platinum */}
            <div className="flex flex-col gap-4 rounded-2xl p-6 bg-white dark:bg-slate-900 border border-[#cfdbe7] dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Platinum</span>
                <span className="material-symbols-outlined text-blue-400">diamond</span>
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight">$31.15</p>
                <p className="text-xs text-[#4c739a] dark:text-slate-500 mt-1">per gram (Rare Metal)</p>
              </div>
              <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                <span className="material-symbols-outlined text-base">arrow_drop_up</span>
                <span>+1.12%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Indicators Bar */}
        <section className="mt-10 border-t border-[#e7edf3] dark:border-slate-800 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">SECURE PAYMENTS</h4>
                <p className="text-xs text-[#4c739a] mt-1">PCI-DSS Compliant</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">potted_plant</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">99.9% PURITY</h4>
                <p className="text-xs text-[#4c739a] mt-1">Hallmarked Quality</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">visibility</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">TRANSPARENT PRICING</h4>
                <p className="text-xs text-[#4c739a] mt-1">Zero Hidden Costs</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">INSURED DELIVERY</h4>
                <p className="text-xs text-[#4c739a] mt-1">Doorstep Protection</p>
              </div>
            </div>
          </div>
        </section>

        {/* Promotion Section */}
        <section className="mt-20 px-4">
          <div className="rounded-3xl bg-[#0d141b] dark:bg-slate-900 p-8 md:p-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/20 blur-[100px]"></div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Start an Installment Scheme Today</h2>
              <p className="text-slate-400 mt-4 text-lg">
                Invest as little as $10 per day and grow your wealth. Lock in today&apos;s gold price and get a 5% bonus on maturity.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/schemes" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg">
                  Get Started
                </Link>
                <Link href="/about" className="bg-transparent border border-slate-700 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
