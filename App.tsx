
import React, { useState, useMemo, useRef } from 'react';
import { Plus, Trash2, Download, Wand2, RefreshCcw, Printer, Image as ImageIcon, Settings, Info, Palette, FileImage, FileText, Phone, Mail } from 'lucide-react';
import { Service, InvoiceSettings } from './types';
import { generateInvoiceContent } from './services/geminiService';
import InvoicePreview from './components/InvoicePreview';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [services, setServices] = useState<Service[]>([
    { id: '1', name: 'تصميم شعار احترافي', qty: 1, price: 500 },
    { id: '2', name: 'برمجة صفحة هبوط', qty: 1, price: 1200 },
  ]);
  
  const [settings, setSettings] = useState<InvoiceSettings>({
    notes: "مدة التنفيذ: 3 أيام من تاريخ الدفع.\nيتم تسليم نموذج أولي ورقي خلال هذه الفترة للتأكيد.",
    phone: "+967 777 111 699",
    email: "m774427746@gmail.com",
    logo: null,
    invoiceNumber: "INV-" + new Date().getFullYear() + "-001",
    theme: {
      primary: '#5A2DCC',
      secondary: '#4B2BC6',
      accent: '#C8A200'
    }
  });

  const [aiLoading, setAiLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [prompt, setPrompt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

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

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings(prev => ({ ...prev, logo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const updateTheme = (key: keyof typeof settings.theme, color: string) => {
    setSettings(prev => ({
      ...prev,
      theme: { ...prev.theme, [key]: color }
    }));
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
      alert("حدث خطأ أثناء محاولة توليد الخدمات.");
    } finally {
      setAiLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const exportAsImage = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await htmlToImage.toPng(previewRef.current, { quality: 1.0, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `invoice-${settings.invoiceNumber}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar - Controls */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-l border-slate-200 p-6 overflow-y-auto no-print scrollbar-hide shadow-xl z-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">صانع الفواتير</h1>
          <div className="bg-slate-100 text-slate-600 p-2 rounded-lg cursor-help hover:bg-slate-200 transition-colors">
            <Info size={18} />
          </div>
        </div>

        {/* Logo & General Settings */}
        <section className="mb-8 space-y-4">
           <div className="flex items-center gap-2 text-slate-700 font-bold text-sm mb-2">
             <Settings size={16} /> الإعدادات العامة
           </div>
           
           <div 
             onClick={() => fileInputRef.current?.click()}
             className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all group"
           >
             <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
             {settings.logo ? (
               <div className="relative group">
                 <img src={settings.logo} alt="Logo" className="h-20 object-contain rounded-lg" />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-opacity">
                    <ImageIcon className="text-white" size={24} />
                 </div>
               </div>
             ) : (
               <>
                 <ImageIcon size={24} className="text-slate-400 group-hover:text-purple-500 mb-2 transition-colors" />
                 <span className="text-xs text-slate-500 text-center font-medium">ارفع شعارك الشخصي</span>
               </>
             )}
           </div>

           <div className="grid grid-cols-1 gap-3">
             <div>
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">رقم الفاتورة</label>
               <input 
                 type="text" 
                 value={settings.invoiceNumber}
                 onChange={(e) => setSettings(prev => ({ ...prev, invoiceNumber: e.target.value }))}
                 className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-200 outline-none transition-all"
               />
             </div>
           </div>
        </section>

        {/* Contact Information Settings */}
        <section className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2 text-slate-700 font-bold text-sm mb-4">
            <Phone size={16} /> معلومات التواصل
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">رقم الهاتف</label>
              <div className="relative">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><Phone size={14} /></span>
                <input 
                  type="text" 
                  value={settings.phone}
                  onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full p-2.5 pr-9 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">البريد الإلكتروني</label>
              <div className="relative">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><Mail size={14} /></span>
                <input 
                  type="email" 
                  value={settings.email}
                  onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full p-2.5 pr-9 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Theme Customization */}
        <section className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2 text-slate-700 font-bold text-sm mb-4">
            <Palette size={16} /> تخصيص الثيم
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">اللون الأساسي</span>
              <input 
                type="color" 
                value={settings.theme.primary} 
                onChange={(e) => updateTheme('primary', e.target.value)}
                className="w-10 h-6 cursor-pointer bg-transparent border-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">اللون الثانوي</span>
              <input 
                type="color" 
                value={settings.theme.secondary} 
                onChange={(e) => updateTheme('secondary', e.target.value)}
                className="w-10 h-6 cursor-pointer bg-transparent border-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">لون الملاحظات</span>
              <input 
                type="color" 
                value={settings.theme.accent} 
                onChange={(e) => updateTheme('accent', e.target.value)}
                className="w-10 h-6 cursor-pointer bg-transparent border-none"
              />
            </div>
          </div>
        </section>

        {/* AI Generator */}
        <section className="mb-8 p-4 bg-purple-50 rounded-xl border border-purple-100">
          <label className="block text-sm font-bold text-purple-800 mb-2 flex items-center gap-2">
            <Wand2 size={16} /> اقتراح ذكي (Gemini)
          </label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="مثال: فاتورة لمحل ورد..."
            className="w-full p-3 text-sm border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none transition-all resize-none h-20 bg-white"
          />
          <button 
            onClick={handleAiSuggest}
            disabled={aiLoading}
            className="w-full mt-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md"
          >
            {aiLoading ? <RefreshCcw className="animate-spin" size={16} /> : <Wand2 size={16} />}
            توليد ذكي
          </button>
        </section>

        {/* Services Editor */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-700 flex items-center gap-2">
               قائمة الخدمات
            </h2>
            <button 
              onClick={addService}
              className="bg-purple-600 text-white p-1.5 rounded-lg hover:bg-purple-700 transition-all shadow-sm"
            >
              <Plus size={18} />
            </button>
          </div>
          
          <div className="space-y-3">
            {services.map((service) => (
              <div key={service.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 group hover:border-purple-200 transition-all">
                <div className="flex justify-between items-start gap-2 mb-2">
                   <input 
                    type="text"
                    value={service.name}
                    onChange={(e) => updateService(service.id, 'name', e.target.value)}
                    placeholder="اسم الخدمة"
                    className="flex-1 bg-transparent border-b border-slate-200 pb-1 text-sm focus:border-purple-500 outline-none transition-colors"
                  />
                  <button onClick={() => removeService(service.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] text-slate-400 mb-1">الكمية</label>
                    <input 
                      type="number"
                      value={service.qty}
                      onChange={(e) => updateService(service.id, 'qty', parseInt(e.target.value) || 0)}
                      className="w-full bg-transparent border-b border-slate-200 text-sm focus:border-purple-500 outline-none"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] text-slate-400 mb-1">السعر</label>
                    <input 
                      type="number"
                      value={service.price}
                      onChange={(e) => updateService(service.id, 'price', parseFloat(e.target.value) || 0)}
                      className="w-full bg-transparent border-b border-slate-200 text-sm focus:border-purple-500 outline-none font-bold"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Notes Editor */}
        <section className="mb-8">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2 mb-2">
            <Info size={16} /> الملاحظات
          </label>
          <textarea 
            value={settings.notes}
            onChange={(e) => setSettings(prev => ({ ...prev, notes: e.target.value }))}
            className="w-full p-3 text-xs border border-slate-200 rounded-lg focus:ring-1 focus:ring-purple-400 outline-none min-h-[80px] bg-slate-50"
          />
        </section>

        {/* Footer Actions */}
        <div className="mt-8 pt-6 border-t border-slate-200 bg-white sticky bottom-0 space-y-3">
            <div className="flex justify-between items-center mb-4 px-2">
                <span className="text-slate-500 font-bold uppercase text-xs">الإجمالي</span>
                <span className="text-2xl font-black text-purple-600">{total.toLocaleString()} رس</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
                <button 
                    onClick={handlePrint}
                    className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white py-3 rounded-xl text-sm font-bold shadow-lg transition-transform active:scale-95"
                >
                    <FileText size={18} /> PDF
                </button>
                <button 
                    onClick={exportAsImage}
                    disabled={exporting}
                    className="flex items-center justify-center gap-2 bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50 py-3 rounded-xl text-sm font-bold shadow-md transition-transform active:scale-95 disabled:opacity-50"
                >
                    {exporting ? <RefreshCcw className="animate-spin" size={18} /> : <FileImage size={18} />} صورة PNG
                </button>
            </div>
        </div>
      </div>

      {/* Main Content - Preview */}
      <div className="flex-1 overflow-y-auto p-4 md:p-12 flex justify-center bg-slate-100 scrollbar-hide">
        <div className="w-full max-w-[800px]" ref={previewRef}>
           <InvoicePreview services={services} total={total} settings={settings} />
        </div>
      </div>
    </div>
  );
};

export default App;
