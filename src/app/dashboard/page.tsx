import Link from 'next/link';

export default function CustomerDashboard() {
  return (
    <div className="flex h-full min-h-screen flex-col bg-background-light dark:bg-background-dark">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-10 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-4 text-primary">
            <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Gold & Silver CRM</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-9">
            <Link href="/dashboard" className="text-primary text-sm font-bold border-b-2 border-primary pb-1">Dashboard</Link>
            <Link href="/" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Market Rates</Link>
            <Link href="/schemes" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">My Investments</Link>
            <Link href="#" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Profile</Link>
          </nav>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
          <label className="hidden lg:flex flex-col min-w-40 h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-100 dark:bg-slate-800">
              <div className="text-slate-500 flex items-center justify-center pl-4">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-500 text-base font-normal px-4 pl-2" placeholder="Search orders..." />
            </div>
          </label>
          <div className="flex gap-2">
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20" data-alt="User profile avatar photo" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAADaS-jMjtrGkRNM_Iq5-4pnxdXjszbMXjbmgAGKUgAKo4D54hJs6OowQ2tLRdw-l_hBW-VvD_P9DO35z-a0ePBsf5nkE-UrMoXN6P6f1oIWtIPnkRQYrCT0XhZQQIzaxE4dVivyO208tD1kFBZsY9E4p_n-7ielPycG3R-BwMvIM9h1_a9MqOYiKsUtodC1N8TTEyxF9HhR9o4ocl9KkTpT-lYQIH6k5D6qNgYI5FdNBrjdNppooSkSZGIhyL1Mnxtou2kjWKAA")' }}></div>
        </div>
      </header>
      <div className="flex flex-1 w-full max-w-[1440px] mx-auto">
        {/* Side Navigation */}
        <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 gap-8">
          <div className="flex flex-col">
            <h1 className="text-slate-900 dark:text-white text-base font-bold">Metal Trading Portal</h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mt-1">Premium Account</p>
          </div>
          <nav className="flex flex-col gap-2">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg transition-all">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="text-sm font-medium leading-normal">Dashboard Overview</span>
            </Link>
            <Link href="/schemes" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-primary/5 hover:text-primary rounded-lg transition-all">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              <span className="text-sm font-bold leading-normal">My Investments</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-primary/5 hover:text-primary rounded-lg transition-all">
              <span className="material-symbols-outlined">calendar_today</span>
              <span className="text-sm font-medium leading-normal">Installments</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-primary/5 hover:text-primary rounded-lg transition-all">
              <span className="material-symbols-outlined">monitoring</span>
              <span className="text-sm font-medium leading-normal">Market Prices</span>
            </Link>
            <div className="h-px bg-slate-100 dark:bg-slate-800 my-4"></div>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-primary/5 hover:text-primary rounded-lg transition-all">
              <span className="material-symbols-outlined">support_agent</span>
              <span className="text-sm font-medium leading-normal">Support Center</span>
            </Link>
          </nav>
          <div className="mt-auto p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
            <p className="text-slate-900 dark:text-white text-xs font-bold mb-1">Live Gold Price</p>
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-sm font-bold">$2,034.40</span>
              <span className="text-xs text-green-500 font-medium">+0.24%</span>
            </div>
          </div>
        </aside>
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col bg-background-light dark:bg-background-dark p-8 overflow-y-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 mb-6">
            <Link href="/" className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-primary">Home</Link>
            <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
            <span className="text-slate-900 dark:text-white text-sm font-bold">My Investments</span>
          </nav>
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">My Investments</h1>
              <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Manage your precious metal installment schemes and tracking history.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center justify-center gap-2 rounded-lg h-11 px-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-bold transition-colors hover:bg-slate-50 dark:hover:bg-slate-700">
                <span className="material-symbols-outlined text-lg">download</span>
                <span>Download Statement</span>
              </button>
              <button className="flex items-center justify-center gap-2 rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:brightness-110 transition-all">
                <span className="material-symbols-outlined text-lg">add_card</span>
                <span>Make Payment</span>
              </button>
            </div>
          </div>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-8xl">account_balance_wallet</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Active Schemes</p>
              <p className="text-slate-900 dark:text-white tracking-tight text-3xl font-extrabold leading-tight">3 Plans</p>
              <div className="flex items-center gap-1 text-green-600 dark:text-green-500 text-sm font-bold mt-1">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>Active status</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-8xl">savings</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Total Paid Amount</p>
              <p className="text-slate-900 dark:text-white tracking-tight text-3xl font-extrabold leading-tight">$12,450.00</p>
              <div className="flex items-center gap-1 text-primary text-sm font-bold mt-1">
                <span className="material-symbols-outlined text-base">verified</span>
                <span>5.2% Growth in Value</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-8xl">schedule</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Pending Installments</p>
              <p className="text-slate-900 dark:text-white tracking-tight text-3xl font-extrabold leading-tight">2 Due</p>
              <div className="flex items-center gap-1 text-red-500 text-sm font-bold mt-1">
                <span className="material-symbols-outlined text-base">error_outline</span>
                <span>Next: Oct 15th, 2023</span>
              </div>
            </div>
          </div>
          {/* Table Section */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold">Installment History</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-base">filter_list</span>
                  Filter
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Month</th>
                    <th className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Payment Mode</th>
                    <th className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-900 dark:text-white font-bold text-sm">October 2023</span>
                        <span className="text-slate-400 text-xs">Due on 15 Oct</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-900 dark:text-white font-bold text-sm">$500.00</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                        <span className="size-1.5 rounded-full bg-amber-500"></span>
                        Pending
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-sm">—</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-primary text-sm font-bold hover:underline">Pay Now</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-900 dark:text-white font-bold text-sm">September 2023</span>
                        <span className="text-slate-400 text-xs">Paid on 12 Sep</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-900 dark:text-white font-bold text-sm">$500.00</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        <span className="size-1.5 rounded-full bg-green-500"></span>
                        Paid
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-slate-400 text-lg">credit_card</span>
                        <span className="text-slate-600 dark:text-slate-300 text-sm">Credit Card (**** 4242)</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <span className="material-symbols-outlined text-xl">description</span>
                      </button>
                    </td>
                  </tr>
                  {/* ... other rows */}
                </tbody>
              </table>
            </div>
            {/* Pagination ... */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <p className="text-xs text-slate-500 dark:text-slate-400">Showing 1-4 of 12 installments</p>
              <div className="flex gap-1">
                <button className="size-8 flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400">
                  <span className="material-symbols-outlined text-sm">chevron_left</span>
                </button>
                <button className="size-8 flex items-center justify-center rounded bg-primary text-white text-xs font-bold">1</button>
                <button className="size-8 flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-50">2</button>
                <button className="size-8 flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400">
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
          {/* Next Due Promo Card */}
          <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary to-blue-700 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="size-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <span className="material-symbols-outlined text-4xl">notification_important</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Your next installment is due soon!</h4>
                <p className="text-blue-100 text-sm">Pay by October 15th to avoid late fees and keep your Gold Savings Plan active.</p>
              </div>
            </div>
            <button className="whitespace-nowrap rounded-lg bg-white text-primary px-8 py-3 text-sm font-black shadow-lg hover:bg-blue-50 transition-colors">
              SETTLE NOW
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
