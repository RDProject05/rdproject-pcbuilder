import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, cartTotal, updateQuantity, removeFromCart, cartCount } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (cartCount === 0) {
    return (
      <div className="pt-40 pb-24 container mx-auto px-4 text-center">
        <div className="glass p-16 rounded-3xl max-w-2xl mx-auto">
          <ShoppingBag className="w-20 h-20 text-gray-700 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Keranjang Anda Kosong</h1>
          <p className="text-gray-400 mb-10">Sepertinya Anda belum menambahkan produk apapun ke keranjang.</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            Mulai Belanja <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <h1 className="text-4xl font-bold mb-12">Keranjang <span className="neon-text">Belanja</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-xs text-accent-blue uppercase font-bold mb-2">{item.subCategory}</p>
                <p className="text-white font-bold">{formatPrice(item.price)}</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center glass rounded-lg border-white/10">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:text-accent-blue transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:text-accent-blue transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <aside>
          <div className="glass p-8 rounded-3xl sticky top-32">
            <h2 className="text-xl font-bold mb-6">Ringkasan Pesanan</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Pengiriman</span>
                <span className="text-green-500 font-bold">GRATIS</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Pajak (PPN 11%)</span>
                <span>Termasuk</span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                <span className="font-bold">Total</span>
                <span className="text-2xl font-bold neon-text">{formatPrice(cartTotal)}</span>
              </div>
            </div>
            
            <Link to="/checkout" className="w-full btn-primary flex items-center justify-center gap-2">
              <CreditCard className="w-5 h-5" /> Lanjut ke Pembayaran
            </Link>
            
            <div className="mt-6 flex items-center justify-center gap-4 opacity-50 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Visa_2021.svg" alt="Visa" className="h-4" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
