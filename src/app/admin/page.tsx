import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="flex h-full min-h-screen bg-background-light dark:bg-background-dark">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark flex flex-col fixed h-full">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-lg p-1.5 text-white flex items-center justify-center">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[#0d141b] dark:text-white text-base font-bold leading-tight">Metal Admin</h1>
              <p className="text-[#4c739a] text-xs font-normal">Management Console</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white">
            <span className="material-symbols-outlined text-[22px]">monitoring</span>
            <p className="text-sm font-medium">Dashboard</p>
          </Link>
          <Link href="/admin/reports" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[22px]">bar_chart</span>
            <p className="text-sm font-medium">Reports</p>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[22px]">currency_exchange</span>
            <p className="text-sm font-medium">Rates</p>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[22px]">inventory_2</span>
            <p className="text-sm font-medium">Products</p>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[22px]">calendar_today</span>
            <p className="text-sm font-medium">Schemes</p>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <button className="w-full flex items-center justify-center gap-2 rounded-lg h-10 bg-primary text-white text-sm font-bold tracking-tight">
            <span className="material-symbols-outlined text-sm">add</span>
            <span>New Scheme</span>
          </button>
        </div>
      </aside>
      {/* Main Content */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <header className="flex items-center justify-between bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800 px-8 py-3 sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <div className="flex flex-wrap gap-2 text-sm font-medium">
              <Link href="/admin" className="text-[#4c739a]">Dashboard</Link>
              <span className="text-[#4c739a]">/</span>
              <span className="text-[#0d141b] dark:text-white">Overview</span>
            </div>
            <label className="flex flex-col min-w-40 h-10 w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg bg-slate-100 dark:bg-slate-800">
                <div className="text-[#4c739a] flex items-center justify-center pl-3">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input className="w-full border-none bg-transparent focus:ring-0 text-sm px-3 dark:text-white placeholder:text-[#4c739a] outline-none" placeholder="Search rates, customers..." type="text" />
              </div>
            </label>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 relative">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-cover bg-center border border-slate-200" data-alt="Administrator user profile avatar" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDIOSDbq8kLgaBL9GR1lZHo0jQyPBVn_ZoA4Kaq0xiQkY-TOw35Xw5MMnZ9YNF82ZTPE0-hz1wCXfDu-VaAZ5cjlUFFkbZw9ja0q-TM9wm0p0VgAVu9PUdhucmpugw6xRxh8hYnEBMg7O2qe02XYhH7eIihaI-urXqf4Mn0JD4sQK7mbVNHE5KgcHdg-oz24xscG3K2kVPvTyHytPqBHL-jkA4d3MFNBeXXFoWZjnzE17gO0Hyk_IqtCMt9tkSRAmsCWpWz5LHcnQ")' }}></div>
          </div>
        </header>
        <div className="p-8 max-w-6xl mx-auto w-full">
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <h1 className="text-[#0d141b] dark:text-white text-3xl font-black tracking-tight">Market Dashboard</h1>
              <p className="text-[#4c739a] text-sm">Real-time trading console for gold and silver schemes.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 h-10 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-[#0d141b] dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">history</span>
                Audit Logs
              </button>
              <button className="px-4 h-10 rounded-lg bg-primary text-white text-sm font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">download</span>
                Export Report
              </button>
            </div>
          </div>
          {/* KPI Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <p className="text-[#4c739a] text-sm font-medium">Today&apos;s Collection</p>
                <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0d141b] dark:text-white">$42,560.80</h3>
              <p className="text-green-500 text-xs font-bold mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                +12.5% from yesterday
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <p className="text-[#4c739a] text-sm font-medium">Active Installments</p>
                <span className="material-symbols-outlined text-primary">repeat</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0d141b] dark:text-white">1,284</h3>
              <p className="text-slate-400 text-xs mt-2">Currently being processed</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <p className="text-[#4c739a] text-sm font-medium">Pending Approvals</p>
                <span className="material-symbols-outlined text-primary">pending_actions</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0d141b] dark:text-white">24</h3>
              <p className="text-amber-500 text-xs font-bold mt-2">Requires management action</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Rate Management Card */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <h2 className="text-[#0d141b] dark:text-white text-lg font-bold">Rate Management</h2>
                  <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    Live Market
                  </span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                        <span className="material-symbols-outlined text-amber-500 text-lg">hotel_class</span>
                        Gold Rate (24K / 10g)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                        <input className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-lg font-bold outline-none" type="number" defaultValue="784.50" />
                      </div>
                      <p className="text-[11px] text-[#4c739a]">Last updated 14 mins ago</p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                        <span className="material-symbols-outlined text-slate-400 text-lg">flatware</span>
                        Silver Rate (Per Kg)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                        <input className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-lg font-bold outline-none" type="number" defaultValue="912.20" />
                      </div>
                      <p className="text-[11px] text-[#4c739a]">Last updated 14 mins ago</p>
                    </div>
                  </div>
                  <button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">update</span>
                    Update Live Rates
                  </button>
                </div>
              </div>
              {/* Activity Feed */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                  <h2 className="text-[#0d141b] dark:text-white text-lg font-bold">Recent Transactions</h2>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">payments</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#0d141b] dark:text-white">Online Payment - Robert Fox</p>
                        <p className="text-xs text-[#4c739a]">Scheme: 10g Gold Deposit</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#0d141b] dark:text-white">+$1,250.00</p>
                      <p className="text-[10px] text-[#4c739a]">2 mins ago</p>
                    </div>
                  </div>
                  {/* More items... */}
                </div>
              </div>
            </div>
            {/* Payment Distribution */}
            <div className="flex flex-col gap-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                <h2 className="text-[#0d141b] dark:text-white text-lg font-bold mb-6">Payment Distribution</h2>
                <div className="relative h-48 flex items-center justify-center">
                  {/* Donut Chart Visualization Placeholder */}
                  <div className="w-32 h-32 rounded-full border-[12px] border-primary border-r-slate-200 dark:border-r-slate-800 border-b-slate-200 dark:border-b-slate-800 relative">
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-bold">72%</span>
                      <span className="text-[10px] text-[#4c739a] uppercase font-bold tracking-wider">Online</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-primary"></span>
                      <span className="text-[#4c739a]">Online (Card/UPI)</span>
                    </div>
                    <span className="font-bold text-[#0d141b] dark:text-white">$30,643</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700"></span>
                      <span className="text-[#4c739a]">Offline (Cash)</span>
                    </div>
                    <span className="font-bold text-[#0d141b] dark:text-white">$11,917</span>
                  </div>
                </div>
              </div>
              <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-xl border border-primary/20">
                <h2 className="text-primary text-base font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-xl">info</span>
                  Quick Actions
                </h2>
                <ul className="space-y-3">
                  <li>
                    <Link href="#" className="flex items-center justify-between group">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">Download Day Summary</span>
                      <span className="material-symbols-outlined text-slate-400 group-hover:translate-x-1 transition-transform">chevron_right</span>
                    </Link>
                  </li>
                  {/* More actions... */}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
