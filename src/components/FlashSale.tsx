import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Timer, Zap, ShoppingCart } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useFlashSale } from '../context/FlashSaleContext';
import { Link } from 'react-router-dom';
import { Product } from '../context/CartContext';

export default function FlashSale() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { config } = useFlashSale();
  const [flashProducts, setFlashProducts] = useState<Product[]>([]);
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    // Filter products based on FlashSaleContext config
    if (config.productIds.length > 0) {
      const selectedProducts = products.filter(p => config.productIds.includes(p.id));
      setFlashProducts(selectedProducts);
    } else {
      // Fallback if no products selected but flash sale is active
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      setFlashProducts(shuffled.slice(0, 4));
    }
  }, [products, config.productIds]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(config.endTime) - +new Date();
      let timeLeft = { h: 0, m: 0, s: 0 };

      if (difference > 0) {
        timeLeft = {
          h: Math.floor((difference / (1000 * 60 * 60))),
          m: Math.floor((difference / 1000 / 60) % 60),
          s: Math.floor((difference / 1000) % 60)
        };
      }
      return timeLeft;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [config.endTime]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatTime = (val: number) => val.toString().padStart(2, '0');

  if (flashProducts.length === 0) return null;

  return (
    <section className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-r from-accent-blue/20 via-[#050505] to-accent-purple/20 opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)]">
              <Zap className="w-5 h-5 fill-current" />
              <span>FLASH SALE</span>
            </div>
            <div className="flex items-center gap-2 text-xl font-mono font-bold">
              <span className="text-gray-400 text-sm font-sans mr-2">Berakhir dalam:</span>
              <div className="bg-white/10 px-2 py-1 rounded">{formatTime(timeLeft.h)}</div>:
              <div className="bg-white/10 px-2 py-1 rounded">{formatTime(timeLeft.m)}</div>:
              <div className="bg-white/10 px-2 py-1 rounded text-accent-blue">{formatTime(timeLeft.s)}</div>
            </div>
          </div>
          <Link to="/products" className="text-sm font-bold text-accent-blue hover:text-accent-purple transition-colors">
            Lihat Semua Promo &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {flashProducts.map((product, idx) => {
            const discount = config.discountPercentage;
            const discountedPrice = product.price * (1 - discount / 100);
            const soldPercentage = Math.floor(Math.random() * 60) + 30; // Random 30-90% sold

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-accent-blue/50 transition-all group flex flex-col"
              >
                <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden block">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -{discount}%
                  </div>
                </Link>
                
                <div className="p-4 flex flex-col flex-grow">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-bold text-sm mb-1 line-clamp-2 group-hover:text-accent-blue transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="mt-auto pt-2">
                    <p className="text-lg font-bold text-white mb-1">{formatPrice(discountedPrice)}</p>
                    <p className="text-xs text-gray-500 line-through mb-3">{formatPrice(product.price)}</p>
                    
                    <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-1">
                      <div 
                        className="absolute top-0 left-0 h-full bg-linear-to-r from-red-500 to-orange-500"
                        style={{ width: `${soldPercentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-400 font-medium">Terjual {soldPercentage}%</span>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart({ ...product, price: discountedPrice });
                        }}
                        className="p-1.5 bg-accent-blue/20 text-accent-blue rounded hover:bg-accent-blue hover:text-white transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
