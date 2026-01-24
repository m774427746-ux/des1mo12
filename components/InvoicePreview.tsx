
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
      className="invoice-paper bg-white w-full mx-auto p-12 flex flex-col justify-between" 
      dir="rtl" 
      id="invoice-capture"
      style={{ borderTop: `12px solid ${theme.primary}` }}
    >
      <div>
        {/* Header */}
        <div className="flex justify-between items-start mb-16">
          <div className="text-right">
            <h1 className="text-6xl font-black tracking-tighter" style={{ color: theme.primary }}>
              التسعيرة
            </h1>
            <div className="flex flex-col gap-1 mt-3">
               <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">
                 الرقم المرجعي: {settings.invoiceNumber}
               </p>
               <p className="text-slate-300 text-xs font-medium">
                 تاريخ الإصدار: {new Date().toLocaleDateString('ar-SA')}
               </p>
            </div>
          </div>
          
          <div 
            className="w-32 h-32 rounded-[2rem] flex items-center justify-center text-white shadow-2xl overflow-hidden transform rotate-3"
            style={{ backgroundColor: theme.primary, boxShadow: `0 20px 40px -15px ${theme.primary}44` }}
          >
            {settings.logo ? (
              <img src={settings.logo} alt="Logo" className="w-full h-full object-contain p-2 bg-white/10" />
            ) : (
              <span className="text-6xl font-black">P</span>
            )}
          </div>
        </div>

        {/* Table Head */}
        <div 
          className="rounded-2xl overflow-hidden mb-6 grid grid-cols-12 px-8 py-6 shadow-xl"
          style={{ backgroundColor: theme.secondary }}
        >
          <div className="col-span-6 text-white font-black text-xl">الخدمة / الوصف</div>
          <div className="col-span-3 text-white font-black text-xl text-center">الكمية</div>
          <div className="col-span-3 text-white font-black text-xl text-left">الإجمالي</div>
        </div>

        {/* Table Rows */}
        <div className="space-y-4">
          {services.map((item) => (
            <div 
              key={item.id} 
              className="rounded-2xl grid grid-cols-12 px-8 py-5 transition-all shadow-sm border border-slate-50"
              style={{ backgroundColor: theme.primary }}
            >
              <div className="col-span-6 text-white text-lg font-bold truncate">
                {item.name || 'خدمة غير مسمى'}
              </div>
              <div className="col-span-3 text-white text-lg text-center font-medium opacity-80">
                {item.qty}
              </div>
              <div className="col-span-3 text-white text-lg text-left font-black tracking-tighter">
                {(item.price * item.qty).toLocaleString()} <span className="text-xs font-normal opacity-60">رس</span>
              </div>
            </div>
          ))}
          {services.length === 0 && (
            <div className="text-center py-16 text-slate-300 border-4 border-dashed border-slate-50 rounded-3xl">
              <p className="text-xl font-bold">يرجى إضافة خدمات لعرضها هنا</p>
            </div>
          )}
        </div>

        {/* Total Card */}
        <div className="mt-16 flex justify-center">
          <div 
            className="rounded-[3rem] w-80 p-10 shadow-2xl transform hover:scale-105 transition-transform border-[6px] border-white"
            style={{ 
                backgroundColor: theme.primary, 
                boxShadow: `0 30px 60px -12px ${theme.primary}55` 
            }}
          >
            <p className="text-white text-center text-xs font-black uppercase tracking-[0.2em] mb-3 opacity-60">إجمالي المبلغ المطلوب</p>
            <p className="text-white text-center text-5xl font-black leading-none">
                {total.toLocaleString()} 
                <span className="text-xl font-bold mr-2 opacity-80 uppercase">رس</span>
            </p>
          </div>
        </div>

        {/* Notes Section */}
        {settings.notes && (
          <div className="mt-24 text-right max-w-xl mr-auto">
            <h3 
              className="font-black text-xl mb-4 flex items-center gap-3 justify-end"
              style={{ color: theme.accent }}
            >
              <span className="w-8 h-1 rounded-full opacity-50" style={{ backgroundColor: theme.accent }}></span> 
              ملاحظات إضافية
            </h3>
            <div 
              className="text-sm leading-loose font-bold whitespace-pre-wrap opacity-90 p-6 rounded-2xl border-r-4"
              style={{ 
                color: theme.accent, 
                backgroundColor: `${theme.accent}08`,
                borderColor: theme.accent
              }}
            >
              {settings.notes}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-24 pt-12">
        <div className="border-t-2 border-slate-100 flex justify-between items-center py-8 px-6">
          <div 
            className="flex items-center gap-4 font-black text-base"
            style={{ color: theme.primary }}
          >
            <span className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-50 shadow-inner">📞</span>
            <span>{settings.phone}</span>
          </div>
          <div 
            className="flex items-center gap-4 font-black text-base"
            style={{ color: theme.primary }}
          >
            <span className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-50 shadow-inner">✉️</span>
            <span>{settings.email}</span>
          </div>
        </div>
        <div className="text-center mt-4">
            <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">شكراً لثقتكم بنا - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
