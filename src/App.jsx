import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { GAMES, SORT_OPTIONS } from './lib/constants';
import { generateDemoOrderCode } from './lib/formatters';
import { DEMO_LISTINGS } from './data/demoListings';
import Header from './components/layout/Header';
import MobileNav from './components/layout/MobileNav';
import ListingCard from './components/market/ListingCard';
import ListingDetail from './components/market/ListingDetail';
import OrderWorkspace from './components/orders/OrderWorkspace';
import CreateListing from './components/sell/CreateListing';
import KycPanel from './components/kyc/KycPanel';
import HelpCenter from './components/help/HelpCenter';
import Toast from './components/ui/Toast';

export default function App() {
  const [activeTab, setActiveTab] = useState('market');
  const [listings, setListings] = useState(DEMO_LISTINGS);
  const [selectedListing, setSelectedListing] = useState(null);

  const [selectedGame, setSelectedGame] = useState('Бүгд');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [maxPrice, setMaxPrice] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const [activeOrder, setActiveOrder] = useState(null);
  const [orderMessages, setOrderMessages] = useState([]);
  const [kycStatus, setKycStatus] = useState('unverified');
  const [notificationCount, setNotificationCount] = useState(0);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const navigate = (tab) => {
    setActiveTab(tab);
    setSelectedListing(null);
    if (tab === 'orders') setNotificationCount(0);
  };

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const maxP = Number(maxPrice) || Infinity;

    const list = listings.filter((item) => {
      const matchGame = selectedGame === 'Бүгд' || item.game === selectedGame;
      const matchSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.game.toLowerCase().includes(query) ||
        (item.rank || '').toLowerCase().includes(query);
      const matchPrice = item.price <= maxP;
      return matchGame && matchSearch && matchPrice;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [listings, selectedGame, searchQuery, sortBy, maxPrice]);

  const paginatedListings = filteredListings.slice(0, visibleCount);

  const handleStartDemoOrder = (listing) => {
    const code = generateDemoOrderCode();
    setActiveOrder({
      orderCode: code,
      listingId: listing.id,
      game: listing.game,
      title: listing.title,
      amount: listing.price,
      status: 'awaiting_payment',
    });
    setOrderMessages([
      {
        id: 'sys-1',
        isSystem: true,
        body: `Demo захиалга ${code} үүслээ. Бодит төлбөр аваагүй тул мөнгө түгжигдээгүй байна.`,
      },
    ]);
    setSelectedListing(null);
    setActiveTab('orders');
    setNotificationCount((n) => n + 1);
    showToast('Demo захиалга үүслээ (Төлбөр хийгдээгүй).', 'warning');
  };

  const handleSendMessage = (body) => {
    setOrderMessages((prev) => [...prev, { id: `msg-${Date.now()}`, isSystem: false, body }]);
  };

  const handleOpenDispute = (reason) => {
    setActiveOrder((prev) => (prev ? { ...prev, status: 'disputed' } : prev));
    setOrderMessages((prev) => [
      ...prev,
      { id: `sys-${Date.now()}`, isSystem: true, body: `Маргаан бүртгэгдлээ (Demo): ${reason}` },
    ]);
    showToast('Маргаан бүртгэгдлээ (Demo).', 'warning');
  };

  const handleCreateListing = (newItem) => {
    setListings((prev) => [newItem, ...prev]);
    setActiveTab('market');
    showToast('Demo зар нэмэгдлээ (Хуудас сэргээхэд арилна).', 'info');
  };

  const handleReportListing = (listingId, reason) => {
    showToast(`Зарыг мэдэгдлээ (Demo): #${listingId} — ${reason}`, 'info');
  };

  const handleSubmitKyc = () => {
    setKycStatus('pending_review');
    showToast('KYC хүсэлт бүртгэгдлээ. Автоматаар баталгаажихгүй.', 'info');
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 font-sans pb-24">
      <Toast toast={toast} />
      <Header
        activeTab={activeTab}
        onNavigate={navigate}
        notificationCount={notificationCount}
        kycStatus={kycStatus}
      />

      <main className="max-w-6xl mx-auto px-4 pt-6">
        {selectedListing ? (
          <ListingDetail
            listing={selectedListing}
            onBack={() => setSelectedListing(null)}
            onStartDemoOrder={handleStartDemoOrder}
            onReportListing={handleReportListing}
          />
        ) : activeTab === 'market' ? (
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-slate-800 p-6 sm:p-8">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Escrowz Архитектур (Demo хувилбар)
                </div>
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                  Тоглоомын аккаунт <span className="text-emerald-400">зах зээл</span>
                </h1>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Модульчлагдсан бүтэц, шүүлтүүр, үнийн эрэмбэлэлт, зурагтай зар болон Supabase/PostgreSQL схемтэй бэлэн болсон хувилбар.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-12 gap-3">
              <div className="sm:col-span-6 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Тоглоом, гарчиг эсвэл ранк хайх..."
                  className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl pl-11 pr-4 py-2.5 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-3">
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Дээд үнэ (₮)"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {GAMES.map((game) => (
                <button
                  key={game}
                  onClick={() => { setSelectedGame(game); setVisibleCount(6); }}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                    selectedGame === game
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {game}
                </button>
              ))}
            </div>

            {paginatedListings.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-sm text-slate-400">
                Шүүлтүүрт тохирох зар олдсонгүй.
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginatedListings.map((item) => (
                    <ListingCard key={item.id} item={item} onSelect={setSelectedListing} />
                  ))}
                </div>
                {filteredListings.length > visibleCount && (
                  <div className="text-center pt-2">
                    <button
                      onClick={() => setVisibleCount((c) => c + 6)}
                      className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white transition"
                    >
                      Цааш үзэх ({filteredListings.length - visibleCount})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : activeTab === 'orders' ? (
          <OrderWorkspace
            order={activeOrder}
            messages={orderMessages}
            onSendMessage={handleSendMessage}
            onOpenDispute={handleOpenDispute}
            onGoToMarket={() => navigate('market')}
          />
        ) : activeTab === 'sell' ? (
          <CreateListing onCreateListing={handleCreateListing} />
        ) : activeTab === 'kyc' ? (
          <KycPanel kycStatus={kycStatus} onSubmitKyc={handleSubmitKyc} />
        ) : (
          <HelpCenter />
        )}
      </main>

      <MobileNav activeTab={activeTab} onNavigate={navigate} />
    </div>
  );
}