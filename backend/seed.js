export const seed = {
  sellers: [
    { id: 'bu-rina', name: 'Bu Rina', business: 'Keripik pisang', tagline: 'Keripik pisang rumahan', address: 'Blok A No. 12', category: 'Jajanan', phone: '6281200000001', story: 'Bu Rina mulai berjualan keripik pisang tiga tahun lalu dari resep keluarga. Pisangnya dipilih sendiri dan digoreng setiap pagi supaya tetap renyah.' },
    { id: 'bu-sari', name: 'Bu Sari', business: 'Kue basah', tagline: 'Kue basah pesanan harian', address: 'Blok C No. 5', category: 'Jajanan', phone: '6281200000002', story: 'Bu Sari membuat kue basah untuk arisan dan acara keluarga. Semua kue dibuat satu hari sebelum diantar.' },
    { id: 'bu-dewi', name: 'Bu Dewi', business: 'Nasi kuning', tagline: 'Nasi kuning dan lontong sayur', address: 'Blok B No. 3', category: 'Makanan', phone: '6281200000003', story: 'Bu Dewi berjualan sarapan sejak anak-anaknya sekolah. Nasi kuningnya dimasak dengan resep dari ibunya.' },
    { id: 'bu-lastri', name: 'Bu Lastri', business: 'Jamu dan wedang', tagline: 'Jamu tradisional botolan', address: 'Blok D No. 8', category: 'Minuman', phone: '6281200000004', story: 'Bu Lastri meracik jamu sendiri dari rempah segar dan menjualnya dalam botol kecil untuk warga komplek.' },
    { id: 'bu-maya', name: 'Bu Maya', business: 'Anyaman', tagline: 'Kerajinan anyaman tangan', address: 'Blok A No. 20', category: 'Kerajinan', phone: '6281200000005', story: 'Bu Maya menganyam tas dan tempat tisu di sela mengurus rumah. Setiap barang dibuat satu per satu.' }
  ],
  products: [
    { id: 'keripik-pisang-manis', sellerId: 'bu-rina', name: 'Keripik Pisang Manis', price: 15000, desc: 'Pisang kepok, gula, dan sedikit garam. Rasa manis renyah, tahan sekitar dua minggu dalam toples tertutup.' },
    { id: 'keripik-pisang-asin', sellerId: 'bu-rina', name: 'Keripik Pisang Asin', price: 15000, desc: 'Pisang kepok dengan garam tipis. Gurih dan renyah, cocok untuk teman minum teh.' },
    { id: 'kue-lapis', sellerId: 'bu-sari', name: 'Kue Lapis', price: 25000, desc: 'Kue lapis kenyal dengan sembilan lapisan warna. Satu loyang berisi 12 potong.' },
    { id: 'bolu-kukus', sellerId: 'bu-sari', name: 'Bolu Kukus', price: 20000, desc: 'Bolu kukus lembut berisi enam buah. Paling enak dimakan di hari yang sama.' },
    { id: 'nasi-kuning', sellerId: 'bu-dewi', name: 'Nasi Kuning', price: 18000, desc: 'Nasi kuning dengan telur, orek tempe, dan sambal. Dimasak setiap pagi.' },
    { id: 'lontong-sayur', sellerId: 'bu-dewi', name: 'Lontong Sayur', price: 15000, desc: 'Lontong dengan sayur labu dan telur, disajikan hangat.' },
    { id: 'jamu-kunyit-asam', sellerId: 'bu-lastri', name: 'Jamu Kunyit Asam', price: 8000, desc: 'Kunyit, asam jawa, dan gula aren dalam botol 250 ml. Simpan di kulkas, tahan dua hari.' },
    { id: 'wedang-jahe', sellerId: 'bu-lastri', name: 'Wedang Jahe', price: 10000, desc: 'Jahe, serai, dan kayu manis dalam botol 250 ml. Enak diminum hangat.' },
    { id: 'tas-anyaman', sellerId: 'bu-maya', name: 'Tas Anyaman', price: 85000, desc: 'Tas anyaman pandan ukuran sedang dengan tali kulit sintetis.' },
    { id: 'tempat-tisu-anyaman', sellerId: 'bu-maya', name: 'Tempat Tisu Anyaman', price: 35000, desc: 'Tempat tisu anyaman pandan untuk meja tamu atau meja makan.' }
  ],
  registrations: []
}
