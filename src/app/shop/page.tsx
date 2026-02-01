import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto px-6 lg:px-20 py-8">
        {/* Breadcrumbs & Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Link href="/" className="text-[#4c739a] text-sm font-medium hover:text-primary">Home</Link>
            <span className="material-symbols-outlined text-sm text-[#4c739a]">chevron_right</span>
            <span className="text-[#0d141b] dark:text-slate-300 text-sm font-medium">Shop Assets</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-4xl font-black tracking-tight">Premium Metal Bullion</h1>
              <p className="text-[#4c739a] text-base">Real-time pricing based on LBMA live market spot rates.</p>
            </div>
            <div className="flex items-center gap-4 bg-white dark:bg-[#1a2632] p-4 rounded-xl border border-[#e7edf3] dark:border-slate-800 shadow-sm">
              <div className="flex flex-col border-r border-[#e7edf3] dark:border-slate-800 pr-6">
                <span className="text-[10px] font-bold text-[#4c739a] uppercase">Gold Spot</span>
                <span className="text-lg font-bold text-[#0d141b] dark:text-white">$2,042.40</span>
              </div>
              <div className="flex flex-col pl-2">
                <span className="text-[10px] font-bold text-[#4c739a] uppercase">Silver Spot</span>
                <span className="text-lg font-bold text-[#0d141b] dark:text-white">$23.15</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-28 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold">Filters</h3>
                <p className="text-[#4c739a] text-sm">Refine your search</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white shadow-md shadow-primary/20">
                  <span className="material-symbols-outlined text-xl">grid_view</span>
                  <p className="text-sm font-bold leading-normal">All Categories</p>
                </div>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                  <span className="material-symbols-outlined text-xl text-[#4c739a] group-hover:text-primary">grid_goldenratio</span>
                  <p className="text-sm font-medium text-[#0d141b] dark:text-slate-300">Gold Bars</p>
                </div>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                  <span className="material-symbols-outlined text-xl text-[#4c739a] group-hover:text-primary">monetization_on</span>
                  <p className="text-sm font-medium text-[#0d141b] dark:text-slate-300">Silver Coins</p>
                </div>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                  <span className="material-symbols-outlined text-xl text-[#4c739a] group-hover:text-primary">diamond</span>
                  <p className="text-sm font-medium text-[#0d141b] dark:text-slate-300">Ornamental</p>
                </div>
              </div>
              <div className="h-px bg-[#e7edf3] dark:border-slate-800"></div>
              <div className="flex flex-col gap-4">
                <details className="flex flex-col border-b border-[#e7edf3] dark:border-slate-800 pb-4 group" open>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#4c739a]">Weight Range</p>
                    <span className="material-symbols-outlined text-[#4c739a] group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="mt-3 flex flex-col gap-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">1g - 10g</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input defaultChecked className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">10g - 50g</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">50g - 500g</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">1kg+</span>
                    </label>
                  </div>
                </details>
                <details className="flex flex-col border-b border-[#e7edf3] dark:border-slate-800 pb-4 group" open>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#4c739a]">Purity</p>
                    <span className="material-symbols-outlined text-[#4c739a] group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="mt-3 flex flex-col gap-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input defaultChecked className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">24K (999.9)</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">22K (916)</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm">Silver (999)</span>
                    </label>
                  </div>
                </details>
                <details className="flex flex-col pb-4 group" open>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#4c739a]">Installment Plan</p>
                    <span className="material-symbols-outlined text-[#4c739a] group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="mt-3 flex flex-col gap-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="text-primary focus:ring-primary" name="plan" type="radio" />
                      <span className="text-sm">Available for E-EMI</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input className="text-primary focus:ring-primary" name="plan" type="radio" />
                      <span className="text-sm">Full Payment Only</span>
                    </label>
                  </div>
                </details>
              </div>
              <div className="bg-primary/5 dark:bg-primary/10 p-5 rounded-xl border border-primary/20">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <span className="material-symbols-outlined">verified_user</span>
                  <span className="text-xs font-extrabold uppercase tracking-tight">Guaranteed Purity</span>
                </div>
                <p className="text-[11px] text-[#4c739a] leading-relaxed">All our bullion is Hallmark certified and insured during transit.</p>
              </div>
            </div>
          </aside>

          {/* Product Grid Content */}
          <div className="flex-1">
            {/* Sort & Controls */}
            <div className="flex items-center justify-between mb-6 bg-white dark:bg-[#1a2632] p-4 rounded-xl border border-[#e7edf3] dark:border-slate-800 shadow-sm">
              <p className="text-sm font-medium text-[#4c739a]">Showing <span className="text-[#0d141b] dark:text-white font-bold">128</span> results</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#4c739a] uppercase">Sort by:</span>
                  <select className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer text-primary">
                    <option>Live Price: High to Low</option>
                    <option>Live Price: Low to High</option>
                    <option>Weight: High to Low</option>
                    <option>Newest Arrival</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {/* Card 1 */}
              <Link href="/shop/1" className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#e7edf3] dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all group block">
                <div className="relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-900">
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-yellow-500 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">Premium Gold</span>
                  </div>
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Investment grade 100g 24k gold bar"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUSkeU7H632OuealYVHbostnwS2bRKPukBkYaJ6BtbvO5OXoK-jfwzW_Tt27N4shbin1x1hORil8nOpA6xW1ek7VZn4ys0VTZRki71UnRpsy1USbwtcY_HWfTZM8SG7ZkCCXNI9u4VWfrDBiRU_1Y_RGSS3eQ8oADq2R-ZIXwhd0_Yw7sB_YZm1KSOS-BJBEOeF_gjq28aeE7KKa-AiRVxW6AntNFb47BRxYh4_uxR6037Zx4HPpL3_TIqdRkBcZR7qda3apfueQ"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-bold text-[#0d141b] dark:text-white truncate">PAMP Suisse 100g Gold Bar</h3>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">24K</span>
                  </div>
                  <p className="text-[#4c739a] text-sm mb-4">999.9 Fine Gold Bullion</p>
                  <div className="flex flex-col gap-1 mb-5">
                    <span className="text-xs font-semibold text-[#4c739a]">Weight: 100.00 Grams</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-primary">$6,540.25</span>
                      <span className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[10px] fill-1">trending_up</span>
                        LIVE
                      </span>
                    </div>
                  </div>
                  <button className="w-full py-2.5 rounded-lg bg-primary text-white text-sm font-bold shadow-md shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-lg">shopping_cart</span>
                    Buy Now
                  </button>
                  <p className="text-center text-[10px] text-[#4c739a] mt-3 uppercase tracking-tighter">Installments available from $545/mo</p>
                </div>
              </Link>
              {/* Additional cards would go here following the same pattern */}
              <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#e7edf3] dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all group">
                <div className="relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-900">
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-slate-400 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">Bullion Silver</span>
                  </div>
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="One kilogram fine silver cast bar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMCMaO-8Rr1UzB01NXWiczA8a9nugyeBxfw6LHZOWBwASRF_J4x763EJAm85D5FQzyVEC6eZ0tzG5iSfsY9bTlQpAfxiR0hyp1epXxQFsjoLeSEBiFlpVecnvXbI1YDo6yR25dew74cfiiYocY2_t5iLArD_WlTy89-Tjp6Gb3WzYM5J-1Eg1RW5VZ6KncDA0VEJHqVe3AMo6TiYgcrJ8tuzWsAOSbp0E1aOVutkHQ60tAaXp4jI4CB6reJudqfd73IFbsv_Be3A"/>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-bold text-[#0d141b] dark:text-white truncate">1kg Silver Cast Bar</h3>
                    <span className="text-xs font-bold text-[#4c739a] bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">999</span>
                  </div>
                  <p className="text-[#4c739a] text-sm mb-4">Industrial Grade Silver</p>
                  <div className="flex flex-col gap-1 mb-5">
                    <span className="text-xs font-semibold text-[#4c739a]">Weight: 1,000.00 Grams</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-primary">$745.80</span>
                      <span className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[10px] fill-1">trending_up</span>
                        LIVE
                      </span>
                    </div>
                  </div>
                  <button className="w-full py-2.5 rounded-lg border-2 border-primary text-primary text-sm font-bold hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-lg">visibility</span>
                    View Details
                  </button>
                  <p className="text-center text-[10px] text-[#4c739a] mt-3 uppercase tracking-tighter">Limited stock available</p>
                </div>
              </div>
            </div>

            {/* Pagination */}
            <div className="mt-12 flex items-center justify-center gap-2">
              <button className="size-10 rounded-lg flex items-center justify-center border border-[#e7edf3] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </button>
              <button className="size-10 rounded-lg flex items-center justify-center bg-primary text-white font-bold text-sm">1</button>
              <button className="size-10 rounded-lg flex items-center justify-center border border-[#e7edf3] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors font-bold text-sm">2</button>
              <button className="size-10 rounded-lg flex items-center justify-center border border-[#e7edf3] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors font-bold text-sm">3</button>
              <span className="px-2 text-[#4c739a]">...</span>
              <button className="size-10 rounded-lg flex items-center justify-center border border-[#e7edf3] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors font-bold text-sm">12</button>
              <button className="size-10 rounded-lg flex items-center justify-center border border-[#e7edf3] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
