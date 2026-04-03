import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, ShoppingCart, Layers } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function ECatalog() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  
  // Rotate products every few seconds
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Get featured products for catalog
  const catalogProducts = products.slice(0, 8); // Take first 8 products for catalog

  useEffect(() => {
    if (catalogProducts.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % catalogProducts.length);
    }, 5000); // Rotate every 5 seconds
    return () => clearInterval(timer);
  }, [catalogProducts.length]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % catalogProducts.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + catalogProducts.length) % catalogProducts.length);
  };

  if (catalogProducts.length === 0) return null;

  // Calculate visible items for desktop (show 4 at a time)
  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      visible.push(catalogProducts[(currentIndex + i) % catalogProducts.length]);
    }
    return visible;
  };

  return (
    <section className="py-16 relative overflow-hidden bg-white/2">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-accent-blue/20 rounded-xl flex items-center justify-center">
              <Layers className="w-6 h-6 text-accent-blue" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">E-Catalog <span className="neon-text">Eksklusif</span></h2>
              <p className="text-gray-400 text-sm mt-1">Jelajahi koleksi produk premium kami</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button 
                onClick={prevSlide}
                className="w-10 h-10 bg-white/5 hover:bg-accent-blue/20 rounded-full flex items-center justify-center text-white border border-white/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextSlide}
                className="w-10 h-10 bg-white/5 hover:bg-accent-blue/20 rounded-full flex items-center justify-center text-white border border-white/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <Link to="/products" className="text-sm font-bold text-accent-blue hover:text-white transition-colors flex items-center gap-1 ml-4">
              Lihat Semua <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Desktop Carousel View */}
        <div className="hidden md:grid grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {getVisibleProducts().map((product, idx) => (
              <motion.div
                key={`${product.id}-${idx}`}
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <CatalogCard product={product} onAdd={() => addToCart(product)} formatPrice={formatPrice} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Mobile Carousel View */}
        <div className="md:hidden relative">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <CatalogCard 
                  product={catalogProducts[currentIndex]} 
                  onAdd={() => addToCart(catalogProducts[currentIndex])} 
                  formatPrice={formatPrice} 
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function CatalogCard({ product, onAdd, formatPrice }: { product: any, onAdd: () => void, formatPrice: (p: number) => string }) {
  return (
    <div className="glass bg-white/5 border border-white/10 rounded-2xl p-5 relative group hover:border-accent-blue/50 transition-all h-full flex flex-col">
      <Link to={`/product/${product.id}`} className="block relative aspect-square rounded-xl overflow-hidden mb-5 bg-black/20">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <span className="text-xs font-bold text-white bg-accent-blue/80 px-2 py-1 rounded backdrop-blur-md">
            {product.subCategory}
          </span>
        </div>
      </Link>

      <div className="space-y-3 flex-grow flex flex-col">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-base line-clamp-2 hover:text-accent-blue transition-colors">{product.name}</h3>
        </Link>
        
        <div className="mt-auto pt-2">
          <p className="text-xl font-bold text-white">{formatPrice(product.price)}</p>
        </div>

        <button 
          onClick={onAdd}
          className="w-full mt-4 py-2.5 bg-white/5 hover:bg-accent-blue text-white text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 border border-white/10 group-hover:border-accent-blue"
        >
          <ShoppingCart className="w-4 h-4" /> Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}
