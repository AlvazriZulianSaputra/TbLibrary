"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Edit,
  LogOut,
  BookOpen,
  Upload,
  Bell,
  Settings,
  ChevronRight,
} from "lucide-react";
import LogoutButton from "../component/LogoutButton";

export default function ProfilePage() {
  const [user, setUser] = useState({ name: "Loading...", email: "" });
  const [modalOpen, setModalOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const [fileObj, setFileObj] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSession() {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json();
        if (data?.user) setUser(data.user);
        if (data?.user?.name) setNameInput(data.user.name);
        if (data?.user?.avatar_url) setPreview(data.user.avatar_url);
      } catch (err) {
        console.error("Gagal mengambil sesi:", err);
      }
    }
    loadSession();
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-blue-50 via-white to-blue-100 text-slate-800">

      {/* ========== SIDEBAR ========== */}
      <div className="w-full md:w-80 bg-white border-r border-slate-200 shadow-sm p-6">

        {/* Header */}
        <div className="flex items-center mb-8">
          <h1 className="text-xl font-bold text-blue-800">SETTINGS</h1>

          <div className="ml-auto flex items-center space-x-3">
            <Bell size={20} className="text-blue-700" />
            <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center shadow">
              <span className="text-sm font-bold">
                {user?.name?.[0] || "U"}
              </span>
            </div>
          </div>
        </div>

        {/* Profile Section */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-blue-100 border border-slate-200 shadow">
            {preview ? (
              <img src={preview} className="w-full h-full object-cover" />
            ) : (
              <User className="w-full h-full p-6 text-blue-400" />
            )}
          </div>

          <h2 className="text-2xl font-bold text-blue-900">{user.name}</h2>
          <p className="text-slate-500 text-sm">{user.email}</p>

          <button
            onClick={() => setModalOpen(true)}
            className="mt-3 px-4 py-1 bg-blue-600 text-white rounded-full text-sm shadow hover:bg-blue-700 transition"
          >
            EDIT PROFILE
          </button>
        </div>

        {/* Settings Menu */}
        <div className="space-y-2">
          <h3 className="text-slate-500 text-sm font-semibold mb-3">SETTING</h3>

          {[
            "ACCOUNT SETTINGS",
            "NOTIFICATIONS",
            "LANGUAGE & REGION",
            "HELP & SUPPORT",
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded cursor-pointer 
              hover:bg-blue-50 transition border border-transparent hover:border-blue-200"
            >
              <div className="flex items-center gap-3 text-slate-700">
                <Settings size={18} />
                <span>{item}</span>
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </div>
          ))}

          <div className="pt-4 border-t border-slate-200">
            {/* <h3 className="text-red-500 text-sm font-semibold mb-2">ACTIONS</h3>

            <LogoutButton>
              <div className="flex items-center p-3 rounded cursor-pointer text-red-500 hover:bg-red-50 transition">
                <LogOut size={18} />
                <span className="ml-3">LOGOUT</span>
              </div>
            </LogoutButton> */}
          </div>
        </div>
      </div>

      {/* ========== MAIN CONTENT ========== */}
      <div className="flex-1 p-6 md:p-10">

        <h1 className="text-3xl font-bold text-blue-900 mb-6">PROFILE INFO</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
            <div className="text-slate-600 flex items-center gap-2 text-sm">
              <BookOpen size={16} /> Total Buku Dibaca
            </div>
            <p className="text-4xl font-bold mt-2 text-blue-700">12</p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
            <div className="text-slate-600 flex items-center gap-2 text-sm">
              ⭐ Level Keaktifan
            </div>
            <p className="text-4xl font-bold mt-2 text-blue-700">Gold</p>
          </div>
        </div>

        {/* Logout Button
        <LogoutButton>
          <div className="px-5 py-2 rounded-xl bg-red-500 text-white text-sm shadow hover:bg-red-600 inline-flex items-center gap-2">
            <LogOut size={16} />
            Keluar
          </div>
        </LogoutButton> */}
      </div>

      {/* ========== MODAL EDIT PROFILE ========== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white text-slate-800 rounded-2xl p-6 w-full max-w-md shadow-xl border border-slate-200"
          >
            <h2 className="text-xl font-semibold mb-4 text-blue-900">Edit Profil</h2>

            {/* Upload Foto */}
            <label className="block text-sm mb-1">Foto Profil</label>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-blue-100 border border-slate-300">
                {preview ? (
                  <img src={preview} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-full h-full p-4 text-blue-400" />
                )}
              </div>

              <label className="flex items-center gap-2 cursor-pointer bg-blue-600 text-white px-3 py-2 rounded-lg text-sm shadow hover:bg-blue-700">
                <Upload size={14} />
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setPreview(URL.createObjectURL(file));
                      setFileObj(file);
                    }
                  }}
                  className="hidden"
                />
              </label>
            </div>

            {/* Nama */}
            <label className="block text-sm mb-1">Nama</label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-300 mb-4 bg-blue-50"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg text-sm bg-slate-200 hover:bg-slate-300"
              >
                Batal
              </button>

              <button
                onClick={async () => {
                  // submit form
                  if (!user?.id) return alert("User not loaded");
                  setSaving(true);
                  try {
                    const fd = new FormData();
                    fd.append("user_id", user.id);
                    fd.append("name", nameInput);
                    if (fileObj) fd.append("avatar", fileObj);

                    const res = await fetch("/api/profile", {
                      method: "POST",
                      body: fd,
                      credentials: "include",
                    });

                    const data = await res.json();
                    if (!res.ok) {
                      alert(data.error || "Gagal menyimpan profile");
                    } else {
                      alert(data.message || "Profil berhasil diperbarui");
                      // update local state
                      setUser((u) => ({ ...u, name: data.name || u.name, avatar_url: data.avatar_url || u.avatar_url }));
                      setPreview(data.avatar_url || preview);
                      setModalOpen(false);
                    }
                  } catch (err) {
                    console.error(err);
                    alert("Terjadi kesalahan saat menyimpan");
                  } finally {
                    setSaving(false);
                  }
                }}
                disabled={saving}
                className="px-4 py-2 rounded-lg text-sm bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
