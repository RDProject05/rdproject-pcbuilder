import { Product } from '../context/CartContext';

export const PRODUCTS: Product[] = [
  {
    id: 'pb-1',
    name: 'NEXUS Zenith Ultra',
    category: 'prebuilt',
    subCategory: 'Gaming PC',
    price: 45999000,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800',
    description: 'PC Gaming kasta tertinggi untuk performa 4K tanpa kompromi.',
    brand: 'NEXUS',
    stock: 5,
    specs: {
      CPU: 'Intel Core i9-14900K',
      GPU: 'NVIDIA RTX 4090 24GB',
      RAM: '64GB DDR5 6000MHz',
      Storage: '2TB NVMe Gen5 SSD',
      PSU: '1200W 80+ Platinum'
    },
    performance: { gaming: 100, productivity: 98 }
  },
  {
    id: 'pb-2',
    name: 'NEXUS Horizon Pro',
    category: 'prebuilt',
    subCategory: 'Workstation',
    price: 28499000,
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800',
    description: 'Keseimbangan sempurna antara gaming dan produktivitas profesional.',
    brand: 'NEXUS',
    stock: 8,
    specs: {
      CPU: 'AMD Ryzen 9 7950X',
      GPU: 'NVIDIA RTX 4080 Super 16GB',
      RAM: '32GB DDR5 5600MHz',
      Storage: '1TB NVMe Gen4 SSD',
      PSU: '850W 80+ Gold'
    },
    performance: { gaming: 92, productivity: 100 }
  },
  {
    id: 'comp-1',
    name: 'Intel Core i7-14700K',
    category: 'component',
    subCategory: 'CPU',
    price: 6850000,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800',
    description: 'Prosesor generasi ke-14 dengan 20 core untuk performa luar biasa.',
    brand: 'Intel',
    stock: 15,
    specs: {
      Cores: '20 (8P + 12E)',
      Threads: '28',
      'Base Clock': '3.4 GHz',
      'Boost Clock': '5.6 GHz'
    }
  },
  {
    id: 'comp-2',
    name: 'ASUS ROG Strix RTX 4070 Ti Super',
    category: 'component',
    subCategory: 'GPU',
    price: 16450000,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800',
    description: 'Kartu grafis premium dengan pendinginan terbaik di kelasnya.',
    brand: 'ASUS',
    stock: 10,
    specs: {
      VRAM: '16GB GDDR6X',
      'CUDA Cores': '8448',
      'Interface': 'PCIe 4.0'
    }
  },
  {
    id: 'ram-1',
    name: 'Corsair Vengeance 32GB DDR5',
    category: 'component',
    subCategory: 'RAM',
    price: 1850000,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800',
    description: 'Memori DDR5 berkecepatan tinggi untuk performa sistem maksimal.',
    brand: 'Corsair',
    stock: 20,
    specs: {
      Capacity: '32GB (2x16GB)',
      Speed: '6000MHz',
      Type: 'DDR5'
    }
  },
  {
    id: 'ram-2',
    name: 'G.Skill Trident Z5 32GB DDR5',
    category: 'component',
    subCategory: 'RAM',
    price: 2450000,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800',
    description: 'Memori premium dengan RGB memukau dan timing ketat.',
    brand: 'G.Skill',
    stock: 12,
    specs: {
      Capacity: '32GB (2x16GB)',
      Speed: '6400MHz',
      Type: 'DDR5'
    }
  },
  {
    id: 'ssd-1',
    name: 'Samsung 990 Pro 1TB',
    category: 'component',
    subCategory: 'Storage',
    price: 1950000,
    image: 'https://images.unsplash.com/photo-1597849159530-58064e427e5e?auto=format&fit=crop&q=80&w=800',
    description: 'NVMe SSD PCIe 4.0 tercepat untuk loading game instan.',
    brand: 'Samsung',
    stock: 30,
    specs: {
      Capacity: '1TB',
      Interface: 'PCIe Gen 4.0 x4',
      'Read Speed': '7450 MB/s'
    }
  },
  {
    id: 'psu-1',
    name: 'Corsair RM850e 850W',
    category: 'component',
    subCategory: 'PSU',
    price: 1750000,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=800',
    description: 'Power supply full modular dengan sertifikasi 80+ Gold.',
    brand: 'Corsair',
    stock: 15,
    specs: {
      Wattage: '850W',
      Efficiency: '80+ Gold',
      Modular: 'Full'
    }
  },
  {
    id: 'case-1',
    name: 'Lian Li O11 Dynamic EVO',
    category: 'component',
    subCategory: 'Case',
    price: 2650000,
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=800',
    description: 'Casing PC premium dengan panel kaca tempered ganda.',
    brand: 'Lian Li',
    stock: 8,
    specs: {
      'Form Factor': 'Mid Tower',
      'Motherboard Support': 'E-ATX, ATX, M-ATX, ITX',
      Materials: 'Aluminum, Tempered Glass'
    }
  },
  {
    id: 'per-1',
    name: 'Logitech G Pro X Superlight 2',
    category: 'peripheral',
    subCategory: 'Mouse',
    price: 2299000,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
    description: 'Mouse gaming nirkabel teringan dan tercepat dari Logitech.',
    brand: 'Logitech',
    stock: 25,
    specs: {
      Weight: '60g',
      Sensor: 'HERO 2',
      'Max DPI': '32000'
    }
  }
];

