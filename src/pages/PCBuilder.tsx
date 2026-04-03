import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Zap, HardDrive, Box, Power, Monitor, CheckCircle2, AlertCircle, ShoppingCart, Info } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

export default function PCBuilder() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [selections, setSelections] = useState<Record<string, any>>({
    cpu: null,
    gpu: null,
    ram: null,
    storage: null,
    psu: null,
    case: null,
  });

  const steps = [
    { id: 'cpu', name: 'Processor', icon: Cpu, items: products.filter(p => p.subCategory === 'CPU') },
    { id: 'gpu', name: 'Graphics Card', icon: Zap, items: products.filter(p => p.subCategory === 'GPU') },
    { id: 'ram', name: 'Memory (RAM)', icon: Box, items: products.filter(p => p.subCategory === 'RAM') },
    { id: 'storage', name: 'Storage', icon: HardDrive, iconColor: 'text-blue-400', items: products.filter(p => p.subCategory === 'Storage') },
    { id: 'psu', name: 'Power Supply', icon: Power, items: products.filter(p => p.subCategory === 'PSU') },
    { id: 'case', name: 'PC Case', icon: Monitor, items: products.filter(p => p.subCategory === 'Case') },
  ];

  const [activeStep, setActiveStep] = useState(0);

  const totalPrice = useMemo(() => {
    return Object.values(selections).reduce((sum, item: any) => sum + (item?.price || 0), 0);
  }, [selections]);

  const isComplete = Object.values(selections).every(item => item !== null);

  const handleSelect = (stepId: string, item: any) => {
    setSelections(prev => ({ ...prev, [stepId]: item }));
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Rakit PC <span className="neon-text">Custom</span></h1>
          <p className="text-gray-400">Pilih komponen terbaik untuk performa maksimal sesuai kebutuhan Anda.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Steps & Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-between mb-8 overflow-x-auto pb-4 gap-4">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`flex flex-col items-center min-w-[80px] gap-2 transition-all ${
                    activeStep === index ? 'text-accent-blue' : 'text-gray-500'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                    activeStep === index ? 'border-accent-blue bg-accent-blue/10' : 
                    selections[step.id] ? 'border-green-500 bg-green-500/10' : 'border-white/10'
                  }`}>
                    {selections[step.id] ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <step.icon className="w-6 h-6" />}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest">{step.name}</span>
                </button>
              ))}
            </div>

            {/* Component List */}
            <div className="glass rounded-3xl p-8 min-h-[500px]">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <span className="p-2 bg-accent-blue/20 rounded-lg">
                    {(() => {
                      const Icon = steps[activeStep].icon;
                      return <Icon className="w-6 h-6 text-accent-blue" />;
                    })()}
                  </span>
                  Pilih {steps[activeStep].name}
                </h2>
                <span className="text-sm text-gray-500">Langkah {activeStep + 1} dari {steps.length}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {steps[activeStep].items.map((item: any) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(steps[activeStep].id, item)}
                    className={`p-6 rounded-2xl text-left transition-all border-2 ${
                      selections[steps[activeStep].id]?.id === item.id
                        ? 'border-accent-blue bg-accent-blue/10 shadow-lg shadow-accent-blue/10'
                        : 'border-white/5 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      {selections[steps[activeStep].id]?.id === item.id && (
                        <CheckCircle2 className="w-5 h-5 text-accent-blue" />
                      )}
                    </div>
                    <p className="text-accent-blue font-bold mb-4">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Info className="w-3 h-3" />
                      <span>Kompatibel dengan build Anda</span>
                    </div>
                  </button>
                ))}
                {steps[activeStep].items.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-gray-500">
                    Belum ada produk untuk kategori ini.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="space-y-6">
            <div className="glass rounded-3xl p-8 sticky top-32">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                Ringkasan <span className="neon-text">Build</span>
              </h3>
              
              <div className="space-y-4 mb-8">
                {steps.map(step => (
                  <div key={step.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <step.icon className="w-4 h-4" />
                      <span>{step.name}</span>
                    </div>
                    <span className={`font-medium ${selections[step.id] ? 'text-white' : 'text-gray-600 italic'}`}>
                      {selections[step.id] ? selections[step.id].name : 'Belum dipilih'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 mb-8">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-gray-400 text-sm">Total Estimasi</span>
                  <span className="text-2xl font-bold neon-text">{formatPrice(totalPrice)}</span>
                </div>
                <p className="text-[10px] text-gray-500 text-right italic">*Harga dapat berubah sewaktu-waktu</p>
              </div>

              {isComplete ? (
                <button
                  onClick={() => {
                    // Add all selected items to cart
                    Object.values(selections).forEach(item => {
                      if (item) addToCart(item);
                    });
                    alert('Build ditambahkan ke keranjang!');
                  }}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" /> Tambahkan ke Keranjang
                </button>
              ) : (
                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-500/80 leading-relaxed">
                    Selesaikan semua langkah pemilihan komponen untuk melanjutkan ke keranjang.
                  </p>
                </div>
              )}

              <div className="mt-8 p-4 glass rounded-xl border-accent-blue/20">
                <h4 className="text-xs font-bold uppercase tracking-widest text-accent-blue mb-2">Estimasi Performa</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span>Gaming (4K)</span>
                      <span>85%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-accent-blue w-[85%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span>Productivity</span>
                      <span>90%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-accent-purple w-[90%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
