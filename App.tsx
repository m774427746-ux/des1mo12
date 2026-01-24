
import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Trash2, Download, Wand2, RefreshCcw, Printer, Phone, Mail } from 'lucide-react';
import { Service, InvoiceData } from './types';
import { generateInvoiceContent } from './services/geminiService';
import InvoicePreview from './components/InvoicePreview';

const App: React.FC = () => {
  const [services, setServices] = useState<Service[]>([
    { id: '1', name: 'تصميم شعار احترافي', qty: 1, price: 500 },
    { id: '2', name: 'برمجة صفحة هبوط', qty: 1, price: 1200 },
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [showPreview, setShowPreview] = useState(true);

  const total = useMemo(() => 
    services.reduce((acc, curr) => acc + (curr.qty * curr.price), 0),
  [services]);

  const addService = () => {
    const newService: Service = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      qty: 1,
      price: 0
    };
    setServices([...services, newService]);
  };

  const removeService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  const updateService = (id: string, field: keyof Service, value: string | number) => {
    setServices(services.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleAiSuggest = async () => {
    if (!prompt.trim()) return;
    setAiLoading(true);
    try {
      const suggested = await generateInvoiceContent(prompt);
      const formatted = suggested.map((s: any) => ({
        ...s,
        id: Math.random().toString(36).substr(2, 9)
      }));
      setServices(formatted);
      setPrompt('');
    } catch (error) {
      console.error("AI Error:", error);
      alert("حدث خطأ أثناء محاولة توليد الخدمات. يرجى المحاولة لاحقاً.");
    } finally {
      setAiLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar - Controls */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-l border-slate-200 p-6 overflow-y-auto no-print">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-slate-800">صانع الفواتير</h1>
          <div className="bg-[#5A2DCC] text-white p-2 rounded-lg">
            <Printer size={20} className="cursor-pointer" onClick={handlePrint} />
          </div>
        </div>

        {/* AI Generator */}
        <div className="mb-8 p-4 bg-purple-50 rounded-xl border border-purple-100">
          <label className="block text-sm font-semibold text-purple-800 mb-2 flex items-center gap-2">
            <Wand2 size={16} /> مساعد الذكاء الاصطناعي
          </label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="مثال: فاتورة لموقع تجارة إلكترونية يشمل التصميم والبرمجة..."
            className="w-full p-3 text-sm border border-purple-200 rounded-lg focus:ring-2 focus:ring-[#5A2DCC] focus:border-transparent outline-none transition-all resize-none h-24"
          />
          <button 
            onClick={handleAiSuggest}
            disabled={aiLoading}
            className="w-full mt-3 bg-[#5A2DCC] hover:bg-[#4B2BC6] disabled:bg-purple-300 text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            {aiLoading ? <RefreshCcw className="animate-spin" size={16} /> : <Wand2 size={16} />}
            توليد ذكي للخدمات
          </button>
        </div>

        {/* Services Editor */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-700">قائمة الخدمات</h2>
            <button 
              onClick={addService}
              className="text-[#5A2DCC] hover:bg-purple-50 p-1 rounded-md transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
          
          <div className="space-y-3">
            {services.map((service) => (
              <div key={service.id} className="p-3 border border-slate-200 rounded-lg bg-slate-50 relative group">
                <button 
                  onClick={() => removeService(service.id)}
                  className="absolute -top-2 -left-2 bg-red-100 text-red-500 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={14} />
                </button>
                <input 
                  type="text"
                  value={service.name}
                  onChange={(e) => updateService(service.id, 'name', e.target.value)}
                  placeholder="اسم الخدمة"
                  className="w-full bg-transparent border-b border-slate-300 mb-2 pb-1 text-sm focus:border-[#5A2DCC] outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 block">الكمية</label>
                    <input 
                      type="number"
                      value={service.qty}
                      onChange={(e) => updateService(service.id, 'qty', parseInt(e.target.value) || 0)}
                      className="w-full bg-transparent border-b border-slate-300 text-sm focus:border-[#5A2DCC] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 block">السعر</label>
                    <input 
                      type="number"
                      value={service.price}
                      onChange={(e) => updateService(service.id, 'price', parseFloat(e.target.value) || 0)}
                      className="w-full bg-transparent border-b border-slate-300 text-sm focus:border-[#5A2DCC] outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200">
            <div className="flex justify-between items-center mb-4">
                <span className="text-slate-500 font-medium">المجموع الإجمالي:</span>
                <span className="text-xl font-bold text-[#5A2DCC]">{total.toLocaleString()} رس</span>
            </div>
            <button 
                onClick={handlePrint}
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-black text-white py-3 rounded-xl font-bold transition-colors"
            >
                <Download size={18} /> تحميل كملف PDF
            </button>
        </div>
      </div>

      {/* Main Content - Preview */}
      <div className="flex-1 overflow-y-auto p-4 md:p-12 flex justify-center bg-slate-100">
        <div className="w-full max-w-[800px]">
           <InvoicePreview services={services} total={total} />
        </div>
      </div>
    </div>
  );
};

export default App;
