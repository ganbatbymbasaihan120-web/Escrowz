import React from 'react';
import { ShieldCheck, Gamepad2, Lock, PlusCircle, BadgeCheck, HelpCircle, Bell } from 'lucide-react';

export default function Header({ activeTab, onNavigate, notificationCount, kycStatus }) {
  const navItems = [
    { id: 'market', label: 'Зах зээл', icon: Gamepad2 },
    { id: 'orders', label: 'Захиалга', icon: Lock },
    { id: 'sell', label: 'Зар нэмэх', icon: PlusCircle },
    { id: 'kyc', label: 'KYC', icon: BadgeCheck },
    { id: 'help', label: 'Тусламж', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-xl border-b border-slate-800/80">
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-1.5 text-center text-[11px] text-amber-300 font-medium">
        DEMO ГОРИМ: Төлбөр, KYC болон чат нь одоогоор зөвхөн загвар (backend холбогдоогүй). Бодит мөнгө бүү шилжүүл.
      </div>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('market')}
          className="flex items-center gap-2.5 shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div className="text-left">
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent">
              Escrowz
            </span>
            <span className="hidden sm:block text-[10px] text-emerald-400/90 font-medium -mt-1 tracking-wider uppercase">
              Gaming Marketplace (Demo)
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('orders')}
            className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition"
            aria-label="Мэдэгдэл"
          >
            <Bell className="w-4 h-4" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onNavigate('kyc')}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition"
          >
            {kycStatus === 'pending_review' ? 'Шалгуулж буй' : 'Баталгаажуулаагүй'}
          </button>
        </div>
      </div>
    </header>
  );
}