import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;
  const styles = {
    success: 'bg-emerald-500 text-slate-950',
    warning: 'bg-amber-400 text-slate-950',
    info: 'bg-slate-800 text-white border border-slate-700',
  };
  const Icon = toast.type === 'warning' ? AlertTriangle : toast.type === 'info' ? Info : CheckCircle2;

  return (
    <div
      role="status"
      className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-sm font-semibold ${styles[toast.type] || styles.success}`}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span>{toast.message}</span>
    </div>
  );
}
