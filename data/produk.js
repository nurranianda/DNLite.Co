// ============================================================
//  PRODUK.JS  →  daftar semua produk
//
//  CARA NAMBAH PRODUK:
//   1. Copy TEMPLATE di paling bawah file ini
//   2. Paste di dalam daftar PRODUK (sebelum tanda ];), kasih koma di belakangnya
//   3. Isi aja. Yang gak ada datanya? Hapus barisnya / biarin kosong, aman kok.
//   4. Foto produk taruh di images/produk/ terus tulis path-nya di "gambar"
//   Kartu di halaman depan, halaman detail & keranjang otomatis ikut muncul.
//
//  Teks dua bahasa ditulis gini: { id: "versi Indonesia", en: "English version" }
// ============================================================

// Kelompok produk. Mau nambah kelompok baru? Tambah satu baris di sini,
// terus isi "kategori" produknya sama kuncinya (specialty / blend / greenbeans / dst)
const KATEGORI = {
  specialty: { judul: { id: "Specialty", en: "Specialty" }, ket: "250 gr" },
  blend: { judul: { id: "Blend", en: "Blend" }, ket: "1 kg" },
  greenbeans: {
    judul: { id: "Greenbeans", en: "Greenbeans" },
    ket: "1 kg",
  },
};

const PRODUK = [
  // ---------- SPECIALTY / 250 gr ----------
  {
    id: "fresh-wine-coffee", // unik, huruf kecil, pakai strip. Dipakai di link detail
    kategori: "specialty",
    nama: "Fresh Wine Coffee",
    berat: "250 gr",
    badge: "Specialty", // label kecil di pojok foto
    gambar: "images/produk/fresh-wine-coffee/0.webp", // foto di kartu
    galeri: [
      // foto-foto di halaman detail (boleh kosongin, nanti pakai "gambar")
      "images/produk/fresh-wine-coffee/1.webp",
      "images/produk/fresh-wine-coffee/2.webp",
      "images/produk/fresh-wine-coffee/3.webp",
      "images/produk/fresh-wine-coffee/4.webp",
    ],
    ringkas: {
      // 1 kalimat pendek di kartu
      id: "Fermentasi wine · Medium roast · Notes anggur & buah beri merah",
      en: "Wine process · Medium roast · Grape & red berry notes",
    },
    deskripsi: {
      id: "Kopi Arabika Gayo yang ekspresif dengan aroma anggur dan buah beri merah yang segar, dilengkapi karakter winey yang khas. Karamel manis, buah kering yang lembut, dan nuansa floral menciptakan secangkir kopi yang kompleks dan berkesan.",
      en: "An Expressive Gayo Arabica with vibrant grape and red berry notes, complemented by a distinctive winey character. Sweet caramel, delicate dried fruits, and floral nuances create a complex and memorable cup.",
    },
    komposisi: {
      id: "100% Arabika Specialty Coffee",
      en: "100% Arabica Specialty Coffee",
    },
    biji: {
      id: "Single Origin, Wine process (kopi fermentasi)",
      en: "Single Origin, Wine process (fermented coffee)",
    },
    giling: {
      id: "Medium (Tersedia Whole Bean)",
      en: "Medium (Whole Bean available)",
    },
    sangrai: { id: "Medium", en: "Medium" },
    flavor: {
      id: [
        "Anggur",
        "Buah beri merah",
        "Winey",
        "Karamel",
        "Buah kering",
        "Floral",
      ],
      en: [
        "Grape",
        "Red berries",
        "Winey",
        "Caramel",
        "Dried fruits",
        "Floral",
      ],
    },
    acidity: 4, // 1 sampai 5 (jumlah bulatan terisi)
  },
  {
    id: "classic-arabica-bold",
    kategori: "specialty",
    nama: "Classic Arabica Bold",
    berat: "250 gr",
    badge: "Bold",
    gambar: "images/produk/classic-arabica-bold.webp",
    posisiFoto: "50% 78%", // geser foto biar tas kelihatan (atas-bawah)
    ringkas: { id: "", en: "" }, // ← deskripsi dari kamu nanti
  },
  {
    id: "classic-arabica-lite",
    kategori: "specialty",
    nama: "Classic Arabica Lite",
    berat: "250 gr",
    badge: "Lite",
    gambar: "images/produk/classic-arabica-lite.webp",
    posisiFoto: "50% 78%", // geser foto biar tas kelihatan (atas-bawah)
    ringkas: { id: "", en: "" },
  },

  // ---------- BLEND / 1 kg ----------
  {
    id: "blend-70-30",
    kategori: "blend",
    nama: "70% Arabica 30% Robusta",
    berat: "1 kg",
    badge: "Blend",
    gambar: "images/produk/blend.webp",
    deskripsi: { id: "Racikan lembut dan seimbang dari 70% Arabika dan 30% Robusta, dirancang untuk menonjolkan yang terbaik dari kedua jenis kopi. Disangrai medium untuk memunculkan nuansa cokelat susu dan karamel yang menyenangkan, dilengkapi sentuhan hazelnut yang halus. Dengan rasa manis yang nyaman, body yang seimbang, dan intensitas yang lembut, racikan ini sangat cocok untuk kopi susu yang halus dan beraroma.", en: "A smooth and balanced blend of 70% Arabica and 30% Robusta, crafted to bring out the best of both coffee varieties. Medium roasted to develop delightful milk chocolate and caramel notes, complemented by subtle hazelnut undertones. With its pleasant sweetness, balanced body, and gentle intensity, this blend is an excellent choice for smooth and aromatic milk-based coffee." },
    komposisiLabel: { id: "Komposisi Blend", en: "Blend Composition" },
    komposisi: { id: "70% Arabika / 30% Robusta", en: "70% Arabica / 30% Robusta" },
    biji: { id: "Kopi Gayo single origin", en: "Single origin Gayo coffee" },
    giling: { id: "Medium (Tersedia Whole Bean)", en: "Medium (Whole bean available)" },
    sangrai: { id: "Medium", en: "Medium" },
    flavor: { id: ["Cokelat", "Karamel", "Kacang panggang", "Gula merah"], en: ["Chocolate", "Caramel", "Roasted nuts", "Brown sugar"] },
    rekomendasi: { id: ["Café Latte", "Cappuccino", "Kopi Susu"], en: ["Café Latte", "Cappuccino", "Coffee Milk"] },
  },
  {
    id: "blend-50-50",
    kategori: "blend",
    nama: "50% Arabica 50% Robusta",
    berat: "1 kg",
    badge: "Blend",
    gambar: "images/produk/blend.webp",
    deskripsi: { id: "Racikan tegas dan memuaskan dari 50% Arabika dan 50% Robusta, dikembangkan bagi pencinta karakter kopi yang lebih kuat. Disangrai medium untuk menonjolkan nuansa cokelat pekat yang kaya, manis karamel yang halus, dan sentuhan kacang panggang. Body yang penuh, intensitas yang terasa, dan aftertaste yang panjang menjadikannya teman ideal untuk kopi susu yang kaya rasa.", en: "A bold and satisfying blend of 50% Arabica and 50% Robusta, developed for those who enjoy a stronger coffee character. Medium roasted to highlight rich dark chocolate notes, smooth caramel sweetness, and roasted nut undertones. Its full body, pronounced intensity, and lingering finish make it an ideal companion for rich and flavorful milk-based coffee." },
    komposisiLabel: { id: "Komposisi Blend", en: "Blend Composition" },
    komposisi: { id: "50% Arabika / 50% Robusta", en: "50% Arabica / 50% Robusta" },
    biji: { id: "Kopi Gayo single origin", en: "Single origin Gayo coffee" },
    giling: { id: "Medium (Tersedia Whole Bean)", en: "Medium (Whole bean available)" },
    sangrai: { id: "Medium", en: "Medium" },
    flavor: { id: ["Cokelat pekat", "Karamel", "Kacang panggang", "Gula merah"], en: ["Dark chocolate", "Caramel", "Roasted nuts", "Brown sugar"] },
    rekomendasi: { id: ["Cappuccino", "Kopi Susu", "Brown Sugar Latte"], en: ["Cappuccino", "Coffee Milk", "Brown Sugar Latte"] },
  },
  {
    id: "robusta-100",
    kategori: "blend",
    nama: "Robusta 100%",
    berat: "1 kg",
    badge: "Robusta",
    gambar: "images/produk/blend.webp",
    deskripsi: { id: "Rasakan karakter kuat kopi 100% Robusta. Disangrai medium untuk memunculkan nuansa kakao pekat, cita rasa kacang panggang, dan sentuhan earthy yang khas. Dengan body yang kuat, pahit yang tegas, dan intensitas kopi yang pekat, racikan ini sangat cocok untuk minuman berbasis susu yang membutuhkan kehadiran kopi yang kaya dan bertahan lama.", en: "Experience the intense character of 100% Robusta coffee. Medium roasted to develop bold dark cocoa notes, roasted nut flavors, and distinctive earthy undertones. With its powerful body, pronounced bitterness, and strong coffee intensity, this blend is specially suited for milk-based beverages that demand a rich and lasting coffee presence." },
    komposisi: { id: "100% Robusta", en: "100% Robusta" },
    biji: { id: "Kopi Gayo single origin", en: "Single origin Gayo coffee" },
    giling: { id: "Medium (Tersedia Whole Bean)", en: "Medium (Whole bean available)" },
    sangrai: { id: "Medium", en: "Medium" },
    flavor: { id: ["Kakao pekat", "Kacang panggang", "Earthy", "Woody"], en: ["Dark cocoa", "Roasted nuts", "Earthy", "Woody"] },
    rekomendasi: { id: ["Kopi Susu Pekat", "Kopi Brown Sugar", "Racikan Espresso Komersial"], en: ["Strong Milk Coffee", "Brown Sugar Coffee", "Commercial Espresso Blends"] },
  },

  // ---------- GREENBEANS / 1 kg ----------
  {
    id: "gb-wine-coffee",
    kategori: "greenbeans",
    nama: "Greenbeans Wine Coffee",
    berat: "1 kg",
    badge: "Green Beans",
    gambar: "",
    ringkas: { id: "", en: "" },
  },
  {
    id: "gb-arabica-classic",
    kategori: "greenbeans",
    nama: "Greenbeans Arabica Classic",
    berat: "1 kg",
    badge: "Green Beans",
    gambar: "",
    ringkas: { id: "", en: "" },
  },
];

/* ============================================================
   TEMPLATE  (copy dari sini ↓ , paste ke dalam daftar PRODUK di atas)
   Semua yang bertanda (opsional) boleh dihapus.

  {
    id: "nama-unik-pakai-strip",
    kategori: "specialty",            // specialty / blend / greenbeans (lihat KATEGORI)
    nama: "Nama Produk",
    berat: "250 gr",
    badge: "Specialty",               // label kecil di foto
    gambar: "images/produk/foto-produk.jpg",
    galeri: ["images/produk/foto-1.jpg", "images/produk/foto-2.jpg"],   // (opsional)
    ringkas:   { id: "Satu kalimat pendek", en: "One short sentence" },
    deskripsi: { id: "Deskripsi panjang di halaman detail", en: "Long description" },  // (opsional)
    komposisi: { id: "...", en: "..." },     // (opsional)
    biji:      { id: "...", en: "..." },     // (opsional)
    giling:    { id: "...", en: "..." },     // (opsional)
    sangrai:   { id: "...", en: "..." },     // (opsional)
    flavor: { id: ["Karamel", "Floral"], en: ["Caramel", "Floral"] },   // (opsional)
    rekomendasi: { id: ["Café Latte"], en: ["Café Latte"] },            // (opsional) "Cocok untuk"
    komposisiLabel: { id: "Komposisi Blend", en: "Blend Composition" }, // (opsional) ganti nama baris "Komposisi"
    posisiFoto: "50% 50%",                   // (opsional) geser crop foto di kartu
    acidity: 3,                              // (opsional) 1-5
  },
   ============================================================ */
