import React, { useState } from 'react';
import { BadgeCheck, Upload, Clock, ShieldAlert } from 'lucide-react';

export default function KycPanel({ kycStatus, onSubmitKyc }) {
  const [idFile, setIdFile] = useState(null);
  const [selfieFile, setSelfieFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!idFile || !selfieFile) return;
    onSubmitKyc();
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-emerald-400" />
            Худалдагч баталгаажуулалт (KYC)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Энэ хэсэг одоогоор зөвхөн загвар (Demo). Ямар ч файл сервер рүү илгээгдэхгүй.
          </p>
        </div>
        {kycStatus === 'pending_review' && (
          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
            <Clock className="w-3 h-3" /> Хүлээгдэж буй
          </span>
        )}
      </div>

      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex items-start gap-3 text-xs text-slate-300">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          Аюулгүй байдлын зарчмын дагуу систем таныг таймераар автоматаар &quot;Баталгаажсан&quot; болгохгүй. Бодит KYC-д зөвхөн баталгаажсан сервер, хувийн мэдээлэл хамгаалалтын шийдэл болон эрх бүхий админ хяналт ашиглана.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="p-6 rounded-xl border-2 border-dashed border-slate-700 hover:border-emerald-500/50 flex flex-col items-center gap-2 cursor-pointer text-slate-400 transition">
            <Upload className="w-6 h-6" />
            <span className="text-xs font-semibold text-center">
              {idFile ? idFile.name : 'Иргэний үнэмлэх сонгох'}
            </span>
            <input type="file" accept="image/*" onChange={(e) => setIdFile(e.target.files?.[0] || null)} className="hidden" />
          </label>
          <label className="p-6 rounded-xl border-2 border-dashed border-slate-700 hover:border-emerald-500/50 flex flex-col items-center gap-2 cursor-pointer text-slate-400 transition">
            <Upload className="w-6 h-6" />
            <span className="text-xs font-semibold text-center">
              {selfieFile ? selfieFile.name : 'Сэлфи зураг сонгох'}
            </span>
            <input type="file" accept="image/*" onChange={(e) => setSelfieFile(e.target.files?.[0] || null)} className="hidden" />
          </label>
        </div>

        <button
          type="submit"
          disabled={!idFile || !selfieFile || kycStatus === 'pending_review'}
          className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold py-3 rounded-xl transition"
        >
          {kycStatus === 'pending_review' ? 'Шалгахаар илгээсэн (Demo)' : 'Хүсэлт илгээх (Demo)'}
        </button>
      </form>
    </div>
  );
}