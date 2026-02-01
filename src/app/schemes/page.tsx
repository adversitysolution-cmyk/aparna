import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function SchemesPage() {
  return (
    <>
      <Header />
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <main className="flex flex-1 flex-col items-center py-10 px-4 md:px-10 lg:px-40">
          <div className="layout-content-container flex flex-col max-w-[1200px] w-full">
            {/* Page Heading */}
            <div className="flex flex-wrap justify-between items-end gap-6 p-4 mb-6">
              <div className="flex min-w-72 flex-col gap-3">
                <h1 className="text-[#0d141b] dark:text-slate-50 text-4xl font-black leading-tight tracking-[-0.033em]">Investment Schemes & Chit Plans</h1>
                <p className="text-[#4c739a] dark:text-slate-400 text-lg font-normal max-w-2xl">
                  Secure your future with flexible, transparent metal trading installments. Start small, grow your wealth in 24K Gold and 999 Fine Silver.
                </p>
              </div>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-[#e7edf3] dark:bg-slate-800 text-[#0d141b] dark:text-slate-50 text-sm font-bold hover:bg-[#d0dbe7] dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined mr-2">history</span>
                <span>My Enrolled Schemes</span>
              </button>
            </div>
            {/* Category Tabs */}
            <div className="px-4 mb-8">
              <div className="flex border-b border-[#cfdbe7] dark:border-slate-800 gap-8">
                <a className="flex items-center justify-center border-b-[3px] border-primary text-[#0d141b] dark:text-slate-50 pb-4 pt-2 transition-all" href="#">
                  <span className="text-sm font-bold tracking-wide">All Schemes</span>
                </a>
                <a className="flex items-center justify-center border-b-[3px] border-transparent text-[#4c739a] dark:text-slate-400 pb-4 pt-2 hover:text-primary transition-all" href="#">
                  <span className="text-sm font-bold tracking-wide">Gold Schemes</span>
                </a>
                <a className="flex items-center justify-center border-b-[3px] border-transparent text-[#4c739a] dark:text-slate-400 pb-4 pt-2 hover:text-primary transition-all" href="#">
                  <span className="text-sm font-bold tracking-wide">Silver Schemes</span>
                </a>
              </div>
            </div>
            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 py-3">
              {/* Card 1 */}
              <div className="flex flex-col gap-6 rounded-xl border border-solid border-[#cfdbe7] dark:border-slate-800 bg-white dark:bg-slate-900/50 p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[#0d141b] dark:text-slate-50 text-xl font-bold">Swarna Shakti</h3>
                    <span className="text-white text-[10px] uppercase font-bold tracking-widest rounded-full bg-primary px-3 py-1">Best Seller</span>
                  </div>
                  <div className="flex items-baseline gap-1 text-[#0d141b] dark:text-slate-50 mt-4">
                    <span className="text-4xl font-black tracking-tighter">₹2,000</span>
                    <span className="text-base font-medium opacity-70">/ month</span>
                  </div>
                  <p className="text-sm text-[#4c739a] font-medium">11 Months Installment Plan</p>
                </div>
                <div className="h-px bg-[#cfdbe7] dark:bg-slate-800"></div>
                <div className="flex flex-col gap-4">
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Zero Making Charges
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    1 Month Installment Bonus
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    GST Benefits on Redemption
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    BIS Hallmarked 24K Gold
                  </div>
                </div>
                <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                  <span>Enroll Now</span>
                </button>
              </div>
              {/* Card 2 */}
              <div className="flex flex-col gap-6 rounded-xl border border-solid border-[#cfdbe7] dark:border-slate-800 bg-white dark:bg-slate-900/50 p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[#0d141b] dark:text-slate-50 text-xl font-bold">Silver Saver</h3>
                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest rounded-full border border-slate-300 dark:border-slate-700 px-3 py-1">Monthly</span>
                  </div>
                  <div className="flex items-baseline gap-1 text-[#0d141b] dark:text-slate-50 mt-4">
                    <span className="text-4xl font-black tracking-tighter">₹1,000</span>
                    <span className="text-base font-medium opacity-70">/ month</span>
                  </div>
                  <p className="text-sm text-[#4c739a] font-medium">12 Months Accumulation Plan</p>
                </div>
                <div className="h-px bg-[#cfdbe7] dark:bg-slate-800"></div>
                <div className="flex flex-col gap-4">
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Fixed Weight Guarantee
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Insurance Covered Storage
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Doorstep Physical Delivery
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    999 Fine Silver Guarantee
                  </div>
                </div>
                <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-[#e7edf3] dark:bg-slate-800 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-all">
                  <span>Enroll Now</span>
                </button>
              </div>
              {/* Card 3 */}
              <div className="flex flex-col gap-6 rounded-xl border border-solid border-[#cfdbe7] dark:border-slate-800 bg-white dark:bg-slate-900/50 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                {/* Background Pattern Mockup */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12"></div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[#0d141b] dark:text-slate-50 text-xl font-bold">Premium Bullion</h3>
                    <span className="text-primary text-[10px] uppercase font-bold tracking-widest rounded-full bg-primary/10 px-3 py-1">High Yield</span>
                  </div>
                  <div className="flex items-baseline gap-1 text-[#0d141b] dark:text-slate-50 mt-4">
                    <span className="text-4xl font-black tracking-tighter">₹10,000</span>
                    <span className="text-base font-medium opacity-70">/ month</span>
                  </div>
                  <p className="text-sm text-[#4c739a] font-medium">24 Months Wealth Management</p>
                </div>
                <div className="h-px bg-[#cfdbe7] dark:bg-slate-800"></div>
                <div className="flex flex-col gap-4">
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Wholesale Institutional Rates
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Dedicated Portfolio Manager
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Quarterly Physical Audit
                  </div>
                  <div className="text-[14px] font-medium flex gap-3 text-[#0d141b] dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                    Priority Buy-back Options
                  </div>
                </div>
                <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-[#e7edf3] dark:bg-slate-800 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-all">
                  <span>Enroll Now</span>
                </button>
              </div>
            </div>
            {/* Action Panel / Payment Info */}
            <div className="p-4 mt-8">
              <div className="flex flex-1 flex-col items-start justify-between gap-6 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-8 md:flex-row md:items-center">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">account_balance_wallet</span>
                    <p className="text-[#0d141b] dark:text-slate-50 text-lg font-bold leading-tight">Secure Payment Flexibility</p>
                  </div>
                  <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal max-w-xl">
                    We support seamless digital transactions including UPI, NetBanking, and Cards. Prefer a personal touch? You can also visit our branches for offline payments and scheme enrollment.
                  </p>
                </div>
                <div className="flex gap-4">
                  <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold hover:shadow-lg transition-all">
                    <span>Find a Branch</span>
                  </button>
                  <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-11 px-6 border border-primary text-primary text-sm font-bold hover:bg-primary/5 transition-all">
                    <span>Payment FAQ</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Trust Badges Section */}
            <div className="flex flex-wrap items-center justify-center gap-12 py-10 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">BIS Hallmarked</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">security</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Secure Storage</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">swap_horiz</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Easy Exchange</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">workspace_premium</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">999 Fine Silver</span>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
