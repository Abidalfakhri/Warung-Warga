export const KOMPLEK = '[Nama Komplek]'

export const categories = ['Makanan', 'Minuman', 'Jajanan', 'Kerajinan']

export const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

export const waLink = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

export const initial = (name) => name.split(' ').pop().charAt(0).toUpperCase()

export const orderMessage = (seller, product, size, qty) =>
  `Halo ${seller.name}, saya mau pesan ${qty} ${product.name} (${size.toLowerCase()}) dari Warung Warga. Terima kasih.`

export const videos = [
  { id: 'qris', title: 'Cara membuat QRIS', desc: 'Terima pembayaran digital dari pembeli', dur: '', yt: '' },
  { id: 'foto', title: 'Foto produk untuk sosmed', desc: 'Cahaya, sudut, dan cara mengunggah', dur: '', yt: '' },
  { id: 'harga', title: 'Menentukan harga', desc: 'Hitung modal agar untung tidak tergerus', dur: '', yt: '' },
  { id: 'catat', title: 'Pencatatan sederhana', desc: 'Catat pemasukan dan pengeluaran harian', dur: '', yt: '' },
  { id: 'wab', title: 'WhatsApp Business', desc: 'Profil usaha, katalog, dan balasan cepat', dur: '', yt: '' }
]
