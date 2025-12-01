"use client";
import Link from "next/link";
import { BookOpen, Menu } from "lucide-react";
import { useState } from "react";

export default function NavbarLp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm transition">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img src="https://www.upload.ee/image/18777754/LogoTb.png" className="text-blue-700 w-12 h-12" />
          <h1 className="text-2xl font-extrabold text-blue-700 tracking-tight">
            Tb<span className="text-gray-800">Library</span>
          </h1>
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex gap-8 ml-75">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 transition font-medium"
          >
            Beranda
          </Link>
          <Link
            href="/koleksi"
            className="text-gray-700 hover:text-blue-600 transition font-medium"
          >
            Koleksi Buku
          </Link>
          <Link
            href="/tentang"
            className="text-gray-700 hover:text-blue-600 transition font-medium"
          >
            Tentang Kami
          </Link>
        </div>

        {/* Tombol Aksi */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/login"
            className="px-5 py-2 border border-blue-600 text-blue-700 rounded-xl font-medium hover:bg-blue-50 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-5 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition shadow"
          >
            Register
          </Link>
        </div>

        {/* Tombol Menu Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-blue-700 focus:outline-none"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-md flex flex-col items-center gap-4 py-4 transition-all animate-fadeIn">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
            onClick={() => setIsOpen(false)}
          >
            Beranda
          </Link>
          <Link
            href="/koleksi"
            className="text-gray-700 hover:text-blue-600 font-medium"
            onClick={() => setIsOpen(false)}
          >
            Koleksi Buku
          </Link>
          <Link
            href="/tentang"
            className="text-gray-700 hover:text-blue-600 font-medium"
            onClick={() => setIsOpen(false)}
          >
            Tentang Kami
          </Link>
          <Link
            href="/login"
            className="text-blue-700 font-medium border border-blue-600 px-5 py-2 rounded-xl hover:bg-blue-50"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
          <Link
            href="/register"
            className="bg-blue-600 text-white font-medium px-5 py-2 rounded-xl hover:bg-blue-700 shadow"
            onClick={() => setIsOpen(false)}
          >
            Register
          </Link>
        </div>
      )}
    </nav>
  );
}
