import React, { useState } from 'react';
import { Lock, MessageSquare, Send, AlertTriangle, ShieldAlert } from 'lucide-react';
import { formatMNT } from '../../lib/formatters';
import { ORDER_STATUS_META } from '../../lib/constants';

export default function OrderWorkspace({ order, messages, onSendMessage, onOpenDispute, onGoToMarket }) {
  const [text, setText] = useState('');
  const [disputeReason, setDisputeReason] = useState('');
  const [showDispute, setShowDispute] = useState(false);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center space-y-4">
        <Lock className="w-12 h-12 text-slate-600 mx-auto" />
        <p className="text-slate-300 font-medium">Идэвхтэй Demo захиалга байхгүй байна.</p>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Бодит орчинд захиалгын төлөвийг хэрэглэгч гараар өөрчлөх боломжгүй. Зөвхөн баталгаажсан сервер webhook болон админ удирдана.
        </p>
        <button
          onClick={onGoToMarket}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-2.5 rounded-xl transition"
        >
          Зах зээл рүү очих
        </button>
      </div>
    );
  }

  const meta = ORDER_STATUS_META[order.status] || ORDER_STATUS_META.awaiting_payment;

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(text.trim());
    setText('');
  };

  const handleDispute = (e) => {
    e.preventDefault();
    if (disputeReason.trim().length < 10) return;
    onOpenDispute(disputeReason.trim());
    setDisputeReason('');
    setShowDispute(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs text-emerald-400 font-semibold">{order.orderCode} • {order.game}</p>
            <h2 className="font-bold text-white text-base sm:text-lg">{order.title}</h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Нийт дүн</p>
            <p className="font-black text-emerald-400">{formatMNT(order.amount)}</p>
          </div>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-bold text-white">Одоогийн төлөв: {meta.label}</p>
            <p className="text-slate-400">{meta.description}</p>
            <p className="text-amber-300/90">
              Аюулгүй байдлын дүрэм: Хэрэглэгчийн хөтчөөс төлөвийг гараар &quot;Төлөгдсөн&quot; эсвэл &quot;Дууссан&quot; болгох боломжгүй.
            </p>
          </div>
        </div>

        {order.status !== 'disputed' && (
          <button
            onClick={() => setShowDispute(!showDispute)}
            className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1.5 transition"
          >
            <AlertTriangle className="w-4 h-4" /> Маргаан нээх (Dispute)
          </button>
        )}

        {showDispute && (
          <form onSubmit={handleDispute} className="bg-slate-950/80 border border-rose-500/30 rounded-xl p-4 space-y-3">
            <label className="text-xs font-semibold text-slate-200 block">
              Маргааны шалтгаан (хамгийн багадаа 10 тэмдэгт)
            </label>
            <textarea
              rows={2}
              value={disputeReason}
              onChange={(e) => setDisputeReason(e.target.value)}
              placeholder="Асуудлаа тодорхой бичнэ үү..."
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:border-rose-500 focus:outline-none"
            />
            <button type="submit" className="bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold px-4 py-2 rounded-lg">
              Маргаан бүртгэх (Demo)
            </button>
          </form>
        )}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-96">
        <div className="px-4 py-3 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-semibold">Захиалгын чат (Demo)</span>
          </div>
          <span className="text-[10px] text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
            Шифрлээгүй (Загвар)
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isSystem ? 'justify-center' : 'justify-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.isSystem
                    ? 'bg-slate-800/80 border border-slate-700 text-slate-300 text-center'
                    : 'bg-emerald-500 text-slate-950 font-medium'
                }`}
              >
                {msg.body}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 bg-slate-950/60 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Зурвас бичих (нууц үгээ энэ чатаар бүү явуул)..."
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-3.5 py-2 text-sm text-white"
          />
          <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 p-2.5 rounded-xl transition">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}