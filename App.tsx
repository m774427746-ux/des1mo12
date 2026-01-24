
import React, { useState, useMemo, useRef } from 'react';
import { Plus, Trash2, Download, Wand2, RefreshCcw, Printer, Image as ImageIcon, Settings, Info, Palette, FileImage, FileText, Phone, Mail, RotateCcw, Hash, LayoutGrid, CheckCircle } from 'lucide-react';
import { Service, InvoiceSettings } from './types';
import { generateInvoiceContent } from './services/geminiService';
import InvoicePreview from './components/InvoicePreview';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [services, setServices] = useState<Service[]>([
    { id: '1', name: 'تصميم هوية بصرية متكاملة', qty: 1, price: 2500 },
    { id: '2', name: 'تطوير متجر إلكتروني احترافي', qty: 1, price: 4500 },
  ]);
  
  const defaultTheme = {
    primary: '#1e293b', 
    secondary: '#334155', 
    accent: '#f59e0b' 
  };

  const [settings, setSettings] = useState<InvoiceSettings>({
    notes: "• الأسعار تشمل الدعم الفني لمدة 30 يوم.\n• الدفع يتم عبر التحويل البنكي المباشر.\n• صلاحية العرض 7 أيام من تاريخه.",
    phone: "+966 50 000 0000",
    email: "contact@business.com",
    logo: null,
    invoiceNumber: "INV-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000),
    theme: { ...defaultTheme }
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

  const resetTheme = () => {
    setSettings(prev => ({ ...prev, theme: { ...defaultTheme } }));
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
      alert("فشل في استرداد البيانات.");
    } finally {
      setAiLoading(false);
    }
  };

  const exportAsImage = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      await new Promise(r => setTimeout(r, 200));
      const dataUrl = await htmlToImage.toPng(previewRef.current, { 
        quality: 1.0, 
        pixelRatio: 4,
        backgroundColor: '#ffffff'
      });
      const link = document.createElement('a');
      link.download = `فاتورة-${settings.invoiceNumber}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-main">
      {/* Sidebar Controls */}
      <aside className="w-full md:w-80 lg:w-[420px] bg-white border-l border-slate-200 p-6 md:p-8 md:overflow-y-auto no-print scrollbar-hide z-20 flex flex-col gap-8 shadow-sm">
        <header className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">التسعير الذكي</h1>
            <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">Business Studio V1.0</p>
          </div>
          <button onClick={resetTheme} className="text-slate-300 hover:text-slate-900 transition-colors bg-slate-50 p-2 rounded-xl">
            <RotateCcw size={18} />
          </button>
        </header>

        {/* Identity Section */}
        <section className="space-y-6 bg-slate-50/50 p-6 rounded-[2rem] border border-slate-100">
           <div className="grid grid-cols-2 gap-4">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square border-2 border-dashed border-slate-200 rounded-[1.5rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition-all group bg-white shadow-sm overflow-hidden"
              >
                <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
                {settings.logo ? (
                  <img src={settings.logo} alt="Logo" className="w-full h-full object-contain p-4" />
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <ImageIcon size={20} className="text-slate-300 group-hover:text-indigo-500" />
                    <span className="text-[8px] text-slate-400 font-black uppercase">Logo</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-3">
                 <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
                    <label className="text-[7px] font-black text-slate-400 uppercase block mb-1">Brand Color</label>
                    <input type="color" value={settings.theme.primary} onChange={(e) => updateTheme('primary', e.target.value)} className="w-full h-8 cursor-pointer bg-transparent border-none rounded-lg" />
                 </div>
                 <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
                    <label className="text-[7px] font-black text-slate-400 uppercase block mb-1">Accent Color</label>
                    <input type="color" value={settings.theme.accent} onChange={(e) => updateTheme('accent', e.target.value)} className="w-full h-8 cursor-pointer bg-transparent border-none rounded-lg" />
                 </div>
              </div>
           </div>

           <div className="space-y-3">
             <div className="flex flex-col">
               <label className="text-[8px] font-black text-slate-400 uppercase mb-2 mr-2">رقم المرجع / Reference</label>
               <input type="text" value={settings.invoiceNumber} onChange={(e) => setSettings(prev => ({ ...prev, invoiceNumber: e.target.value }))} className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-700 outline-none focus:border-indigo-500 transition-colors" />
             </div>
             <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Phone size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                  <input type="text" value={settings.phone} onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))} placeholder="رقم الهاتف" className="w-full pl-3 pr-8 py-3 bg-white border border-slate-200 rounded-xl text-[11px] font-bold outline-none focus:border-indigo-500" />
                </div>
                <div className="relative">
                  <Mail size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                  <input type="email" value={settings.email} onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))} placeholder="البريد" className="w-full pl-3 pr-8 py-3 bg-white border border-slate-200 rounded-xl text-[11px] font-bold outline-none focus:border-indigo-500" />
                </div>
             </div>
           </div>
        </section>

        {/* AI Generator */}
        <section className="p-6 bg-slate-900 rounded-[2rem] space-y-4 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <label className="flex items-center gap-2 text-white font-black text-[9px] uppercase tracking-widest mb-3">
              <Wand2 size={14} className="text-indigo-400" /> اقتراح المحتوى بالذكاء الاصطناعي
            </label>
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="مثال: فاتورة تصميم تطبيق جوال..." className="w-full p-4 text-[11px] bg-white/5 border border-white/10 rounded-2xl text-white outline-none resize-none h-20 font-bold placeholder:text-slate-600 focus:border-white/30 transition-all" />
            <button onClick={handleAiSuggest} disabled={aiLoading} className="w-full mt-3 bg-white text-slate-900 py-3.5 rounded-xl text-[10px] font-black flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg hover:bg-slate-50">
              {aiLoading ? <RefreshCcw className="animate-spin" size={14} /> : <Wand2 size={14} />}
              توليد البنود آلياً
            </button>
          </div>
        </section>

        {/* Services List */}
        <section className="flex-1 space-y-5">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-slate-900 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
              <LayoutGrid size={14} className="text-indigo-500" />
              قائمة الخدمات
            </h3>
            <button onClick={addService} className="bg-slate-900 text-white p-2 rounded-xl hover:scale-110 active:scale-90 transition-all shadow-md">
              <Plus size={18} />
            </button>
          </div>
          
          <div className="space-y-4 max-h-[300px] md:max-h-none overflow-y-auto pr-1 scrollbar-hide">
            {services.map((service) => (
              <div key={service.id} className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm relative group hover:shadow-md transition-all border-r-4" style={{ borderRightColor: settings.theme.primary }}>
                <button onClick={() => removeService(service.id)} className="absolute left-3 top-3 text-slate-200 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                  <Trash2 size={14} />
                </button>
                <input type="text" value={service.name} onChange={(e) => updateService(service.id, 'name', e.target.value)} className="w-full bg-transparent text-xs font-black text-slate-800 border-b border-slate-50 mb-3 outline-none" placeholder="اسم الخدمة" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <label className="text-[7px] font-black text-slate-400 block uppercase mb-1">الكمية</label>
                    <input type="number" value={service.qty} onChange={(e) => updateService(service.id, 'qty', parseInt(e.target.value) || 0)} className="bg-transparent w-full text-center font-bold text-xs tabular-nums outline-none" />
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <label className="text-[7px] font-black text-slate-400 block uppercase mb-1">السعر</label>
                    <input type="number" value={service.price} onChange={(e) => updateService(service.id, 'price', parseFloat(e.target.value) || 0)} className="bg-transparent w-full text-center font-black text-indigo-600 text-xs tabular-nums outline-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Global Actions */}
        <footer className="pt-6 border-t border-slate-100 space-y-4 bg-white">
            <div className="flex flex-col items-center mb-4">
                <span className="text-slate-300 font-black text-[9px] uppercase tracking-[0.3em] mb-1">Final Valuation</span>
                <span className="text-3xl font-black text-slate-900 tabular-nums tracking-tighter">
                  {total.toLocaleString()} 
                  <span className="text-[10px] text-indigo-600 uppercase ml-1 tracking-widest font-bold">SAR</span>
                </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => window.print()} className="bg-slate-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black active:scale-95 transition-all shadow-xl">
                  <Printer size={16} /> طباعة
              </button>
              <button onClick={exportAsImage} disabled={exporting} className="bg-white border-2 border-slate-100 text-slate-600 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all hover:border-slate-900 hover:text-slate-900">
                  {exporting ? <RefreshCcw className="animate-spin" size={16} /> : <FileImage size={16} />} صورة
              </button>
            </div>
        </footer>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-12 lg:p-20 flex justify-center bg-slate-50/50 scrollbar-hide">
        <div className="w-full max-w-[850px] mb-20 transform scale-[0.9] md:scale-100 origin-top" ref={previewRef}>
           <InvoicePreview services={services} total={total} settings={settings} />
        </div>
      </main>
    </div>
  );
};

export default App;
