"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useSession } from "next-auth/react";

export default function DetailBook() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const { data: session } = useSession();
  const [isPending, setIsPending] = useState(false);


  useEffect(() => {
    if (!id) return;

    fetch(`/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBook(data);
        setSelectedImage(data.image_url || "/placeholder.png");
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleBorrow = async () => {
    if (!session?.user?.id) {
      alert("Please login to borrow books.");
      return;
    }

    setIsPending(true);

    try {
      const res = await fetch("/api/borrow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify({
          // user_id: session.user.id,
          book_id: book.id,
          qty,
        }),
      });

      // try to parse JSON, but guard against invalid JSON
      let data = {};
      try {
        data = await res.json();
      } catch (e) {
        console.warn("Failed to parse JSON response", e);
      }

      if (!res.ok) {
        const msg = data?.error || data?.message || `Request failed (${res.status})`;
        alert(msg);
        return;
      }
      // If server returned an acceptance message, show it; otherwise show friendly pending message
      const serverMessage = data?.message || "";
      if (/diterima/i.test(serverMessage)) {
        alert(serverMessage);
      } else {
        alert("Request submitted — you'll be notified when accepted.");
      }
    } catch (error) {
      console.error("Borrow error:", error);
      alert("Gagal melakukan request. Cek console untuk detail.");
    }
    finally {
      setIsPending(false);
    }
  };

  if (!book) {
    return (
      <div className="min-h-screen flex justify-center items-center text-blue-600 text-xl">
        Loading book...
      </div>
    );
  }

  const images = [
    book.image_url,
    book.image2,
    book.image3,
    book.image4
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 text-slate-800">

      {/* Navbar */}
      <nav className="bg-white/70 backdrop-blur-md border-b border-slate-200 fixed top-0 left-0 right-0 z-20 shadow-sm">
        <div className="max-w-screen-xl mx-auto p-4 flex  items-center">
          <img
            src="https://www.upload.ee/image/18777754/LogoTb.png"
            className="w-15"
          />
          <Link
            href="/dashboard"
            className="text-xl font-bold text-blue-700 hover:text-blue-800"
          >
            TbLibrary
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-screen-xl mx-auto px-4 pt-28 pb-20">

        {/* Back */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-800 mb-6"
        >
          <ArrowLeft size={18} /> Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-xl shadow overflow-hidden">
              <img
                src={selectedImage}
                className="w-200 h-200 object-cover shadow-5xl"
                alt="Cover"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-square rounded-lg overflow-hidden shadow-sm border ${img === selectedImage ? "border-blue-600" : "border-slate-200"
                      }`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt="thumbnail" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Book Info */}
          <div className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <h1 className="text-3xl font-bold text-blue-900">{book.title}</h1>
            <p className="text-md text-slate-600">{book.author && "By " + book.author}</p>
            <p className="text-sm text-slate-500">{book.category}</p>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Quantity</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                >
                  -
                </button>
                <span className="text-xl font-semibold">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-8 h-8 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleBorrow}
                disabled={isPending}
                className={`flex-1 py-3 rounded-xl shadow text-white
    ${isPending ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
  `}
              >
                {isPending ? "Pending..." : "Borrow Book"}
              </button>

              <button className="flex-1 bg-blue-100 text-blue-700 py-3 rounded-xl shadow hover:bg-blue-200">
                Bookmark
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
