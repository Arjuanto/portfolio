// Semua isi halaman versi Indonesia (/id) ada di sini. Ubah file ini untuk mengganti teks, harga, atau nomor WA.
// Aturan isi sama seperti versi Inggris: hanya tulis yang bisa dibuktikan, tanpa testimoni atau angka karangan.

export const profil = {
  nama: 'Arjuanto',
  namaPendek: 'ArJ',
  peran: 'Jasa website',
  // boleh ditulis 08..., +62..., atau pakai spasi dan strip
  nomorWa: '085122199224',
  email: 'arjuantoo@gmail.com',
  status: 'Menerima pesanan website untuk Ramadan',
  lokasi: 'Pangkalpinang dan Bangka',
  judul: 'Saya buatkan website untuk usaha Anda, sampai online.',
  // bagian judul yang diberi warna; harus sama persis dengan potongan di `judul`
  judulAksen: 'sampai online.',
  intro:
    'Pelanggan melihat produk dan harga dari HP, lalu langsung chat Anda di WhatsApp. Saya Arjuanto, mahasiswa Teknik Informatika ISB Atma Luhur.',
};

// Nomor lokal (08...) diubah ke format wa.me (628...).
const nomorWaMe = profil.nomorWa.replace(/\D/g, '').replace(/^0/, '62');
export const linkWa = (pesan) => `https://wa.me/${nomorWaMe}?text=${encodeURIComponent(pesan)}`;
export const pesanUmum =
  'Halo Arjuanto, saya mau tanya soal pembuatan website.\n\nNama usaha: \nYang saya butuhkan: ';
export const pesanPaket = (paket) =>
  `Halo Arjuanto, saya mau tanya soal paket ${paket}.\n\nNama usaha: \nYang saya butuhkan: `;

export const contoh = [
  {
    meta: 'Proyek tim ASAH 2026 · Sudah online',
    title: 'Website sewa kebaya',
    summary:
      'Untuk By Ariegunarti di Pangkalpinang. Penyewa memilih tanggal acara dan ukuran badan, melihat kebaya yang masih tersedia, lalu mengajukan sewa. Admin mengonfirmasi lewat WhatsApp.',
    facts: [
      ['Kebutuhan', 'Satu kebaya tidak boleh tersewa dua kali di tanggal yang sama'],
      ['Peran saya', 'Ketua tim 6 orang dan penanggung jawab back-end: data, jadwal, dan aturan sewa. Tampilannya sebagian besar dikerjakan anggota tim'],
      ['Hasil', 'Jadwal yang bentrok ditolak otomatis oleh sistem'],
    ],
    image: '/sewa-kebaya-1400.webp',
    imageSrcSet: '/sewa-kebaya-800.webp 800w, /sewa-kebaya-1400.webp 1400w',
    imageWidth: 1400,
    imageHeight: 962,
    imageAlt: 'Halaman katalog sewa kebaya: pilihan tanggal, ukuran badan, dan foto koleksi kebaya',
    links: [{ label: 'Buka website', url: 'https://sewakebaya-by-ariegunarti.netlify.app' }],
  },
  {
    meta: 'Toko fiktif · Bukan pesanan client',
    title: 'Katalog hampers Ramadan',
    badge: 'Demo',
    summary:
      'Pembeli memilih paket, warna pita, dan kartu ucapan. Total dan ongkir terhitung sendiri, lalu pesanan yang sudah tersusun rapi terkirim ke WhatsApp toko.',
    facts: [
      ['Cocok untuk', 'Toko kue, hampers, dan oleh-oleh yang menerima pesanan lewat chat'],
      ['Bisa dicoba', 'Isi keranjang, lalu lihat pesan yang akan diterima toko'],
      ['Catatan', 'Nama toko, produk, dan harganya hanya contoh'],
    ],
    image: '/demo-hampers-1400.webp',
    imageSrcSet: '/demo-hampers-800.webp 800w, /demo-hampers-1400.webp 1400w',
    imageWidth: 1400,
    imageHeight: 962,
    imageAlt: 'Halaman depan demo katalog hampers Ramadan dengan ilustrasi tudung saji dan kue kering',
    links: [{ label: 'Buka demo', url: 'https://demo-katalog-hampers.vercel.app/' }],
  },
  {
    meta: 'MAN 1 Bangka · 2026 · Sudah online',
    title: 'Portal Guru',
    summary:
      'Tempat guru menyimpan dan berbagi bahan ajar, menyusun bank soal, dan memberi kuis yang nilainya keluar otomatis.',
    facts: [
      ['Kebutuhan', 'Guru butuh satu tempat untuk mengelola bahan ajar dan membagikannya ke sesama guru'],
      ['Peran saya', 'Saya kerjakan sendiri: desain, pemrograman, pengujian, sampai pemasangan di server'],
      ['Hasil', 'Online di alamat resmi sekolah'],
    ],
    image: '/portal-guru-home-1400.webp',
    imageSrcSet: '/portal-guru-home-800.webp 800w, /portal-guru-home-1400.webp 1400w',
    imageWidth: 1400,
    imageHeight: 729,
    imageAlt: 'Halaman depan Portal Guru MAN 1 Bangka',
    links: [{ label: 'Buka website', url: 'https://guru.man1bangka.sch.id/' }],
  },
];

// `promo` opsional. Hapus baris promo di landing page kalau 3 client pertama sudah terpenuhi,
// lalu ganti `harga` dan `catatan`-nya.
export const paket = [
  {
    nama: 'Landing page',
    isi: 'Satu halaman berisi info usaha, produk atau layanan, lokasi, dan tombol WhatsApp.',
    cocok: 'Promo Ramadan, produk baru, atau usaha yang belum punya website',
    domain: 'Domain .biz.id dan hosting tahun pertama',
    promo: 'Promo 3 client pertama',
    harga: 'Rp750 ribu',
    catatan: 'Setelah promo, sampai Rp1,5 juta sesuai isi',
  },
  {
    nama: 'Website profil',
    isi: 'Beberapa halaman: profil usaha, layanan, galeri, dan kontak.',
    cocok: 'Usaha jasa, kantor, atau lembaga yang ingin mudah dicek calon pelanggan',
    domain: 'Domain .biz.id dan hosting tahun pertama',
    harga: 'Rp1,5 sampai 3 juta',
    catatan: 'Tergantung jumlah halaman',
  },
  {
    nama: 'Sistem web',
    isi: 'Website yang mencatat data, misalnya booking, pesanan, atau stok, lengkap dengan halaman admin.',
    cocok: 'Usaha sewa, reservasi, atau toko yang pencatatannya masih manual',
    harga: 'Mulai Rp4 juta',
    catatan: 'Tergantung fitur yang dibutuhkan',
  },
];

// Biaya .biz.id dicek 1 Januari 2027 di rumahweb.com/domain-murah (Rp60 ribu per tahun). Cek ulang kalau sudah lama.
export const ketentuan = [
  'Semua paket: DP 50%, revisi 2 kali, dan pelunasan sebelum serah terima.',
  'Mulai tahun kedua, perpanjangan domain dan hosting dibayar oleh Anda. Domain .biz.id saat ini sekitar Rp60 ribu per tahun. Domain .com atau .id juga bisa, dengan tambahan biaya.',
  'Untuk sistem web, domain dan server dihitung terpisah dan saya rinci sebelum DP.',
];

export const langkah = [
  { judul: 'Ngobrol dulu', isi: 'Ceritakan usaha dan kebutuhan Anda lewat WhatsApp. Tahap ini gratis.' },
  { judul: 'Sepakat, lalu DP 50%', isi: 'Anda menerima rincian isi, harga, dan perkiraan selesai. DP dibayar setelah Anda setuju.' },
  { judul: 'Dikerjakan dan direvisi', isi: 'Anda melihat hasilnya lewat link pratinjau dan bisa meminta revisi 2 kali.' },
  { judul: 'Lunas, lalu serah terima', isi: 'Setelah pelunasan, website tayang dan diserahkan kepada Anda.' },
];

export const sertifikat = {
  react: 'https://www.dicoding.com/certificates/53XEMQ139PRN',
  backend: 'https://www.dicoding.com/certificates/RVZKMWL7NXD5',
};
