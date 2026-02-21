
import React, { useState, useEffect } from 'react';
import { Customer, Order, OrderStatus } from './types';
import { Button } from './ui/Button';
import { Dashboard } from './components/Dashboard';
import { OrderForm } from './components/OrderForm';
import { ReceiptView } from './components/ReceiptView';
import { StatusTracker } from './components/StatusTracker';
import { CustomerHistory } from './components/CustomerHistory';
import { translations } from './translations';

const App: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'te'>('en');
  const [view, setView] = useState<'dashboard' | 'new-order' | 'customers' | 'receipt' | 'track' | 'customer-history'>('dashboard');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');

  const t = translations[lang];

  useEffect(() => {
    const savedCustomers = localStorage.getItem('palasa_customers');
    const savedOrders = localStorage.getItem('palasa_orders');
    const savedLang = localStorage.getItem('palasa_lang');
    
    if (savedCustomers) setCustomers(JSON.parse(savedCustomers));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedLang) setLang(savedLang as 'en' | 'te');
  }, []);

  useEffect(() => {
    localStorage.setItem('palasa_customers', JSON.stringify(customers));
    localStorage.setItem('palasa_orders', JSON.stringify(orders));
    localStorage.setItem('palasa_lang', lang);
  }, [customers, orders, lang]);

  const handleAddCustomer = (c: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = { ...c, id: crypto.randomUUID() };
    setCustomers(prev => [...prev, newCustomer]);
    return newCustomer;
  };

  const handleSaveOrder = (o: Omit<Order, 'id'>) => {
    const newOrder: Order = { ...o, id: crypto.randomUUID() };
    setOrders(prev => [newOrder, ...prev]);
    setSelectedOrder(newOrder);
    setView('receipt');
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const openReceipt = (order: Order) => {
    setSelectedOrder(order);
    setView('receipt');
  };

  const openCustomerHistory = (customer: Customer) => {
    setSelectedCustomer(customer);
    setView('customer-history');
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'te' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-rose-950 text-white py-4 px-4 md:px-6 sticky top-0 z-50 shadow-xl no-print border-b-2 border-amber-600">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => setView('dashboard')}>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-amber-500 rounded-full flex items-center justify-center text-rose-950 font-bold text-lg md:text-xl shadow-inner">N</div>
            <div>
              <h1 className="text-base md:text-2xl font-serif font-bold tracking-tight leading-tight">{t.shopName}</h1>
              <p className="text-[8px] md:text-[10px] text-amber-500 uppercase tracking-[0.2em] font-medium">{t.tagline}</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-2 md:gap-6">
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              <button onClick={() => setView('dashboard')} className={`text-sm font-medium transition-colors ${view === 'dashboard' ? 'text-amber-500 underline underline-offset-4' : 'text-rose-100 hover:text-amber-400'}`}>{t.dashboard}</button>
              <button onClick={() => setView('track')} className={`text-sm font-medium transition-colors ${view === 'track' ? 'text-amber-500 underline underline-offset-4' : 'text-rose-100 hover:text-amber-400'}`}>{t.trackOrder}</button>
              <button onClick={() => setView('customers')} className={`text-sm font-medium transition-colors ${view === 'customers' ? 'text-amber-500 underline underline-offset-4' : 'text-rose-100 hover:text-amber-400'}`}>{t.customers}</button>
            </div>
            
            <Button variant="outline" size="sm" onClick={toggleLanguage} className="border-amber-600 text-amber-500 hover:bg-rose-900 text-[10px] md:text-sm">
              {lang === 'en' ? 'తెలుగు' : 'English'}
            </Button>
            
            <Button variant="primary" size="sm" onClick={() => setView('new-order')} className="hidden md:flex bg-amber-600 hover:bg-amber-700 text-rose-950 font-bold">
              + {t.newOrder}
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        {view === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl md:text-3xl font-serif font-bold text-rose-950">{t.shopOverview}</h2>
                <p className="text-slate-500 text-xs md:text-sm">{t.welcomeBack}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 md:flex-none border-rose-900 text-rose-900" onClick={() => setView('track')}>{t.trackOrder}</Button>
                <Button size="lg" className="flex-1 md:flex-none shadow-lg bg-rose-900 hover:bg-rose-800" onClick={() => setView('new-order')}>{t.createOrder}</Button>
              </div>
            </div>
            <Dashboard 
              orders={orders} 
              onStatusUpdate={updateOrderStatus} 
              onViewReceipt={openReceipt}
              t={t}
            />
          </div>
        )}

        {view === 'new-order' && (
          <OrderForm 
            customers={customers} 
            onAddCustomer={handleAddCustomer} 
            onSave={handleSaveOrder} 
            onCancel={() => setView('dashboard')}
            t={t}
          />
        )}

        {view === 'receipt' && selectedOrder && (
          <ReceiptView order={selectedOrder} onBack={() => setView('dashboard')} t={t} />
        )}

        {view === 'track' && (
          <StatusTracker orders={orders} t={t} />
        )}

        {view === 'customer-history' && selectedCustomer && (
          <CustomerHistory 
            customer={selectedCustomer} 
            orders={orders} 
            onBack={() => setView('customers')} 
            onViewReceipt={openReceipt}
            t={t} 
          />
        )}

        {view === 'customers' && (
          <div className="bg-white rounded-xl border border-amber-200 shadow-sm overflow-hidden">
            <div className="p-4 md:p-6 border-b border-amber-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-rose-50">
              <h2 className="text-lg md:text-xl font-serif font-bold text-rose-950">{t.customerDirectory}</h2>
              <div className="relative w-full md:w-72">
                <input 
                  type="text" 
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-amber-200 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none text-sm"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                />
                <svg className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="hidden md:table-header-group">
                  <tr className="text-xs font-semibold text-rose-900 uppercase tracking-wider bg-rose-100">
                    <th className="px-4 md:px-6 py-4">{t.fullName}</th>
                    <th className="px-4 md:px-6 py-4">{t.phone}</th>
                    <th className="px-4 md:px-6 py-4">{t.total} {t.newOrder}</th>
                    <th className="px-4 md:px-6 py-4">{t.totalSpent}</th>
                    <th className="px-4 md:px-6 py-4">{t.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100">
                  {customers
                    .filter(c => 
                      c.name.toLowerCase().includes(customerSearch.toLowerCase()) || 
                      c.phone.includes(customerSearch)
                    )
                    .map(customer => (
                    <tr key={customer.id} className="block md:table-row hover:bg-rose-50 transition-colors">
                      <td className="block md:table-cell px-4 md:px-6 py-3 md:py-4 font-medium text-slate-900">
                        <span className="md:hidden text-xs text-rose-400 block uppercase mb-1">{t.fullName}</span>
                        {customer.name}
                      </td>
                      <td className="block md:table-cell px-4 md:px-6 py-3 md:py-4 text-slate-600">
                        <span className="md:hidden text-xs text-rose-400 block uppercase mb-1">{t.phone}</span>
                        {customer.phone}
                      </td>
                      <td className="block md:table-cell px-4 md:px-6 py-3 md:py-4 text-slate-600">
                        <span className="md:hidden text-xs text-rose-400 block uppercase mb-1">{t.total} {t.newOrder}</span>
                        {orders.filter(o => o.customerId === customer.id).length}
                      </td>
                      <td className="block md:table-cell px-4 md:px-6 py-3 md:py-4 text-rose-950 font-bold">
                        <span className="md:hidden text-xs text-rose-400 block uppercase mb-1">{t.totalSpent}</span>
                        ₹{orders.filter(o => o.customerId === customer.id).reduce((acc, curr) => acc + curr.totalAmount, 0).toLocaleString()}
                      </td>
                      <td className="block md:table-cell px-4 md:px-6 py-3 md:py-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full md:w-auto border-rose-200 text-rose-800 hover:bg-rose-100 flex items-center justify-center gap-2"
                          onClick={() => openCustomerHistory(customer)}
                        >
                          <span>📜</span> {t.viewHistory}
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {customers.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic font-serif">No customers registered yet...</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-rose-950 px-2 py-2 flex justify-around items-center md:hidden no-print z-50 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)]">
        <button onClick={() => setView('dashboard')} className={`flex flex-col items-center gap-1 p-2 ${view === 'dashboard' ? 'text-rose-900' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          <span className="text-[10px] font-bold">{t.dashboard}</span>
        </button>
        <button onClick={() => setView('track')} className={`flex flex-col items-center gap-1 p-2 ${view === 'track' ? 'text-rose-900' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <span className="text-[10px] font-bold">{t.trackOrder.split(' ')[0]}</span>
        </button>
        <button onClick={() => setView('new-order')} className="bg-rose-950 text-amber-500 rounded-full p-4 shadow-xl -translate-y-6 border-4 border-[#fdfbf7]">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
        </button>
        <button onClick={() => setView('customers')} className={`flex flex-col items-center gap-1 p-2 ${view === 'customers' ? 'text-rose-900' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          <span className="text-[10px] font-bold">{t.customers}</span>
        </button>
        <button onClick={toggleLanguage} className="flex flex-col items-center gap-1 p-2 text-amber-600">
          <span className="text-xs font-bold border border-amber-600 rounded px-1">{lang === 'en' ? 'తె' : 'EN'}</span>
          <span className="text-[10px] font-bold">{lang === 'en' ? 'భాష' : 'Lang'}</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="bg-rose-950 text-rose-100 border-t border-amber-600 py-6 px-6 hidden md:block no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs gap-4">
          <div className="flex items-center gap-2">
            <span className="text-amber-500 font-serif font-bold text-base">{t.shopName}</span>
            <span className="text-rose-400">| Quality Tailoring</span>
          </div>
          <p>© 2024 NICE TAILOR Management</p>
          <div className="flex gap-4 font-bold text-amber-500">
            <span>{t.total} {t.dashboard}: {orders.length}</span>
            <span>Total Value: ₹{orders.reduce((acc, curr) => acc + curr.totalAmount, 0).toLocaleString()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
