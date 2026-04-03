import { Link } from 'react-router-dom';
import { Cpu, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="p-2 bg-linear-to-br from-accent-blue to-accent-purple rounded-lg">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tighter">
                NEXUS <span className="neon-text">COMPUTECH</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Penyedia solusi hardware komputer premium di Indonesia. Kami menghadirkan performa terbaik untuk setiap kebutuhan komputasi Anda.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-2 glass rounded-lg hover:text-accent-blue transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/products" className="hover:text-accent-blue transition-colors">Semua Produk</Link></li>
              <li><Link to="/pc-builder" className="hover:text-accent-blue transition-colors">Rakit PC Custom</Link></li>
              <li><Link to="/about" className="hover:text-accent-blue transition-colors">Tentang Kami</Link></li>
              <li><Link to="/contact" className="hover:text-accent-blue transition-colors">Kontak</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-6">Kategori</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/products?category=prebuilt" className="hover:text-accent-blue transition-colors">Desktop PC</Link></li>
              <li><Link to="/products?category=component" className="hover:text-accent-blue transition-colors">Komponen Hardware</Link></li>
              <li><Link to="/products?category=peripheral" className="hover:text-accent-blue transition-colors">Periferal Gaming</Link></li>
              <li><Link to="/products" className="hover:text-accent-blue transition-colors">Aksesoris</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent-blue" />
                <span>Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-blue" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-blue" />
                <span>info@nexuscomputech.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 NEXUS COMPUTECH. Seluruh hak cipta dilindungi undang-undang.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
