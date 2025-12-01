"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BookmarkPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/api/bookmark")
      .then(async (res) => {
        if (!res.ok) return [];
        return res.json();
      })
      .then((data) => {
        console.log("Bookmark API response:", data);
        if (Array.isArray(data)) setItems(data);
      })
      .catch((err) => console.error("Error loading favourites:", err));
  }, []);

  const handleDelete = async (book_id) => {
    await fetch("/api/bookmark", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ book_id }),
    });

    // Update UI setelah delete
    setItems((prev) => prev.filter((i) => i.book_id !== book_id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8 text-slate-800">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Bookmark</h1>

      {items.length === 0 ? (
        <div className="bg-white p-10 rounded-xl text-center shadow">
          <p className="text-slate-500">No bookmarks yet</p>
          <Link
            href="/dashboard"
            className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Explore Books
          </Link>
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl p-4 shadow flex items-center gap-4 mb-3"
          >
            <img
              src={item.image} alt={item.title}
              className="w-20 h-24 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.author}</p>
            </div>

            <button
              onClick={() => handleDelete(item.book_id)}
              className="px-3 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}