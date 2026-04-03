import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useFlashSale } from '../context/FlashSaleContext';
import { Plus, Edit2, Trash2, ShieldAlert, Zap, Clock, Percent } from 'lucide-react';
import { Product } from '../context/CartContext';

export default function Admin() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { config: flashSaleConfig, updateConfig: updateFlashSaleConfig } = useFlashSale();
  
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({});

  const [activeTab, setActiveTab] = useState<'products' | 'flashsale'>('products');

  const handleEdit = (product: Product) => {
    setIsEditing(product.id);
    setFormData(product);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Yakin ingin menghapus produk ini?')) {
      deleteProduct(id);
    }
  };

  const handleSave = () => {
    if (isEditing === 'new') {
      const newProduct = {
        ...formData,
        id: `prod-${Date.now()}`,
        specs: formData.specs || {},
      } as Product;
      addProduct(newProduct);
    } else if (isEditing) {
      updateProduct(isEditing, formData);
    }
    setIsEditing(null);
    setFormData({});
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="flex items-center gap-3 mb-8">
        <ShieldAlert className="w-8 h-8 text-accent-purple" />
        <h1 className="text-3xl font-bold">Admin <span className="neon-text">Dashboard</span></h1>
      </div>

      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => setActiveTab('products')}
          className={`px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'products' ? 'bg-accent-blue text-white' : 'glass text-gray-400 hover:text-white'}`}
        >
          Manajemen Produk
        </button>
        <button 
          onClick={() => setActiveTab('flashsale')}
          className={`px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'flashsale' ? 'bg-accent-purple text-white' : 'glass text-gray-400 hover:text-white'}`}
        >
          Pengaturan Flash Sale
        </button>
      </div>

      {activeTab === 'products' ? (
        <div className="glass rounded-3xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold">Daftar Produk</h2>
            <button 
              onClick={() => { setIsEditing('new'); setFormData({ category: 'component' }); }}
              className="btn-primary flex items-center gap-2 py-2 px-4 text-sm"
            >
              <Plus className="w-4 h-4" /> Tambah Produk
            </button>
          </div>

          {isEditing && (
            <div className="mb-8 p-6 bg-white/5 border border-accent-blue/30 rounded-2xl">
              <h3 className="font-bold mb-4">{isEditing === 'new' ? 'Tambah Produk Baru' : 'Edit Produk'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input 
                  type="text" placeholder="Nama Produk" 
                  value={formData.name || ''} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-sm focus:border-accent-blue outline-none"
                />
                <input 
                  type="number" placeholder="Harga" 
                  value={formData.price || ''} 
                  onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-sm focus:border-accent-blue outline-none"
                />
                <select 
                  value={formData.category || 'component'} 
                  onChange={e => setFormData({...formData, category: e.target.value as any})}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-sm focus:border-accent-blue outline-none"
                >
                  <option value="prebuilt">Prebuilt PC</option>
                  <option value="component">Komponen</option>
                  <option value="peripheral">Periferal</option>
                </select>
                <input 
                  type="text" placeholder="Sub Kategori (ex: CPU, GPU, Mouse)" 
                  value={formData.subCategory || ''} 
                  onChange={e => setFormData({...formData, subCategory: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-sm focus:border-accent-blue outline-none"
                />
                <input 
                  type="text" placeholder="URL Gambar" 
                  value={formData.image || ''} 
                  onChange={e => setFormData({...formData, image: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-sm focus:border-accent-blue outline-none md:col-span-2"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <button onClick={() => setIsEditing(null)} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold transition-colors">Batal</button>
                <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-accent-blue hover:bg-accent-purple text-white text-sm font-bold transition-colors">Simpan</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-sm">
                  <th className="pb-4 font-medium">Produk</th>
                  <th className="pb-4 font-medium">Kategori</th>
                  <th className="pb-4 font-medium">Harga</th>
                  <th className="pb-4 font-medium">Stok</th>
                  <th className="pb-4 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {products.map(product => (
                  <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" referrerPolicy="no-referrer" />
                      <span className="font-bold">{product.name}</span>
                    </td>
                    <td className="py-4 text-gray-400">{product.subCategory}</td>
                    <td className="py-4 font-medium">{formatPrice(product.price)}</td>
                    <td className="py-4">{product.stock}</td>
                    <td className="py-4 text-right">
                      <button onClick={() => handleEdit(product)} className="p-2 text-accent-blue hover:bg-accent-blue/20 rounded transition-colors mr-2">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-2 text-red-500 hover:bg-red-500/20 rounded transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="glass rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-bold">Pengaturan Flash Sale</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div>
                  <h3 className="font-bold">Status Flash Sale</h3>
                  <p className="text-sm text-gray-400">Aktifkan untuk menampilkan di halaman utama</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={flashSaleConfig.isActive}
                    onChange={(e) => updateFlashSaleConfig({ isActive: e.target.checked })}
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-blue"></div>
                </label>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-accent-blue" />
                  <h3 className="font-bold">Waktu Berakhir</h3>
                </div>
                <input 
                  type="datetime-local" 
                  value={new Date(flashSaleConfig.endTime).toISOString().slice(0, 16)}
                  onChange={(e) => updateFlashSaleConfig({ endTime: new Date(e.target.value).toISOString() })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-blue outline-none"
                />
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Percent className="w-4 h-4 text-accent-purple" />
                  <h3 className="font-bold">Diskon Global (%)</h3>
                </div>
                <input 
                  type="number" 
                  min="1" max="99"
                  value={flashSaleConfig.discountPercentage}
                  onChange={(e) => updateFlashSaleConfig({ discountPercentage: Number(e.target.value) })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-blue outline-none"
                />
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="font-bold mb-4">Pilih Produk Flash Sale</h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {products.map(product => (
                  <label key={product.id} className="flex items-center gap-3 p-3 bg-black/30 rounded-lg cursor-pointer hover:bg-black/50 transition-colors">
                    <input 
                      type="checkbox"
                      checked={flashSaleConfig.productIds.includes(product.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          updateFlashSaleConfig({ productIds: [...flashSaleConfig.productIds, product.id] });
                        } else {
                          updateFlashSaleConfig({ productIds: flashSaleConfig.productIds.filter(id => id !== product.id) });
                        }
                      }}
                      className="w-4 h-4 rounded border-gray-600 text-accent-blue focus:ring-accent-blue bg-gray-700"
                    />
                    <img src={product.image} alt={product.name} className="w-8 h-8 rounded object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{product.name}</p>
                      <p className="text-xs text-gray-400">{formatPrice(product.price)}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
