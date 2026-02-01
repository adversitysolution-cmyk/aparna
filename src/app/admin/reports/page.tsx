import Link from 'next/link';

export default function AdminReports() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-slate-50 font-display min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e7edf3] dark:border-slate-800 bg-white dark:bg-[#1a2634] px-10 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-primary">
            <div className="size-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">MetalCommerce</h2>
          </div>
          <div className="flex items-center gap-6 ml-4">
            <Link href="/admin" className="text-[#0d141b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
            <Link href="#" className="text-[#0d141b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">CRM</Link>
            <Link href="#" className="text-[#0d141b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Inventory</Link>
            <Link href="/admin/reports" className="text-primary text-sm font-bold border-b-2 border-primary pb-1">Reports</Link>
            <Link href="#" className="text-[#0d141b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Settings</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex flex-col min-w-40 !h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-[#e7edf3] dark:bg-slate-800">
              <div className="text-[#4c739a] flex items-center justify-center pl-4">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 h-full placeholder:text-[#4c739a] px-4 text-sm font-normal outline-none" placeholder="Search data points..." />
            </div>
          </label>
          <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20" data-alt="User profile avatar portrait" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAnADZ_JeDIealNSN_yj6StDxDRkDwWXv8_GDCy5RBZ-39F5j8hbFJSeehjZh_tYZ9l5zRBkpmBMhUhcYBP3RJVb8oVtGoTFkw7W8HrdqoQnM7IpbsBpbzmkq6FfOvpBhYD0QujEOrfcWKsaCthvU3gJoDq8ZhUhBOrruMDXi0vRuXyaY-LsSBsiUFV0lsdSGRVNWqXqrgLal1m77W0gcRJUbQBNyEBL_tb7JQoe83WYwWTtvni8toxtqZ1lM5RyGGzyl-kIVbYSg")' }}></div>
        </div>
      </header>
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 border-r border-solid border-[#e7edf3] dark:border-slate-800 bg-white dark:bg-[#1a2634] p-4 flex flex-col gap-6 hidden lg:flex">
          <div>
            <h1 className="text-[#0d141b] dark:text-white text-xs font-bold uppercase tracking-wider mb-4 opacity-60">Admin Panel</h1>
            <div className="flex flex-col gap-1">
              <Link href="/admin" className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-background-light dark:hover:bg-slate-800 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-xl">dashboard</span>
                <p className="text-sm font-medium">Overview</p>
              </Link>
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-xl fill-1">trending_up</span>
                <p className="text-sm font-bold">Sales Analysis</p>
              </div>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-background-light dark:hover:bg-slate-800 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
                <p className="text-sm font-medium">Scheme Performance</p>
              </Link>
            </div>
          </div>
        </aside>
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8 max-w-[1400px] mx-auto w-full">
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <p className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-tight">Reports & Analytics</p>
              <p className="text-[#4c739a] dark:text-slate-400 text-sm font-normal">Real-time performance tracking and premium metal financial insights</p>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-[#e7edf3] dark:border-slate-700 px-4 py-2 rounded-lg shadow-sm">
                <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
                <span className="text-sm font-semibold">Oct 01 - Oct 31, 2023</span>
                <span className="material-symbols-outlined text-slate-400 text-lg">expand_more</span>
              </div>
              <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                <span className="material-symbols-outlined text-lg">download</span>
                <span>Export Report</span>
              </button>
            </div>
          </div>
          {/* Filters */}
          <div className="flex gap-3 mb-8 flex-wrap">
            <button className="flex h-9 items-center gap-x-2 rounded-lg bg-white dark:bg-slate-800 border border-[#e7edf3] dark:border-slate-700 px-4 shadow-sm">
              <p className="text-sm font-semibold">All Branches</p>
              <span className="material-symbols-outlined text-slate-400">expand_more</span>
            </button>
            {/* ... other filters */}
          </div>
          {/* Summary Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-[#e7edf3] dark:border-slate-700 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <span className="text-emerald-500 text-xs font-bold flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-xs">trending_up</span> 12.5%
                </span>
              </div>
              <p className="text-[#4c739a] dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Total Revenue</p>
              <p className="text-2xl font-black mt-1">$4,245,000</p>
            </div>
            {/* ... other metrics */}
          </div>
          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Line Chart: Revenue Trends */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl border border-[#e7edf3] dark:border-slate-700 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">Revenue Trends</h3>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gold-accent"></div>
                    <span className="text-xs font-bold">Gold</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-silver-accent"></div>
                    <span className="text-xs font-bold">Silver</span>
                  </div>
                </div>
              </div>
              <div className="h-64 flex flex-col justify-end gap-2">
                <div className="flex items-end justify-between h-full px-2 relative">
                  {/* SVG for visual representation of line chart */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <svg height="100%" preserveAspectRatio="none" viewBox="0 0 800 200" width="100%">
                      <path d="M0,150 Q100,80 200,120 T400,60 T600,100 T800,40" fill="none" stroke="#D4AF37" strokeWidth="4"></path>
                      <path d="M0,170 Q100,140 200,160 T400,120 T600,150 T800,110" fill="none" stroke="#94a3b8" strokeWidth="4"></path>
                    </svg>
                  </div>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  <span>Oct 01</span><span>Oct 07</span><span>Oct 14</span><span>Oct 21</span><span>Oct 28</span><span>Oct 31</span>
                </div>
              </div>
            </div>
            {/* Bar Chart */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-[#e7edf3] dark:border-slate-700 shadow-sm">
              <h3 className="text-lg font-bold mb-6">Online vs. Offline</h3>
              {/* Simplified visual */}
              <div className="h-64 flex flex-col justify-end">
                <div className="flex items-end justify-around h-full mb-2">
                  <div className="flex gap-1 items-end h-full">
                    <div className="w-8 bg-primary rounded-t-lg h-[85%]" title="Online"></div>
                    <div className="w-8 bg-slate-200 dark:bg-slate-600 rounded-t-lg h-[40%]" title="Offline"></div>
                  </div>
                  {/* ... more bars */}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
