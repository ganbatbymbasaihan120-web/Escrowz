import React from 'react';
import { HelpCircle, ShieldAlert, Scale, Lock } from 'lucide-react';
import { LEGAL_NOTICE } from '../../lib/constants';

export default function HelpCenter() {
  const sections = [
    {
      icon: Lock,
      title: 'Гүйлгээний дүрэм (Production зорилт)',
      body: 'Зөвхөн зөвшөөрөгдсөн төлбөрийн систем (QPay / банкны API) төлбөрийг баталгаажуулсны дараа захиалга идэвхжинэ. Хэрэглэгчийн хөтчөөс төлөв өөрчлөх боломжгүй.',
    },
    {
      icon: Scale,
      title: 'Маргаан шийдвэрлэх журам',
      body: 'Хэрэв аккаунтын мэдээлэл зөрсөн эсвэл шилжүүлэг саатвал захиалга дотроо Dispute нээж, админ баг баримтыг хянан шийдвэрлэнэ.',
    },
    {
      icon: ShieldAlert,
      title: 'Эрх зүйн ба тоглоом хөгжүүлэгчийн бодлого',
      body: LEGAL_NOTICE,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-emerald-400" />
        <h2 className="text-xl font-bold">Тусламж &amp; Дүрэм</h2>
      </div>
      <div className="grid gap-4">
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                <Icon className="w-4 h-4 text-emerald-400" />
                {s.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}