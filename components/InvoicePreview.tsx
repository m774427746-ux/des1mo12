
import React from 'react';
import { Service } from '../types';

interface Props {
  services: Service[];
  total: number;
}

const InvoicePreview: React.FC<Props> = ({ services, total }) => {
  return (
    <div className="invoice-paper bg-white w-full mx-auto p-12 flex flex-col justify-between" dir="rtl">
      <div>
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div className="text-right">
            <h1 className="text-5xl font-black text-[#5A2DCC]">التسعيرة</h1>
            <p className="text-slate-400 mt-2 text-sm font-medium">الرقم: INV-2024-001</p>
          </div>
          <div className="w-24 h-24 bg-[#5A2DCC] rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-lg shadow-purple-200">
            P
          </div>
        </div>

        {/* Table Head */}
        <div className="bg-[#4B2BC6] rounded-xl overflow-hidden mb-4 grid grid-cols-12 px-6 py-4 shadow-md">
          <div className="col-span-6 text-white font-bold text-lg">الخدمة</div>
          <div className="col-span-3 text-white font-bold text-lg text-center">الكمية</div>
          <div className="col-span-3 text-white font-bold text-lg text-left">السعر</div>
        </div>

        {/* Table Rows */}
        <div className="space-y-3">
          {services.map((item) => (
            <div key={item.id} className="bg-[#5A2DCC] rounded-lg grid grid-cols-12 px-6 py-3 transition-transform hover:scale-[1.01]">
              <div className="col-span-6 text-white text-base font-medium truncate">{item.name || 'خدمة جديدة'}</div>
              <div className="col-span-3 text-white text-base text-center">{item.qty}</div>
              <div className="col-span-3 text-white text-base text-left font-semibold">{(item.price * item.qty).toLocaleString()} رس</div>
            </div>
          ))}
        </div>

        {/* Total Card */}
        <div className="mt-12 flex justify-center">
          <div className="bg-[#5A2DCC] rounded-[20px] w-64 p-6 shadow-xl shadow-purple-100 transform rotate-[-1deg]">
            <p className="text-white text-center text-sm font-medium mb-1 opacity-80">السعر الإجمالي</p>
            <p className="text-white text-center text-3xl font-black">{total.toLocaleString()} رس</p>
          </div>
        </div>

        {/* Notes Section */}
        <div className="mt-16 text-right">
          <h3 className="text-[#C8A200] font-bold mb-2">ملاحظات هامة:</h3>
          <p className="text-[#C8A200] text-sm leading-relaxed opacity-90">
            مدة التنفيذ: 3 أيام من تاريخ الدفع.<br />
            يتم تسليم نموذج أولي ورقي خلال هذه الفترة للتأكيد.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-8">
        <div className="border-t-2 border-slate-100 flex justify-between items-center py-4 px-2">
          <div className="flex items-center gap-2 text-[#5A2DCC] font-bold text-sm">
            <span>📞</span>
            <span>+967 777 111 699</span>
          </div>
          <div className="flex items-center gap-2 text-[#5A2DCC] font-bold text-sm">
            <span>✉️</span>
            <span>m774427746@gmail.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
