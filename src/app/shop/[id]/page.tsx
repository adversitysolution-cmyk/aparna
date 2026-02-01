import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <Header />
      <main className="max-w-[1280px] mx-auto px-6 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-8 text-sm text-slate-500 dark:text-slate-400 font-medium">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <Link href="/shop" className="hover:text-primary">Investment Gold</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-slate-900 dark:text-white">24K 10g Gold Coin</span>
        </nav>
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Side: Image Gallery */}
          <div className="w-full lg:w-3/5 space-y-4">
            <div className="flex flex-col-reverse md:flex-row gap-4">
              {/* Thumbnails */}
              <div className="flex md:flex-col gap-3">
                <div className="size-20 rounded-lg border-2 border-primary overflow-hidden cursor-pointer bg-white">
                  <img className="w-full h-full object-cover" alt="Front view of 24k gold coin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoj50EWPjvr_hSj-vUtI6Zia7um8QTT8GwED-CXjdaPHcQ1N2V4XUN1tJgUbkALoaEm6UkirvsgNosWgkmQSD67MrJPRsOQGk3JiF4CxXlYjjdX7ksYk3psyH7ZD5ygUcJSlnxlxZ-plhb6wwfmWlA0Tjc7eFiK8kDBH9U1Cxxb2Y8Ldl9n-4U_D1M_7rJQIfq2vtYxB9OjDUAytv-wxLAS6kT6aJbNJHqKRTj3wpNZfXCPg0oKOZq-LLEt0kAOOZiiSOnUhBLDA"/>
                </div>
                <div className="size-20 rounded-lg border border-slate-200 overflow-hidden cursor-pointer bg-white opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Side view showing thickness of gold coin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbqM8Le4DAXpoxL01VxlX-C5ul-NYMKvVtSO_x2M2ufJG8AECta-DenE7mTaKE13-VkE_l65HGVhU9tveeUYvJSWn0vnj6R-nQQbMvL6tYPHwjysJ1lpfHfMVLZ-JKtZZRw5Fjtq3hXEEALkJhmJiEkcjuEdC9ho0x_V0XjaW3Pj4o01KO0qPP6Lu89_qXJxYMLOlTpJEotVcZW0U34oRgI5E35v05bFSCgZP7T6G7cu_kvc_uscIM1worQwCw15mjKVzgBezsyg"/>
                </div>
                <div className="size-20 rounded-lg border border-slate-200 overflow-hidden cursor-pointer bg-white opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Packaging and certification card" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwl7JE9KIfX1EbWHHSGQk-ZIaK3ML8grUhyCeF7HZqhUX4v5tzSWCj0KmHcFKjIyFm-73J6yM2RSZtf-dxcjNVFaAUOEYNvbTW_RQcfhqlb7jfl6wuGSrLQNdbOh3ubp7aYK09G7AKkdFYhARgqlLcheP4SEsHbv0ymejnQGhCjhpzF5OXtumOWWMHsMae-R71ZqzGjzlVgB5unr9vLQos43viIMoDM7TJFGbIlA1atzh4WtbWXGXyajOTGjdDhCDLM2qwFXEJNA"/>
                </div>
                <div className="size-20 rounded-lg border border-slate-200 overflow-hidden cursor-pointer bg-white opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Hallmark closeup of gold coin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlAPQOUu9U5jrSGQ35SjW1sXDUABvz5q2RuPluJx541nuFAcvASAHDT_AgV7qwcL9mYtvmrUd6kCsJrgMObtcLME-tKnWcRF2qPT8aFy6RxnnRc8368Q8Lh7c1F_utOl3DdHYrCtsEgCv590p4O5g-Iq85aIzpACFx6ZJZznSqVNW-8wPllVgQeSbCM1s60FKaGKQRUtMMoaFlW7AwGcSforFsDvleN03tSYmtnWZmxF_-k6FmBApIZugvBnZc3uar0d6LUpSW8g"/>
                </div>
              </div>
              {/* Main Image */}
              <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden relative group">
                <img className="w-full aspect-square object-contain p-8" alt="High resolution 24k gold coin main display" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl461rNpwu7vaq65aphY1kHIwJpq3Le3CYSi4dSlT3QoZHGo32tl9UEtjeJXv5XUuxgVmTKgMDVaggZb0U1_eMtmpYHRizkCTKerk0X-eJGaoFEXNELbvWd6zyzCfBAxz0yb3ZMMWVcuAG93xCC9pz8Uy0OjoGMst2CcDUq_SOPerHQ2nW4Go_bqudA1UOTAYPyEkuIEwpiUxQXtVdt4SLevC7Z4zo-M5AjnFA7JQ4UaFHhxhAHGS1iAMF-rIMYnppU_gfdeGPbg"/>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary border border-primary/20 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  Certified 999 Purity
                </div>
              </div>
            </div>
            {/* Product Tabs */}
            <div className="mt-12">
              <div className="flex border-b border-slate-200 dark:border-slate-800 gap-8 mb-6">
                <button className="pb-4 border-b-2 border-primary text-primary font-bold text-sm">Product Overview</button>
                <button className="pb-4 border-b-2 border-transparent text-slate-500 font-bold text-sm hover:text-slate-700">Specifications</button>
                <button className="pb-4 border-b-2 border-transparent text-slate-500 font-bold text-sm hover:text-slate-700">Security & Shipping</button>
              </div>
              <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
                <p>This 10-gram 24K Gold Coin is manufactured with the highest industry standards of 999 purity. Each coin is assay-certified and comes in tamper-proof vacuum packaging, ensuring its weight and quality remain untouched until it reaches your hands.</p>
                <ul className="grid grid-cols-2 gap-4 mt-4 list-none p-0">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> 99.9% Pure Gold</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Weight: 10 Grams</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Buyback Guarantee</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Insured Delivery</li>
                </ul>
              </div>
            </div>
          </div>
          {/* Right Side: Info & Pricing Panel */}
          <div className="w-full lg:w-2/5">
            <div className="sticky top-24 space-y-6">
              {/* Heading & Badges */}
              <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">24K 10g 999 Purity Gold Coin</h1>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">SKU: GC-24K-10G</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">In Stock</span>
                </div>
              </div>
              {/* Pricing Transparency Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-slate-500 tracking-widest">Pricing Breakdown</span>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">schedule</span>
                    Rates updated 2 mins ago
                  </span>
                </div>
                <div className="p-6 space-y-4">
                  {/* Line Items */}
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Metal Price (Live 10g)</span>
                    <span className="text-slate-900 dark:text-white font-bold">$65,240.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400 text-sm font-medium">
                      Making Charges
                      <span className="material-symbols-outlined text-xs cursor-help">info</span>
                    </div>
                    <span className="text-slate-900 dark:text-white font-bold">$1,250.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">GST (3%)</span>
                    <span className="text-slate-900 dark:text-white font-bold">$1,994.70</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-dashed border-slate-200 dark:border-slate-800 pt-4">
                    <div className="flex flex-col">
                      <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Payment Gateway Fee</span>
                      <span className="text-[10px] text-slate-400">*Paid by customer</span>
                    </div>
                    <span className="text-slate-900 dark:text-white font-bold">$685.00</span>
                  </div>
                  {/* Final Total */}
                  <div className="mt-6 bg-gold-accent/10 border-2 border-gold-accent p-4 rounded-lg flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-gold-accent text-[11px] font-black uppercase tracking-widest">Total Payable</span>
                      <span className="text-xs text-slate-500">All inclusive price</span>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-extrabold text-gold-accent">$69,169.70</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* CTAs */}
              <div className="grid grid-cols-1 gap-3">
                <button className="w-full bg-primary text-white h-14 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">shopping_cart</span>
                  Buy Now
                </button>
                <button className="w-full bg-white dark:bg-slate-900 border-2 border-primary text-primary h-14 rounded-xl font-bold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">event_repeat</span>
                  Join Scheme for This Product
                </button>
              </div>
              {/* Scheme Incentive */}
              <div className="bg-primary/5 border border-primary/10 p-4 rounded-lg flex gap-3">
                <span className="material-symbols-outlined text-primary">redeem</span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Start a Monthly Scheme</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Get 100% OFF on Making Charges by paying in 10 installments. <a href="#" className="text-primary font-bold hover:underline">Learn more</a></p>
                </div>
              </div>
              {/* Security Badges */}
              <div className="flex justify-between items-center px-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-col items-center gap-1 opacity-60">
                  <span className="material-symbols-outlined text-xl">encrypted</span>
                  <span className="text-[10px] font-bold uppercase">Secure Pay</span>
                </div>
                <div className="flex flex-col items-center gap-1 opacity-60">
                  <span className="material-symbols-outlined text-xl">local_shipping</span>
                  <span className="text-[10px] font-bold uppercase">Fully Insured</span>
                </div>
                <div className="flex flex-col items-center gap-1 opacity-60">
                  <span className="material-symbols-outlined text-xl">workspace_premium</span>
                  <span className="text-[10px] font-bold uppercase">BIS Hallmarked</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
