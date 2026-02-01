import Link from 'next/link';

export default function PaymentSuccess() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* Top Navigation Bar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e7edf3] dark:border-slate-800 bg-white dark:bg-background-dark px-10 py-3">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4 text-primary">
                <div className="size-6">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_6_535)">
                      <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_6_535"><rect fill="white" height="48" width="48"></rect></clipPath>
                    </defs>
                  </svg>
                </div>
                <h2 className="text-slate-900 dark:text-slate-50 text-lg font-bold leading-tight tracking-[-0.015em]">MetalTrade CRM</h2>
              </div>
            </div>
          </header>
          {/* Main Content Area / Overlay Backdrop */}
          <main className="flex-1 flex items-center justify-center p-4 bg-slate-50/50 dark:bg-background-dark/50">
            {/* Success Modal Container */}
            <div className="bg-white dark:bg-slate-900 w-full max-w-[520px] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              {/* Header Section with Close Button */}
              <div className="flex justify-end p-4">
                <Link href="/staff" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </Link>
              </div>
              {/* Success Animation Placeholder / Icon */}
              <div className="flex flex-col items-center px-8 pb-4">
                <div className="bg-green-500/10 text-green-500 rounded-full p-4 mb-6">
                  <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'wght' 600" }}>check_circle</span>
                </div>
                {/* Headline Text */}
                <h1 className="text-slate-900 dark:text-slate-50 tracking-tight text-[28px] font-bold leading-tight text-center pb-2">
                  Payment Successfully Recorded
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-center text-sm font-normal mb-8">
                  The transaction has been verified and added to the customer&apos;s ledger.
                </p>
              </div>
              {/* Transaction Summary List */}
              <div className="px-8 pb-8">
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between gap-x-6 py-2.5 border-b border-slate-200/50 dark:border-slate-700/50">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Customer</p>
                    <p className="text-slate-900 dark:text-slate-100 text-sm font-bold text-right">Jane Doe <span className="text-primary text-xs ml-1">(Gold Member)</span></p>
                  </div>
                  <div className="flex justify-between gap-x-6 py-2.5 border-b border-slate-200/50 dark:border-slate-700/50">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Value</p>
                    <p className="text-slate-900 dark:text-slate-100 text-sm font-bold text-right">$4,250.00</p>
                  </div>
                  <div className="flex justify-between gap-x-6 py-2.5 border-b border-slate-200/50 dark:border-slate-700/50">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Receipt ID</p>
                    <p className="text-primary text-sm font-bold text-right flex items-center gap-1">
                      #TRX-992834
                      <span className="material-symbols-outlined text-[16px] cursor-pointer">content_copy</span>
                    </p>
                  </div>
                  <div className="flex justify-between gap-x-6 py-2.5">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Payment Method</p>
                    <p className="text-slate-900 dark:text-slate-100 text-sm font-bold text-right">Bank Transfer / Installment</p>
                  </div>
                </div>
              </div>
              {/* Button Group */}
              <div className="px-8 pb-10">
                <div className="flex flex-col gap-3">
                  <Link href="/staff" className="w-full flex cursor-pointer items-center justify-center rounded-lg h-12 px-5 bg-primary hover:bg-primary/90 text-white text-base font-bold transition-all shadow-sm">
                    <span className="material-symbols-outlined mr-2">add_card</span>
                    <span className="truncate">Record Another Payment</span>
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 px-5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                      <span className="material-symbols-outlined mr-2 text-lg">print</span>
                      <span className="truncate">Print Receipt</span>
                    </button>
                    <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 px-5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                      <span className="material-symbols-outlined mr-2 text-lg">mail</span>
                      <span className="truncate">Email Customer</span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Footer Help Text */}
              <div className="border-t border-slate-100 dark:border-slate-800 py-4 px-8 bg-slate-50/50 dark:bg-slate-800/30 flex justify-center">
                <Link href="#" className="text-slate-500 dark:text-slate-400 text-xs font-medium hover:text-primary flex items-center gap-1 underline decoration-slate-300 dark:decoration-slate-700">
                  Go to Jane Doe&apos;s full installment profile
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
