import { MessageCircle, Instagram, Youtube, Send, Hash } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingActions() {
  const socials = [
    { icon: MessageCircle, color: 'bg-green-500', label: 'WhatsApp', href: 'https://wa.me/123456789' },
    { icon: Hash, color: 'bg-indigo-600', label: 'Discord', href: 'https://discord.gg/nexus' },
    { icon: Instagram, color: 'bg-pink-600', label: 'Instagram', href: 'https://instagram.com/nexus' },
    { icon: Youtube, color: 'bg-red-600', label: 'YouTube', href: 'https://youtube.com/nexus' },
    { icon: Send, color: 'bg-blue-500', label: 'Telegram', href: 'https://t.me/nexus' },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col space-y-4">
      {socials.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.1, x: -5 }}
          className={`${social.color} p-3 rounded-full shadow-lg text-white group relative`}
        >
          <social.icon className="w-6 h-6" />
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2 py-1 bg-gray-900 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
            {social.label}
          </span>
        </motion.a>
      ))}
    </div>
  );
}
