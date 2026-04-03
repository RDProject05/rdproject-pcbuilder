import { motion } from 'motion/react';
import { Shield, Users, Target, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <section className="container mx-auto px-4 mb-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-8"
          >
            Membangun Masa Depan <span className="neon-text">Komputasi</span>
          </motion.h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            NEXUS COMPUTECH berdiri dengan satu visi: menghadirkan performa komputasi tanpa kompromi bagi setiap individu di Indonesia. 
            Dari gamer kompetitif hingga profesional kreatif, kami percaya bahwa hardware terbaik adalah kunci untuk membuka potensi tak terbatas.
          </p>
        </div>
      </section>

      <section className="bg-white/2 py-24 mb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="glass aspect-video rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Workshop" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Cerita <span className="neon-text">Kami</span></h2>
              <p className="text-gray-400 leading-relaxed">
                Dimulai dari sebuah workshop kecil di Jakarta, NEXUS COMPUTECH tumbuh menjadi destinasi utama bagi para antusias teknologi. 
                Kami bukan sekadar menjual komponen; kami merakit pengalaman. Setiap PC yang keluar dari workshop kami telah melewati 
                serangkaian pengujian ketat dan manajemen kabel yang presisi.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent-blue/20 rounded-lg">
                    <Shield className="w-5 h-5 text-accent-blue" />
                  </div>
                  <span className="font-bold">Kualitas Terjamin</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent-purple/20 rounded-lg">
                    <Users className="w-5 h-5 text-accent-purple" />
                  </div>
                  <span className="font-bold">Komunitas Aktif</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: 'Visi Kami', desc: 'Menjadi standar emas dalam industri perakitan PC di Asia Tenggara.' },
            { icon: Award, title: 'Misi Kami', desc: 'Memberikan edukasi hardware yang tepat dan produk berkualitas tinggi dengan layanan purna jual terbaik.' },
            { icon: Shield, title: 'Nilai Kami', desc: 'Integritas, Inovasi, dan Kepuasan Pelanggan adalah pondasi utama setiap langkah kami.' },
          ].map((item, i) => (
            <div key={i} className="glass p-10 rounded-3xl text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-8 h-8 text-accent-blue" />
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
