"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookMarked,
  User,
  LogOut,
  Star,
  Bookmark,
  Clock,
  Search,
  Bell,
  ShoppingCart,
  Menu,
  Home,
  BookOpen,
  Heart,
} from "lucide-react";
import LogoutButton from "../component/LogoutButton";

export default function Dashboard() {
  const [user, setUser] = useState({ name: "Loading...", email: "" });
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const trendingRef = useRef(null);
  const [notifications, setNotifications] = useState([]);
const [showDropdown, setShowDropdown] = useState(false);


  // Ambil session login
  useEffect(() => {
    async function loadSession() {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json();
        if (data?.user) setUser(data.user);
      } catch (e) {
        console.warn("Gagal load session:", e);
      }
    }
    loadSession();
  }, []);

  // Ambil data buku dari API
  useEffect(() => {
    fetch("/api/book")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error(err));
  }, []);

  // derive categories from books
  useEffect(() => {
    const cats = Array.from(
      new Set(
        books
          .map((b) => (b.category || "").toString().trim())
          .filter(Boolean)
      )
    );
    setCategories(cats);
  }, [books]);

  useEffect(() => {
    if (!user?.email) return;

    let mounted = true;

    const fetchNotifications = async () => {
      try {
        const res = await fetch(`/api/notifications?user_id=${user.id}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!mounted) return;
        setNotifications(data);
      } catch (e) {
        console.log(e);
      }
    };

    // initial fetch
    fetchNotifications();

    // poll every 5 seconds to show notifications when admin accepts
    const iv = setInterval(fetchNotifications, 5000);

    return () => {
      mounted = false;
      clearInterval(iv);
    };
  }, [user]);


  // scroll fungsi
  const scrollLeft = (ref) => ref.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = (ref) => ref.current?.scrollBy({ left: 300, behavior: "smooth" });

  // filter sederhana (search + category)
  const filteredBooks = books.filter((b) => {
    const matchesQuery =
      b.title?.toLowerCase().includes(query.toLowerCase()) ||
      b.author?.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = selectedCategory
      ? (b.category || "").toString().trim().toLowerCase() === selectedCategory.toLowerCase()
      : true;
    return matchesQuery && matchesCategory;
  });
  
  console.log(books)

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-50 via-white to-blue-100 text-slate-800">
      {/* Sidebar */}
      <aside className="w-72 bg-white/80 backdrop-blur-sm border-r border-slate-100 z-20">
        <div className="px-6 py-6 flex items-center gap-3">
          <div className="rounded-lg p-2 bg-blue-100">
            <img
              src="https://www.upload.ee/image/18777754/LogoTb.png"
              className="w-10"
            />
          </div>
          <div>
            <h2 className="font-bold text-lg text-blue-800">TbLibrary</h2>
            <p className="text-xs text-slate-500">Your reading corner</p>
          </div>
        </div>

<nav className="mt-6">
  <ul className="space-y-1 px-3">
    {[
      { label: "Dashboard", icon: <Home size={18} />, href: "#" },
      { label: "Library", icon: <BookOpen size={18} />, href: "#" },
      { label: "Recommendations", icon: <Star size={18} />, href: "#" },
      { label: "Favourites", icon: <Heart size={18} />, href: "/bookmark" }, // <--- disini
    ].map((item) => (
      <li key={item.label}>
        <Link
          href={item.href}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:translate-x-1 transition"
        >
          <span className="text-slate-500">{item.icon}</span>
          <span className="text-sm font-medium">{item.label}</span>
        </Link>
      </li>
    ))}
  </ul>
</nav>


        <div className="mt-8 px-4">
          <hr className="border-slate-100" />
          <div className="mt-4 text-sm text-slate-600 space-y-3">
            <a
              className="flex items-center gap-2 p-2 rounded hover:bg-slate-100"
              href="/profile"
            >
              <SettingsIcon /> Settings
            </a>

            <LogoutButton>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"
              >
                <LogOut size={16} />
              </motion.div>
            </LogoutButton>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/60 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-md hover:bg-slate-100">
                <Menu />
              </button>
              <div className="relative">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari buku berdasarkan judul atau penulis"
                  className="w-[480px] md:w-[520px] lg:w-[640px] px-4 py-2 rounded-full border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm hover:bg-blue-700 shadow">
                  Search
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
  <button
    onClick={() => setShowDropdown(!showDropdown)}
    className="p-2 rounded-full hover:bg-slate-100 relative"
  >
    <Bell />

    {notifications?.length > 0 && (
      <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full">
        {notifications.length}
      </span>
    )}
  </button>

  {showDropdown && (
    <div className="absolute right-0 mt-2 w-72 bg-white shadow-lg rounded-xl border z-50 p-2">
      {notifications.length === 0 ? (
        <p className="text-center text-gray-500 py-2">Tidak ada notifikasi</p>
      ) : (
        notifications.map((n) => (
          <div key={n.id} className="p-2 border-b text-sm hover:bg-gray-100">
            {n.message}
          </div>
        ))
      )}
    </div>
  )}
</div>

              <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                  <Link href="/profile">
                  <User className="text-blue-600" />
                  </Link>
                </div>
                <div className="text-sm text-slate-700">
                  <div className="font-medium">{user?.name}</div>
                  <div className="text-xs text-slate-400">{user?.email}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-6 py-6 flex-1">
          {/* Trending */}
          <div className="bg-white rounded-2xl shadow p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg text-slate-800">Daftar Buku</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollLeft(trendingRef)}
                  className="p-1 rounded-full hover:bg-slate-100"
                >
                  ◀
                </button>
                <button
                  onClick={() => scrollRight(trendingRef)}
                  className="p-1 rounded-full hover:bg-slate-100"
                >
                  ▶
                </button>
              </div>
            </div>

            {/* Categories selector */}
            <div className="mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3 py-1 rounded-full border ${selectedCategory === null ? "bg-blue-600 text-white" : "bg-white text-slate-700"}`}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCategory((s) => (s === c ? null : c))}
                    className={`px-3 py-1 rounded-full border ${selectedCategory === c ? "bg-blue-600 text-white" : "bg-white text-slate-700"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  <Link key={book.id} href={`/DetailBook/${book.id}`}>
                    <motion.div
                      className="bg-blue-50 rounded-xl p-3 cursor-pointer shadow-sm hover:shadow-md transition"
                      whileHover={{ y: -4, scale: 1.02 }}
                    >
                      <img
                        src={book.image || "/books/introduction-to-algorithms.jpg"}
                        alt={book.title}
                        className="h-44 w-full object-cover rounded-md mb-2"
                      />
                      <div className="text-sm font-semibold text-slate-800 truncate">
                        {book.title}
                      </div>
                      <div className="text-xs text-slate-500">{book.author}</div>
                    </motion.div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center text-slate-400 text-sm">
                  Tidak ada buku ditemukan...
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white/60 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-6 py-4 text-xs text-slate-500">
            © {new Date().getFullYear()} TbLibrary. Semua Hak Dilindungi.
          </div>
        </footer>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

function SettingsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-slate-500">
      <path
        fill="currentColor"
        d="M12 8a4 4 0 100 8 4 4 0 000-8zm8.94 3a7.5 7.5 0 00-.14-1l2-1.26-2-3.46-2.36.95a7.52 7.52 0 00-1.62-.94L16 2h-4l-.82 3.35c-.58.22-1.12.53-1.62.94L6.14 5.34 4.14 8.8l2 1.26c-.04.33-.06.67-.06 1s.02.67.06 1l-2 1.26 2 3.46 2.36-.95c.5.41 1.04.72 1.62.94L12 22h4l.82-3.35c.58-.22 1.12-.53 1.62-.94l2.36.95 2-3.46-2-1.26c.12-.33.14-.67.14-1z"
      />
    </svg>
  );
}
