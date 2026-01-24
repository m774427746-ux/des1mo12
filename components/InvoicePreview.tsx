
import React from 'react';
import { Service, InvoiceSettings } from '../types';

interface Props {
  services: Service[];
  total: number;
  settings: InvoiceSettings;
}

const InvoicePreview: React.FC<Props> = ({ services, total, settings }) => {
  const { theme } = settings;

  return (
    <div 
      className="invoice-paper bg-white w-full mx-auto p-8 md:p-16 flex flex-col justify-between relative shadow-2xl overflow-hidden text-slate-900 border border-slate-100" 
      dir="rtl" 
      id="invoice-capture"
    >
      {/* Decorative Top Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-l from-transparent via-slate-200 to-transparent opacity-50"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* 1. Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12 md:mb-16">
          <div className="flex flex-col gap-1">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none" style={{ color: theme.primary }}>
              فاتورة
            </h1>
            <div className="flex flex-col gap-1 mr-1">
              <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">
                مطالبة مالية رسمية
              </span>
              <span className="w-12 h-0.5 rounded-full" style={{ backgroundColor: theme.accent }}></span>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 self-end md:self-start">
            {settings.logo ? (
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden shadow-sm p-2 bg-slate-50 border border-slate-100">
                <img src={settings.logo} alt="Logo" className="w-full h-full object-contain" />
              </div>
            ) : (
              <div 
                className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-white text-2xl md:text-3xl font-black shadow-lg"
                style={{ backgroundColor: theme.primary }}
              >
                {settings.invoiceNumber.charAt(0)}
              </div>
            )}
            <div className="text-right flex flex-col items-end">
              <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">REFERENCE NO.</span>
              <span className="text-sm font-black tabular-nums tracking-wider text-slate-700 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">{settings.invoiceNumber}</span>
            </div>
          </div>
        </header>

        {/* 2. Unified Info Bar */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-12">
          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100/50 flex flex-col justify-center">
             <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">إصدار الفاتورة / ISSUED ON</span>
             <p className="text-sm font-black text-slate-800">
               {new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}
             </p>
          </div>
          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100/50">
             <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">موجه إلى / BILLING TO</span>
             <p className="text-sm font-black text-slate-800">السادة / عميلنا العزيز</p>
          </div>
        </section>

        {/* 3. Modern Table Design */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-4 px-4 text-slate-400 font-black text-[9px] uppercase tracking-widest">الوصف / Description</th>
                <th className="py-4 px-4 text-slate-400 font-black text-[9px] text-center uppercase tracking-widest">الكمية</th>
                <th className="py-4 px-4 text-slate-400 font-black text-[9px] text-left uppercase tracking-widest">الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              {services.map((item) => (
                <tr key={item.id} className="group border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                  <td className="py-6 px-4">
                    <h4 className="text-slate-800 text-sm md:text-base font-black font-alt leading-none">{item.name || 'خدمة احترافية'}</h4>
                    <span className="text-[8px] text-slate-300 font-bold uppercase tracking-tighter block mt-2">Verified Professional Service</span>
                  </td>
                  <td className="py-6 px-4 text-center">
                    <span className="text-slate-500 font-bold tabular-nums text-sm md:text-base">{item.qty}</span>
                  </td>
                  <td className="py-6 px-4 text-left">
                    <span className="text-slate-900 font-black tabular-nums text-base md:text-lg">{(item.price * item.qty).toLocaleString()}</span>
                    <span className="text-[8px] font-bold text-slate-400 mr-1 uppercase">sar</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4. Total & Notes */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mt-16">
          <div className="w-full md:max-w-[50%]">
            <h4 className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 flex items-center gap-2">
              <span className="w-4 h-px bg-slate-200"></span> الشروط والملاحظات
            </h4>
            <div className="text-[11px] md:text-[12px] leading-relaxed font-bold text-slate-500 whitespace-pre-wrap font-alt p-6 bg-slate-50/40 rounded-3xl border border-slate-100/50 border-r-4" style={{ borderRightColor: theme.primary }}>
              {settings.notes}
            </div>
          </div>

          <div className="w-full md:max-w-[280px]">
            <div 
              className="p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col items-center justify-center border-2 border-white"
              style={{ 
                backgroundColor: theme.primary,
                boxShadow: `0 30px 60px -15px ${theme.primary}40`
              }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-12 translate-x-12"></div>
              <p className="text-white/40 text-[8px] font-black uppercase tracking-[0.5em] mb-4 relative z-10">Total Amount Due</p>
              <div className="flex items-baseline gap-2 relative z-10">
                <span className="text-white text-4xl md:text-5xl font-black tabular-nums tracking-tighter">
                  {total.toLocaleString()}
                </span>
                <span className="text-white/70 text-[10px] font-black uppercase tracking-widest">ريال</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Minimalist Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-100">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 px-2">
            <div className="flex gap-12">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-100 text-slate-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[7px] text-slate-300 font-black uppercase tracking-widest mb-0.5">Contact</span>
                  <span className="font-black text-slate-700 text-[10px] tabular-nums">{settings.phone}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 border-r border-slate-50 pr-12">
                <div className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-100 text-slate-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[7px] text-slate-300 font-black uppercase tracking-widest mb-0.5">Email</span>
                  <span className="font-black text-slate-700 text-[10px]">{settings.email}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 py-2 px-5 bg-slate-900 rounded-2xl shadow-lg shadow-slate-200 border border-slate-800">
               <div className="flex flex-col items-start border-l border-slate-700 pl-4">
                  <span className="text-[7px] text-slate-500 font-black uppercase tracking-[0.2em] mb-0.5">Verification</span>
                  <p className="text-[9px] text-white font-black tracking-widest uppercase">وثيقة معتمدة تقنياً</p>
               </div>
               <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
               </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default InvoicePreview;
