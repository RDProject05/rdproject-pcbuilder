import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Cpu, Headphones, MousePointer2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useFlashSale } from '../context/FlashSaleContext';
import ProductCard from '../components/ProductCard';
import FlashSale from '../components/FlashSale';
import ECatalog from '../components/ECatalog';

export default function Home() {
  const { products } = useProducts();
  const { config: flashSaleConfig } = useFlashSale();
  const featuredPCs = products.filter(p => p.category === 'prebuilt').slice(0, 3);

  const isFlashSaleActive = flashSaleConfig.isActive && new Date() < new Date(flashSaleConfig.endTime);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#050505]/80 to-[#050505] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2000" 
            alt="Gaming Setup" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="container mx-auto px-4 z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              NEXUS <span className="neon-text">COMPUTECH</span>
              <br />
              Performa Tanpa Kompromi
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Solusi komputasi premium untuk gaming, kreatifitas, dan produktivitas profesional. 
              Rakit PC impianmu atau pilih koleksi prebuilt terbaik kami.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary flex items-center gap-2">
                Belanja Sekarang <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/pc-builder" className="btn-secondary">
                Rakit PC Custom
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Flash Sale Section (Conditionally Rendered based on Admin Settings) */}
      {isFlashSaleActive && <FlashSale />}

      {/* E-Catalog Section */}
      <ECatalog />

      {/* Stats/USP */}
      <section className="py-20 bg-white/2">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Performa Maksimal', desc: 'Hanya menggunakan komponen grade tertinggi.' },
              { icon: Shield, title: 'Garansi Terpercaya', desc: 'Layanan purna jual premium dan garansi resmi.' },
              { icon: Cpu, title: 'Rakit Profesional', desc: 'Manajemen kabel rapi dan pengujian stress-test.' },
            ].map((usp, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-2xl border-white/5"
              >
                <div className="w-12 h-12 bg-accent-blue/20 rounded-lg flex items-center justify-center mb-6">
                  <usp.icon className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">{usp.title}</h3>
                <p className="text-gray-400">{usp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">PC Prebuilt <span className="neon-text">Unggulan</span></h2>
              <p className="text-gray-400">Siap pakai dengan performa yang sudah teruji.</p>
            </div>
            <Link to="/products?category=prebuilt" className="text-accent-blue hover:underline flex items-center gap-2">
              Lihat Semua <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPCs.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-white/2">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Jelajahi <span className="neon-text">Kategori</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Desktop PC', icon: Cpu, path: '/products?category=prebuilt' },
              { name: 'Komponen', icon: Zap, path: '/products?category=component' },
              { name: 'Periferal', icon: Headphones, path: '/products?category=peripheral' },
              { name: 'Custom Build', icon: MousePointer2, path: '/pc-builder' },
            ].map((cat, i) => (
              <Link
                key={i}
                to={cat.path}
                className="glass p-10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:neon-border transition-all group"
              >
                <cat.icon className="w-10 h-10 text-gray-400 group-hover:text-accent-blue transition-colors" />
                <span className="font-bold text-lg">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">Apa Kata <span className="neon-text">Mereka?</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Andi Wijaya', role: 'Pro Gamer', text: 'NEXUS Zenith Ultra benar-benar gila performanya. FPS stabil di 4K!' },
              { name: 'Santi Putri', role: 'Video Editor', text: 'Layanan rakit PC-nya sangat rapi. Konsultasinya juga sangat membantu.' },
              { name: 'Budi Santoso', role: 'Tech Enthusiast', text: 'Toko komputer paling terpercaya dengan stok hardware terbaru.' },
            ].map((t, i) => (
              <div key={i} className="glass p-8 rounded-2xl italic text-gray-300 relative">
                <Star className="w-8 h-8 text-accent-purple/20 absolute top-4 right-4" />
                <p className="mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-accent-blue to-accent-purple" />
                  <div>
                    <p className="font-bold text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent-blue/5 blur-3xl rounded-full -translate-y-1/2" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold mb-8">Siap Membangun <span className="neon-text">PC Impianmu?</span></h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Tim ahli kami siap membantu Anda memilih spesifikasi terbaik sesuai kebutuhan dan budget Anda.
          </p>
          <div className="flex justify-center gap-6">
            <Link to="/contact" className="btn-primary">Hubungi Kami</Link>
            <Link to="/pc-builder" className="btn-secondary">Mulai Rakit PC</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
