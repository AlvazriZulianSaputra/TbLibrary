"use client";

import { useState, useEffect } from "react";

export default function Dashboard() {


  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState("requests");
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({ title: "", author: "", category: "", qty: 1, image_url: "" });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetch("/api/borrow")
      .then((res) => res.json())
      .then((data) => setRequests(data));

    fetch("/api/book")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  const handleAction = async (id, status) => {
    await fetch(`/api/borrow/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    // Update UI tanpa reload
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const refreshBooks = async () => {
    const res = await fetch("/api/book");
    const data = await res.json();
    setBooks(data);
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(newBook),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage({ type: "error", text: data.error || data.message || "Gagal menambahkan buku" });
        return;
      }

      setMessage({ type: "success", text: data.message || "Buku berhasil ditambahkan" });
      setNewBook({ title: "", author: "", category: "", qty: 1, image_url: "" });
      await refreshBooks();
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: err.message || "Gagal menambahkan buku" });
    }
  };

  const handleDeleteBook = async (id) => {
    if (!confirm("Hapus buku ini?")) return;
    await fetch("/api/book", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id }),
    });
    await refreshBooks();
  };

  const handleAddStock = async (id) => {
    const amountStr = prompt("Masukkan jumlah stok yang akan ditambahkan:", "1");
    if (!amountStr) return;
    const amount = parseInt(amountStr, 10);
    if (isNaN(amount) || amount <= 0) return alert("Jumlah tidak valid");

    await fetch("/api/book", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, qty: amount }),
    });
    await refreshBooks();
  };

  console.log(requests)

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-green-500 to-blue-600 text-white gap-6">
      <div className="w-full max-w-6xl bg-white text-black rounded-lg overflow-hidden mt-6 shadow-md p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Admin Panel</h2>
          <div className="flex gap-2">
            <button onClick={() => setTab("requests")} className={`px-3 py-1 rounded ${tab === "requests" ? "bg-gray-200" : "bg-gray-100"}`}>
              Borrow Requests
            </button>
            <button onClick={() => setTab("books")} className={`px-3 py-1 rounded ${tab === "books" ? "bg-gray-200" : "bg-gray-100"}`}>
              Books
            </button>
          </div>
        </div>

        {tab === "requests" && (
          <div>
            <h3 className="text-lg font-medium mb-2">Borrow Requests</h3>
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2">User</th>
                  <th className="p-2">Book</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-2">{item.username}</td>
                    <td className="p-2">{item.title}</td>
                    <td className="p-2">{item.created_at}</td>
                    <td className="p-2 font-semibold">{item.status}</td>
                    <td className="p-2 flex gap-2">
                      <button onClick={() => handleAction(item.id, "accepted")} className="bg-green-600 text-white px-3 py-1 rounded">Accept</button>
                      <button onClick={() => handleAction(item.id, "rejected")} className="bg-red-600 text-white px-3 py-1 rounded">Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "books" && (
          <div>
            <h3 className="text-lg font-medium mb-2">Manage Books</h3>
            <form onSubmit={handleAddBook} className="grid grid-cols-2 gap-3 mb-4">
              <input value={newBook.title} onChange={(e) => setNewBook((s) => ({ ...s, title: e.target.value }))} placeholder="Title" className="p-2 border" required />
              <input value={newBook.author} onChange={(e) => setNewBook((s) => ({ ...s, author: e.target.value }))} placeholder="Author" className="p-2 border" required />
              <input value={newBook.category} onChange={(e) => setNewBook((s) => ({ ...s, category: e.target.value }))} placeholder="Category" className="p-2 border" />
              <input type="number" value={newBook.qty} onChange={(e) => setNewBook((s) => ({ ...s, qty: parseInt(e.target.value || "0") }))} placeholder="Qty" className="p-2 border" min={0} />
              <input value={newBook.image_url} onChange={(e) => setNewBook((s) => ({ ...s, image_url: e.target.value }))} placeholder="Image URL" className="p-2 border col-span-2" />
              {message && (
                <div className={`col-span-2 p-2 ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                  {message.text}
                </div>
              )}
              <div className="col-span-2">
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Book</button>
              </div>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2">#</th>
                    <th className="p-2">Title</th>
                    <th className="p-2">Author</th>
                    <th className="p-2">Category</th>
                    <th className="p-2">Qty</th>
                    <th className="p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((b) => (
                    <tr key={b.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">{b.id}</td>
                      <td className="p-2">{b.title}</td>
                      <td className="p-2">{b.author}</td>
                      <td className="p-2">{b.category}</td>
                      <td className="p-2 font-semibold">{b.qty}</td>
                      <td className="p-2 flex gap-2">
                        <button onClick={() => handleAddStock(b.id)} className="bg-yellow-500 text-white px-3 py-1 rounded">Tambah Stok</button>
                        <button onClick={() => handleDeleteBook(b.id)} className="bg-red-600 text-white px-3 py-1 rounded">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
