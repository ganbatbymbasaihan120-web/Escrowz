import React from 'react';
import { Gamepad2, Lock, PlusCircle, BadgeCheck, HelpCircle } from 'lucide-react';

export default function MobileNav({ activeTab, onNavigate }) {
  const items = [
    { id: 'market', label: 'Зах зээл', icon: Gamepad2 },
    { id: 'orders', label: 'Захиалга', icon: Lock },
    { id: 'sell', label: 'Зарах', icon: PlusCircle },
    { id: 'kyc', label: 'KYC', icon: BadgeCheck },
    { id: 'help', label: 'Тусламж', icon: HelpCircle },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0F17]/95 backdrop-blur-xl border-t border-slate-800 px-1 py-2 grid grid-cols-5 gap-1">
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-xl text-[10px] font-medium transition ${
              active ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'
            }`}
          >
            <Icon className="w-5 h-5" />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}