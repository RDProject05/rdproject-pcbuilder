import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, MessageCircle, ArrowLeft, ShieldCheck, Truck, RotateCcw, Star } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-40 text-center">
        <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>
        <button onClick={() => navigate('/products')} className="mt-4 text-accent-blue">Kembali ke Produk</button>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl overflow-hidden aspect-square"
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Product Info */}
        <div className="space-y-8">
          <div>
            <span className="text-accent-blue font-bold uppercase tracking-widest text-sm mb-2 block">
              {product.brand} | {product.subCategory}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-white mb-6">{formatPrice(product.price)}</p>
            <p className="text-gray-400 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          {/* Performance Indicators */}
          {product.performance && (
            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-4 rounded-2xl border-accent-blue/20">
                <p className="text-xs text-gray-500 uppercase font-bold mb-2">Gaming Performance</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold neon-text">{product.performance.gaming}%</span>
                  <span className="text-[10px] text-gray-600 mb-1">Ultra Settings</span>
                </div>
              </div>
              <div className="glass p-4 rounded-2xl border-accent-purple/20">
                <p className="text-xs text-gray-500 uppercase font-bold mb-2">Productivity</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-accent-purple">{product.performance.productivity}%</span>
                  <span className="text-[10px] text-gray-600 mb-1">Rendering/Editing</span>
                </div>
              </div>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => addToCart(product)}
              className="btn-primary flex-1 min-w-[200px] flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" /> Tambah ke Keranjang
            </button>
            <button className="btn-secondary flex-1 min-w-[200px] flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" /> Konsultasi Ahli
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="w-6 h-6 text-accent-blue" />
              <span className="text-[10px] font-bold uppercase text-gray-500">Garansi Resmi</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="w-6 h-6 text-accent-blue" />
              <span className="text-[10px] font-bold uppercase text-gray-500">Pengiriman Aman</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw className="w-6 h-6 text-accent-blue" />
              <span className="text-[10px] font-bold uppercase text-gray-500">7 Hari Retur</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold mb-12">Spesifikasi <span className="neon-text">Teknis</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(product.specs).map(([key, value], i) => (
            <div key={i} className="glass p-6 rounded-2xl flex justify-between items-center">
              <span className="text-gray-400 font-medium">{key}</span>
              <span className="font-bold text-white">{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section>
        <h2 className="text-3xl font-bold mb-12">Produk <span className="neon-text">Terkait</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
