export const perks = [
  'Pendaftaran gratis tanpa syarat legalitas',
  'Tanpa komisi, hasil penjualan kembali ke penjual',
  'Pembeli tidak perlu membuat akun'
]

export const problems = [
  {
    title: 'Belum terjangkau platform besar',
    condition: 'GoFood dan Shopee mensyaratkan legalitas dan kemampuan mengelola akun, sedangkan banyak usaha rumahan belum siap.',
    solution: 'Pendaftaran gratis tanpa syarat legalitas. Pesanan lewat WhatsApp yang sudah dikenal warga.'
  },
  {
    title: 'Biaya memberatkan',
    condition: 'Potongan komisi yang besar menggerus untung usaha kecil.',
    solution: 'Tanpa komisi. Seluruh hasil penjualan kembali ke penjual.'
  },
  {
    title: 'Sulit bersaing',
    condition: 'Di platform besar, usaha kecil tenggelam di antara brand dan restoran yang punya iklan.',
    solution: 'Semua penjual tampil setara, lengkap dengan profil dan cerita masing-masing.'
  },
  {
    title: 'Usaha belum siap',
    condition: 'Penjual belum terbiasa membuat QRIS, memotret produk untuk sosmed, menentukan harga, dan mencatat untung-rugi.',
    solution: 'Video edukasi di YouTube yang bisa ditonton kapan saja.'
  }
]

export const components = [
  {
    title: 'Video edukasi di YouTube',
    text: 'Pelatihan tatap muka diganti video singkat yang bisa ditonton kapan saja dan diputar ulang.',
    to: '/video',
    cta: 'Tonton video edukasi'
  },
  {
    title: 'Website etalase bersama',
    text: 'Profil dan cerita tiap penjual, katalog produk, halaman program, dan formulir pendaftaran. Dirancang untuk tampilan HP.',
    to: '/etalase',
    cta: 'Buka etalase'
  },
  {
    title: 'Pemesanan lewat WhatsApp',
    text: 'Tombol pesan membuka WhatsApp dengan pesan yang sudah terisi. Tidak ada keranjang, pembayaran, atau komisi di website.',
    to: '/etalase',
    cta: 'Coba pesan dari etalase'
  }
]

export const buyerSteps = [
  ['Buka etalase', 'Lihat daftar penjual di komplek dan saring berdasarkan kategori.'],
  ['Pilih penjual', 'Baca cerita penjual dan lihat produknya. Mau bertanya dulu? Tekan Chat via WhatsApp.'],
  ['Pilih produk', 'Lihat foto, harga, dan deskripsi, lalu pilih kemasan dan jumlah.'],
  ['Pesan via WhatsApp', 'WhatsApp terbuka dengan pesan yang sudah terisi. Tinggal kirim.'],
  ['Sepakati pesanan', 'Harga akhir, pengambilan atau pengantaran, dan pembayaran disepakati langsung dengan penjual.']
]

export const sellerSteps = [
  ['Baca program', 'Lihat manfaat program, topik video, dan ajakan bergabung.'],
  ['Isi formulir pendaftaran', 'Nama, nomor WhatsApp, nama usaha, blok dan nomor rumah, jenis produk, dan cerita singkat.'],
  ['Dihubungi pengelola', 'Pengelola menghubungi lewat WhatsApp dan membantu menyusun profil, cerita, dan produk.'],
  ['Tonton video edukasi', 'Belajar membuat QRIS, memotret produk untuk sosmed, menentukan harga, mencatat, dan memakai WhatsApp Business.'],
  ['Setujui profil', 'Profil baru tayang di etalase setelah kamu setuju.'],
  ['Terima pesanan', 'Pesanan masuk ke WhatsApp kamu. Balas, sepakati, dan catat penjualannya.']
]

export const roles = [
  { id: 'buyer', label: 'Pembeli', steps: buyerSteps, to: '/etalase', cta: 'Lihat etalase' },
  { id: 'seller', label: 'Penjual', steps: sellerSteps, to: '/daftar', cta: 'Daftar jadi penjual' }
]

export const compareRows = [
  ['Syarat bergabung', 'Legalitas dan kemampuan mengelola akun', 'Gratis, tanpa syarat legalitas'],
  ['Biaya', 'Potongan komisi', 'Tanpa komisi'],
  ['Tampilan penjual', 'Tenggelam di antara brand yang beriklan', 'Semua penjual tampil setara'],
  ['Pendampingan', 'Tidak menjadi fokus', 'Video edukasi dan pengelola yang membantu menyusun profil'],
  ['Cakupan', 'Luas', 'Satu komplek, mudah diukur']
]

export const principles = [
  ['Persetujuan', 'Foto, cerita, dan nomor WhatsApp penjual hanya ditampilkan setelah penjual setuju, termasuk bila penjual tampil di video.'],
  ['Privasi data', 'Data pendaftaran hanya dipakai untuk keperluan program dan tidak dibagikan ke pihak lain.'],
  ['Transparansi', 'Tanpa komisi dan tanpa iklan berbayar. Semua penjual tampil dengan ukuran dan posisi yang setara.'],
  ['Tanggung jawab', 'Pengelola tidak memperjualbelikan data, tidak membuat klaim kualitas produk di luar yang disampaikan penjual, dan memakai musik serta gambar milik sendiri atau berlisensi pada video.'],
  ['Keadilan', 'Pendaftaran terbuka bagi semua usaha mikro di komplek tanpa syarat yang memberatkan.']
]

export const faqs = [
  ['Apakah penjual harus punya izin usaha?', 'Tidak. Pendaftaran gratis dan tanpa syarat legalitas.'],
  ['Apakah ada komisi atau biaya?', 'Tidak ada. Seluruh hasil penjualan kembali ke penjual.'],
  ['Bagaimana cara membayar?', 'Website tidak memproses pembayaran. Harga akhir, pengambilan atau pengantaran, dan pembayaran disepakati langsung lewat WhatsApp.'],
  ['Apakah pembeli perlu membuat akun?', 'Tidak perlu. Cukup buka etalase, pilih produk, lalu pesan lewat WhatsApp.'],
  ['Siapa yang menulis profil dan cerita penjual?', 'Pengelola membantu menyusunnya bersama penjual. Profil baru tayang setelah penjual setuju.'],
  ['Siapa saja yang bisa bergabung?', 'Pelaku usaha mikro rumahan di komplek, terutama ibu rumah tangga yang belum siap masuk platform besar.']
]
