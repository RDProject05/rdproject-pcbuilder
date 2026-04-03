import { motion } from 'motion/react';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import { Product, useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import React from 'react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass rounded-2xl overflow-hidden group border-white/5 hover:border-accent-blue/30 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <Link
            to={`/product/${product.id}`}
            className="p-3 bg-white text-black rounded-full hover:bg-accent-blue hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="p-3 bg-accent-blue text-white rounded-full hover:bg-accent-purple transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        {product.performance && (
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-2 py-1 bg-accent-blue/80 backdrop-blur-md text-[10px] font-bold rounded uppercase">
              Gaming {product.performance.gaming}%
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs text-accent-blue font-bold uppercase tracking-wider">
            {product.subCategory}
          </span>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-bold">4.9</span>
          </div>
        </div>
        <h3 className="text-lg font-bold mb-2 line-clamp-1 group-hover:neon-text transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-white">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="text-xs font-bold text-accent-blue hover:text-accent-purple transition-colors uppercase tracking-widest"
          >
            + Keranjang
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
