import { motion } from 'motion/react';
import { CheckCircle2, ArrowLeft, CreditCard, MapPin, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Checkout() {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handlePayment = (e: any) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="pt-40 pb-24 container mx-auto px-4 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass p-16 rounded-3xl max-w-2xl mx-auto"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Pembayaran Berhasil!</h1>
          <p className="text-gray-400 mb-2">Terima kasih telah berbelanja di NEXUS COMPUTECH.</p>
          <p className="text-sm text-gray-500">Pesanan Anda sedang kami proses. Anda akan dialihkan ke beranda...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <Link to="/cart" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Keranjang
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Info */}
          <section className="glass p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <MapPin className="w-6 h-6 text-accent-blue" /> Informasi Pengiriman
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Nama Lengkap</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Nomor Telepon</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue" placeholder="08123456789" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Alamat Lengkap</label>
                <textarea rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue resize-none" placeholder="Jl. Merdeka No. 123, Jakarta Pusat"></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Kota</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue" placeholder="Jakarta" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Kode Pos</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue" placeholder="12345" />
              </div>
            </form>
          </section>

          {/* Payment Method */}
          <section className="glass p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <CreditCard className="w-6 h-6 text-accent-blue" /> Metode Pembayaran
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Transfer Bank', 'Kartu Kredit', 'E-Wallet'].map((method, i) => (
                <button 
                  key={i}
                  className={`p-6 rounded-2xl border-2 transition-all text-center ${
                    i === 0 ? 'border-accent-blue bg-accent-blue/10' : 'border-white/5 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <span className="font-bold">{method}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside>
          <div className="glass p-8 rounded-3xl sticky top-32">
            <h2 className="text-xl font-bold mb-6">Konfirmasi Pesanan</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Total Belanja</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Biaya Layanan</span>
                <span>Rp 5.000</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Biaya Pengiriman</span>
                <span className="text-green-500 font-bold">GRATIS</span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                <span className="font-bold">Total Bayar</span>
                <span className="text-2xl font-bold neon-text">{formatPrice(cartTotal + 5000)}</span>
              </div>
            </div>
            
            <button 
              onClick={handlePayment}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <Truck className="w-5 h-5" /> Bayar Sekarang
            </button>
            
            <p className="mt-6 text-[10px] text-gray-500 text-center leading-relaxed">
              Dengan menekan tombol di atas, Anda menyetujui Syarat & Ketentuan yang berlaku di NEXUS COMPUTECH.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
