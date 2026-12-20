import React, { useState } from 'react';
import { ChevronLeft, ShieldAlert, ArrowRight, Flag, User } from 'lucide-react';
import { formatMNT } from '../../lib/formatters';
import { LEGAL_NOTICE } from '../../lib/constants';

export default function ListingDetail({ listing, onBack, onStartDemoOrder, onReportListing }) {
  const [activeImage, setActiveImage] = useState(0);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (reportReason.trim().length < 5) return;
    onReportListing(listing.id, reportReason.trim());
    setReportReason('');
    setShowReportForm(false);
  };

  const hasImages = listing.images && listing.images.length > 0;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition"
      >
        <ChevronLeft className="w-4 h-4" /> Зарууд руу буцах
      </button>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className={`relative h-56 sm:h-72 bg-gradient-to-br ${listing.gradient || 'from-slate-800 to-slate-900'} border-b border-slate-800`}>
          {hasImages ? (
            <img
              src={listing.images[activeImage]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="h-full p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="bg-slate-950/75 px-3 py-1 rounded-full text-xs font-bold text-emerald-400 border border-emerald-500/30">
                  {listing.game}
                </span>
                <span className="bg-slate-950/75 px-3 py-1 rounded-full text-[11px] text-amber-300">
                  Demo зураггүй зар
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white leading-snug">{listing.title}</h1>
            </div>
          )}
        </div>

        {hasImages && listing.images.length > 1 && (
          <div className="flex gap-2 p-3 bg-slate-950/60 border-b border-slate-800 overflow-x-auto">
            {listing.images.map((src, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 ${
                  idx === activeImage ? 'border-emerald-500' : 'border-transparent opacity-60'
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <p className="text-xs text-slate-400 mb-1">Зарын үнэ</p>
              <p className="text-3xl font-black text-emerald-400">{formatMNT(listing.price)}</p>
            </div>
            <div className="flex items-center gap-3 bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm text-white">{listing.sellerName}</p>
                <p className="text-[11px] text-slate-400">Үнэлгээ &amp; KYC: Backend холбогдоогүй</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <div className="bg-slate-950/60 border border-slate-800 p-3.5 rounded-xl">
              <p className="text-xs text-slate-400 mb-1">Сервер / Бүс</p>
              <p className="font-semibold">{listing.region || 'Тодорхойлоогүй'}</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 p-3.5 rounded-xl">
              <p className="text-xs text-slate-400 mb-1">Холболт (Bind)</p>
              <p className="font-semibold">{listing.bind || 'Тодорхойлоогүй'}</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 p-3.5 rounded-xl">
              <p className="text-xs text-slate-400 mb-1">Ранк / Түвшин</p>
              <p className="font-semibold">{listing.rank || listing.level || '—'}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-2">Тайлбар</h3>
            <p className="text-sm text-slate-400 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              {listing.description}
            </p>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-200/90 leading-relaxed">{LEGAL_NOTICE}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onStartDemoOrder(listing)}
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              Захиалгын урсгал турших (Demo)
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowReportForm(!showReportForm)}
              className="px-4 py-3.5 rounded-xl border border-slate-700 hover:border-rose-500/50 text-slate-300 hover:text-rose-400 text-sm font-medium flex items-center justify-center gap-2 transition"
            >
              <Flag className="w-4 h-4" /> Мэдэгдэх
            </button>
          </div>

          {showReportForm && (
            <form onSubmit={handleReportSubmit} className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
              <label className="text-xs font-semibold text-slate-300 block">
                Энэ зарыг яагаад мэдэгдэж байна вэ?
              </label>
              <textarea
                rows={2}
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                placeholder="Жишээ: залилангийн сэжигтэй, хориглосон контент..."
                className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
              />
              <button
                type="submit"
                className="bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                Мэдэгдэл илгээх (Demo)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}