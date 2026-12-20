import React from 'react';
import { Eye, User } from 'lucide-react';
import { formatMNT } from '../../lib/formatters';

export default function ListingCard({ item, onSelect }) {
  const coverImage = item.images && item.images.length > 0 ? item.images[0] : null;

  return (
    <article
      onClick={() => onSelect(item)}
      className="group bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl overflow-hidden cursor-pointer transition flex flex-col justify-between shadow-lg"
    >
      <div>
        <div
          className={`relative h-32 bg-gradient-to-br ${item.gradient || 'from-slate-800 to-slate-900'} border-b border-slate-800/80 overflow-hidden`}
        >
          {coverImage && (
            <img
              src={coverImage}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          )}
          <div className="absolute inset-0 p-3 flex flex-col justify-between bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/40">
            <div className="flex items-center justify-between gap-2">
              <span className="bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded-lg text-[11px] font-bold text-white">
                {item.game}
              </span>
              {item.rank && (
                <span className="bg-slate-950/75 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded-lg text-[10px] font-semibold">
                  {item.rank}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-200/90 font-medium truncate">{item.bind}</p>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <h3 className="font-bold text-sm text-white group-hover:text-emerald-400 transition line-clamp-2 min-h-[40px]">
            {item.title}
          </h3>
          <div className="flex items-center justify-between pt-2">
            <span className="text-lg font-black text-emerald-400">{formatMNT(item.price)}</span>
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> Үзэх
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 bg-slate-950/50 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-300">
          <User className="w-3.5 h-3.5 text-slate-500" />
          <span className="font-medium truncate max-w-[140px]">{item.sellerName}</span>
        </div>
        <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md">
          Баталгаажуулаагүй (Demo)
        </span>
      </div>
    </article>
  );
}

