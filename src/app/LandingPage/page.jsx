"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../component/button";
import Navbar from "../component/NavbarLp";
import Footer from "../component/Footer";
import { Star, BookOpen, Users, Globe, Zap, X } from "lucide-react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const router = useRouter();

  // simulasi status login (nanti ganti pakai next-auth)
  const isLoggedIn = false;

  const handleSearch = () => {
    if (!isLoggedIn) {
      setShowAlert(true); // munculkan alert custom
      return;
    }
    router.push(`/search?query=${query}`);
  };
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white text-gray-800">
      <Navbar />

      {/* HERO SECTION */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-6 py-32"
        style={{
          backgroundImage:
            "url('https://www.upload.ee/image/18793680/BgTb3.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-sm"></div>
        <div className="relative z-10 max-w-3xl text-white animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
            Jelajahi Dunia Buku Tanpa Batas 🌍
          </h1>
          <p className="text-blue-100 mb-8 text-lg leading-relaxed">
            Temukan ribuan buku digital dari berbagai kategori — fiksi, bisnis,
            pengembangan diri, hingga akademik. Semua ada di sini.
          </p>

          {/* SEARCH BAR */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto bg-white/10 p-3 rounded-2xl backdrop-blur-md shadow-lg">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari buku, penulis, atau genre..."
              className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <Button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow transition transform hover:scale-105"
            >
              Cari
            </Button>
          </div>
        </div>
      </section>

      {/* ALERT LOGIN DULU */}
      {showAlert && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center animate-fadeInUp relative">
            <button
              onClick={() => setShowAlert(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-semibold text-blue-700 mb-3">
              Login Diperlukan 🔒
            </h2>
            <p className="text-gray-600 mb-6">
              Untuk mencari dan membaca buku, kamu perlu login atau register
              terlebih dahulu.
            </p>

            <div className="flex justify-center gap-3">
              <Button
                onClick={() => setShowAlert(false)}
                className="bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                Nanti Saja
              </Button>
              <Button
                onClick={() => router.push("/login")}
                className="bg-blue-600 text-white hover:bg-blue-700"
              >
                Login / Register
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* FITUR UNGGULAN */}
      <section className="py-16 bg-white text-center">
        <h2 className="text-3xl font-bold text-blue-800 mb-10">
          Kenapa Memilih Kami? 💡
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          {[
            {
              icon: <BookOpen size={36} className="text-blue-600" />,
              title: "Koleksi Lengkap",
              desc: "Akses ribuan judul dari berbagai penerbit terbaik.",
            },
            {
              icon: <Users size={36} className="text-blue-600" />,
              title: "Komunitas Aktif",
              desc: "Bergabung dengan ribuan pembaca yang suka berbagi inspirasi.",
            },
            {
              icon: <Globe size={36} className="text-blue-600" />,
              title: "Akses Global",
              desc: "Nikmati buku favoritmu di mana saja dan kapan saja.",
            },
            {
              icon: <Zap size={36} className="text-blue-600" />,
              title: "Cepat & Ringan",
              desc: "Website cepat diakses tanpa lag meski banyak konten.",
            },
          ].map((feat, i) => (
            <div
              key={i}
              className="p-6 bg-gradient-to-b from-blue-50 to-white rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="flex justify-center mb-4">{feat.icon}</div>
              <h3 className="font-semibold text-blue-800 mb-2">{feat.title}</h3>
              <p className="text-gray-600 text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "50K+", label: "Judul Buku" },
            { number: "10K+", label: "Pembaca Aktif" },
            { number: "2K+", label: "Kategori" },
            { number: "100+", label: "Penerbit" },
          ].map((stat, idx) => (
            <div key={idx} className="animate-fadeInUp">
              <h3 className="text-3xl font-bold">{stat.number}</h3>
              <p className="text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KATEGORI */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-blue-800 mb-10">
          Jelajahi Berdasarkan Kategori 📚
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto px-6">
          {[
            "Fiksi",
            "Bisnis",
            "Teknologi",
            "Anak-anak",
            "Pengembangan Diri",
            "Edukasi",
          ].map((category, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-blue-100 to-blue-50 rounded-xl py-6 px-4 shadow hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
            >
              <p className="font-semibold text-blue-700">{category}</p>
            </div>
          ))}
        </div>
      </section>


      {/* TESTIMONI */}
      <section className="py-20 bg-white px-6">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">
          Apa Kata Pembaca 💬
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Dewi Kartika",
              text: "Tampilan website ini modern dan mudah digunakan. Serasa punya perpustakaan pribadi!",
              rating: 5,
              img: "https://randomuser.me/api/portraits/women/68.jpg",
            },
            {
              name: "Rudi Saputra",
              text: "Sangat membantu untuk cari referensi bacaan. Banyak buku menarik dan update!",
              rating: 4,
              img: "https://randomuser.me/api/portraits/men/60.jpg",
            },
            {
              name: "Lina Andayani",
              text: "Desainnya elegan banget dan loadingnya cepat. Recommended buat pecinta baca!",
              rating: 5,
              img: "https://randomuser.me/api/portraits/women/32.jpg",
            },
          ].map((user, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-2xl shadow-sm hover:shadow-lg transition bg-gradient-to-b from-blue-50 to-white"
            >
              <div className="flex items-center gap-4 mb-3">
                <img
                  src={user.img}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="font-semibold text-blue-800">{user.name}</h4>
                  <div className="flex text-yellow-400">
                    {Array(user.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm italic">"{user.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-center text-white px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Tetap Terhubung 📩</h2>
          <p className="text-blue-100 mb-6">
            Dapatkan rekomendasi buku, artikel literasi, dan promo menarik setiap minggu.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <input
              type="email"
              placeholder="Masukkan email kamu..."
              className="px-4 py-3 rounded-xl text-gray-800 w-full sm:w-auto flex-1 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <Button className="bg-white text-blue-700 hover:bg-blue-100 px-6 py-3 rounded-xl font-semibold">
              Berlangganan
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
