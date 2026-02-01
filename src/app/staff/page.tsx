import Link from 'next/link';

export default function StaffPanel() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-[#0d141b] dark:text-slate-50 transition-colors duration-200">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-solid border-[#e7edf3] dark:border-slate-800 bg-white dark:bg-[#1a2632] px-4 lg:px-40 py-3">
        <div className="flex items-center justify-between gap-8 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-4">
            <div className="text-primary">
              <svg fill="currentColor" height="28" viewBox="0 0 48 48" width="28" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.514 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"></path>
              </svg>
            </div>
            <h2 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight hidden md:block">Gold & Silver Trading CRM</h2>
          </div>
          <div className="flex-1 max-w-sm hidden md:block">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#4c739a]">
                <span className="material-symbols-outlined">search</span>
              </span>
              <input className="w-full h-10 rounded-lg bg-[#e7edf3] dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary pl-10 text-sm outline-none" placeholder="Search orders or customers..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
              <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">Customers</Link>
              <Link href="#" className="text-sm font-medium text-primary">Payments</Link>
            </nav>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold">Arjun Sharma</p>
                <p className="text-[10px] text-[#4c739a]">Field Agent</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-cover bg-center border-2 border-primary/20" data-alt="Close-up headshot of a staff member" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCl7qASO5zjaRTwAgMNO9Gm9pO4dhQJHiKLEBMQhz9ot30ek1Bcc0Hi-28PRLgFmTdsMWj5j0vdxRgLW1nTOqSmxYXxIMi1NnJzAcfpCkuhCi2tGMGMUhjSV2dihvTQuD85pTzmvUSDgzUlA5Ewu93Gl9P-MYoSW2xqY4MvqK16q8YOaYKqLXBq2oxv9Fbu8CsE5QMin9m8WRM4v3ywd8i3KDsajN6ZIs-nqmQe6GNa5Y56b7au7UoDai9dU_U62jIuU_-0-kO3GA")' }}></div>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-[960px] mx-auto py-8 px-4 lg:px-0">
        {/* Page Heading */}
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-[#0d141b] dark:text-white text-4xl font-black tracking-tight">Record Offline Payment</h1>
          <div className="flex items-center gap-2 text-[#4c739a] dark:text-slate-400">
            <span className="material-symbols-outlined">location_on</span>
            <p className="text-base font-medium">Field Agent Panel - Branch Office 01 (Mumbai South)</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Form Card */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e7edf3] dark:border-slate-800 overflow-hidden">
              <div className="p-6 border-b border-[#e7edf3] dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">payments</span>
                  <h3 className="text-lg font-bold">Transaction Details</h3>
                </div>
              </div>
              <form className="p-6 space-y-6" action="/payment/success">
                {/* Customer Selection */}
                <div className="space-y-2">
                  <label className="text-[#0d141b] dark:text-slate-200 text-sm font-semibold">Select Customer</label>
                  <div className="relative">
                    <select className="w-full h-12 rounded-lg border-[#cfdbe7] dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary text-sm transition-all pr-10 outline-none">
                      <option disabled selected value="">Search by name, mobile, or ID...</option>
                      <option value="1">Rajesh Kumar (ID: G-9021)</option>
                      <option value="2">Priya Singh (ID: S-1142)</option>
                      <option value="3">Amit Shah (ID: G-8832)</option>
                    </select>
                  </div>
                </div>
                {/* Payment Mode Segmented Control */}
                <div className="space-y-2">
                  <label className="text-[#0d141b] dark:text-slate-200 text-sm font-semibold">Payment Mode</label>
                  <div className="flex h-12 w-full items-center justify-center rounded-lg bg-[#e7edf3] dark:bg-slate-800 p-1">
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-[#4c739a] text-sm font-bold transition-all">
                      <span className="flex items-center gap-2">
                        <span className="material-symbols-outlined">qr_code_2</span>
                        UPI
                      </span>
                      <input defaultChecked className="hidden" name="payment-mode" type="radio" value="UPI" />
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-[#4c739a] text-sm font-bold transition-all">
                      <span className="flex items-center gap-2">
                        <span className="material-symbols-outlined">payments</span>
                        Cash
                      </span>
                      <input className="hidden" name="payment-mode" type="radio" value="Cash" />
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Amount Field */}
                  <div className="space-y-2">
                    <label className="text-[#0d141b] dark:text-slate-200 text-sm font-semibold">Amount (₹)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-bold">₹</span>
                      <input className="w-full h-12 rounded-lg border-[#cfdbe7] dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary pl-8 text-lg font-bold outline-none" placeholder="0.00" step="0.01" type="number" />
                    </div>
                  </div>
                  {/* Date Picker */}
                  <div className="space-y-2">
                    <label className="text-[#0d141b] dark:text-slate-200 text-sm font-semibold">Collection Date</label>
                    <input className="w-full h-12 rounded-lg border-[#cfdbe7] dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary px-4 text-sm outline-none" type="date" defaultValue="2023-10-27" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[#0d141b] dark:text-slate-200 text-sm font-semibold">Remarks (Optional)</label>
                  <textarea className="w-full rounded-lg border-[#cfdbe7] dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary p-3 text-sm outline-none" placeholder="Add transaction reference or notes..." rows={2}></textarea>
                </div>
                <button className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold text-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-3 group" type="submit">
                  <span>Submit Payment</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
                </button>
              </form>
            </div>
          </div>
          {/* Sidebar Info/Stats */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-[#e7edf3] dark:border-slate-800 shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#4c739a] mb-4">Today&apos;s Session</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Collections</span>
                  <span className="text-lg font-bold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Total Amount</span>
                  <span className="text-lg font-black text-primary">₹84,250</span>
                </div>
              </div>
            </div>
            {/* Recent Activity Card */}
            <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#e7edf3] dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-[#e7edf3] dark:border-slate-800 flex items-center justify-between">
                <h4 className="text-sm font-bold">Recent Entries</h4>
                <a className="text-xs text-primary font-bold" href="#">View All</a>
              </div>
              <div className="divide-y divide-[#e7edf3] dark:divide-slate-800">
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Rajesh Kumar</p>
                    <p className="text-[11px] text-[#4c739a]">2 mins ago • UPI</p>
                  </div>
                  <span className="text-sm font-bold text-emerald-600">₹12,000</span>
                </div>
                {/* ... more entries */}
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="max-w-[1200px] mx-auto py-8 px-4 border-t border-[#e7edf3] dark:border-slate-800 mt-12 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[#4c739a] text-xs font-medium">
          <p>© 2023 Gold & Silver Trading CRM. All transactions are logged with GPS coordinates for audit transparency.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">Security Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">System Status</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
