import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';

export default function ProductList() {
  const { products } = useProducts();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState(100000000); // Max price
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    { id: 'all', name: 'Semua Produk' },
    { id: 'prebuilt', name: 'Desktop PC' },
    { id: 'component', name: 'Komponen' },
    { id: 'peripheral', name: 'Periferal' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div className="glass p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-accent-blue" />
              <h2 className="font-bold text-lg">Filter</h2>
            </div>

            {/* Search */}
            <div className="mb-8">
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Cari</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari produk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-blue transition-colors"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-8">
              <label className="text-xs font-bold text-gray-500 uppercase mb-3 block">Kategori</label>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedCategory === cat.id 
                        ? 'bg-accent-blue/20 text-accent-blue font-bold' 
                        : 'text-gray-400 hover:bg-white/5'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <label className="text-xs font-bold text-gray-500 uppercase mb-3 block">
                Harga Maks: Rp {(priceRange / 1000000).toFixed(0)} Juta
              </label>
              <input
                type="range"
                min="1000000"
                max="100000000"
                step="1000000"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-accent-blue"
              />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-3xl font-bold">
              {categories.find(c => c.id === selectedCategory)?.name}
              <span className="text-sm font-normal text-gray-500 ml-4">
                ({filteredProducts.length} Produk)
              </span>
            </h1>
            
            <div className="flex items-center gap-4">
              <div className="relative group">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white/5 border border-white/10 rounded-lg py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-accent-blue transition-colors cursor-pointer"
                >
                  <option value="newest">Terbaru</option>
                  <option value="price-low">Harga Terendah</option>
                  <option value="price-high">Harga Tertinggi</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24 glass rounded-3xl">
              <SlidersHorizontal className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400">Produk tidak ditemukan</h3>
              <p className="text-gray-600">Coba ubah filter atau kata kunci pencarian Anda.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
