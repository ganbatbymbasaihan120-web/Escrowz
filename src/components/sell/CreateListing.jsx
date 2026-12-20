import React, { useState } from 'react';
import { PlusCircle, Upload, X } from 'lucide-react';
import { GAMES, LEGAL_NOTICE } from '../../lib/constants';

export default function CreateListing({ onCreateListing }) {
  const [form, setForm] = useState({
    game: 'MLBB',
    title: '',
    price: '',
    rank: '',
    region: '',
    bind: '',
    description: '',
    policyAccepted: false,
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 5 - images.length);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...previews]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 5) {
      setError('Гарчиг хамгийн багадаа 5 тэмдэгт байх ёстой.');
      return;
    }
    const priceNum = Number(form.price);
    if (!priceNum || priceNum < 1000) {
      setError('Зөв үнэ (1,000 ₮-өөс дээш) оруулна уу.');
      return;
    }
    if (!form.policyAccepted) {
      setError('Үйлчилгээний нөхцөл ба бодлогын анхааруулгыг зөвшөөрөх шаардлагатай.');
      return;
    }
    onCreateListing({
      id: `demo-${Date.now()}`,
      game: form.game,
      title: form.title.trim(),
      price: priceNum,
      rank: form.rank.trim(),
      region: form.region.trim() || 'Asia / Global',
      bind: form.bind.trim() || 'Тодорхойлоогүй',
      description: form.description.trim() || 'Тайлбар оруулаагүй.',
      sellerName: 'demo_current_user',
      sellerStatus: 'unverified_demo',
      createdAt: new Date().toISOString(),
      gradient: 'from-emerald-600/30 to-slate-900',
      images,
    });
    setForm({ game: 'MLBB', title: '', price: '', rank: '', region: '', bind: '', description: '', policyAccepted: false });
    setImages([]);
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-emerald-400" />
          Шинэ зар нэмэх (Demo)
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Бодит орчинд зарууд модераторын хяналтаар орсны дараа нийтэд харагдана.
        </p>
      </div>

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-xl p-3">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Тоглоом</label>
            <select
              value={form.game}
              onChange={(e) => setForm({ ...form, game: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white"
            >
              {GAMES.filter((g) => g !== 'Бүгд').map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Үнэ (₮)</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="250000"
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-3 py-2.5 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Зарын гарчиг</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Жишээ: Mythic 80★ | Collector skin"
            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-3 py-2.5 text-sm text-white"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Ранк / Түвшин</label>
            <input
              type="text"
              value={form.rank}
              onChange={(e) => setForm({ ...form, rank: e.target.value })}
              placeholder="Жишээ: Ascendant 2"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Холболт (Bind)</label>
            <input
              type="text"
              value={form.bind}
              onChange={(e) => setForm({ ...form, bind: e.target.value })}
              placeholder="Жишээ: Clean Email"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Зураг (дээд тал нь 5, зөвхөн локал preview)</label>
          <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-xl p-4 cursor-pointer text-xs text-slate-400 transition">
            <Upload className="w-4 h-4" />
            <span>Зураг сонгох</span>
            <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="hidden" />
          </label>
          {images.length > 0 && (
            <div className="flex gap-2 mt-2 flex-wrap">
              {images.map((src, i) => (
                <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-700">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-0.5 right-0.5 bg-slate-950/80 text-white rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Тайлбар</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Дэлгэрэнгүй мэдээлэл..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-3 py-2.5 text-sm text-white"
          />
        </div>

        <label className="flex items-start gap-2.5 text-[11px] text-slate-400 leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            checked={form.policyAccepted}
            onChange={(e) => setForm({ ...form, policyAccepted: e.target.checked })}
            className="mt-0.5 accent-emerald-500"
          />
          <span>{LEGAL_NOTICE}</span>
        </label>

        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl transition"
        >
          Зар нэмэх (Demo)
        </button>
      </form>
    </div>
  );
}