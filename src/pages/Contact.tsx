import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Hubungi <span className="neon-text">Kami</span></h1>
          <p className="text-gray-400">Ada pertanyaan? Tim ahli kami siap membantu Anda.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl space-y-8">
              <h2 className="text-2xl font-bold mb-6">Informasi Kontak</h2>
              
              <div className="flex items-start gap-6">
                <div className="p-4 bg-accent-blue/10 rounded-2xl">
                  <Mail className="w-6 h-6 text-accent-blue" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Email</p>
                  <p className="text-lg font-medium">support@nexuscomputech.id</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-accent-purple/10 rounded-2xl">
                  <Phone className="w-6 h-6 text-accent-purple" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Telepon / WA</p>
                  <p className="text-lg font-medium">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-accent-blue/10 rounded-2xl">
                  <MapPin className="w-6 h-6 text-accent-blue" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Alamat Workshop</p>
                  <p className="text-lg font-medium">Jl. Teknologi No. 404, Jakarta Selatan, Indonesia</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="glass p-8 rounded-3xl">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-accent-blue" /> Jam Operasional
              </h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Senin - Jumat</span>
                  <span className="text-white font-medium">09:00 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sabtu</span>
                  <span className="text-white font-medium">10:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Minggu</span>
                  <span className="text-red-400 font-medium">Tutup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-10 rounded-3xl"
          >
            <h2 className="text-2xl font-bold mb-8">Kirim Pesan</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Lengkap</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Subjek</label>
                <input 
                  type="text" 
                  placeholder="Konsultasi Rakit PC"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Pesan</label>
                <textarea 
                  rows={5}
                  placeholder="Tuliskan kebutuhan Anda di sini..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-accent-blue transition-colors resize-none"
                ></textarea>
              </div>
              <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
                Kirim Sekarang <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
