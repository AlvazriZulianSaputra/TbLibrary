import mysql from "mysql2/promise";

export async function PATCH(req, { params }) {
  try {
    const id = (await params).id
    const { status } = await req.json();

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    // Update status request
    await db.execute(
      "UPDATE borrow_requests SET status = ? WHERE id = ?",
      [status, id]
    );

    // ================= Tambahan untuk membuat notifikasi =================

    // Ambil data request yang di-update (termasuk judul buku dan qty)
    const [[request]] = await db.execute(
      `SELECT br.user_id, br.book_id, br.qty, b.title AS book_title
       FROM borrow_requests br
       JOIN books b ON br.book_id = b.id
       WHERE br.id = ?`,
      [id]
    );

    // Buat pesan notifikasi otomatis yang lebih rinci ketika diterima
    let message = "Maaf, permintaan peminjaman bukumu DITOLAK.";
    if (status === "accepted") {
      const borrowPeriodDays = 7; // default masa pinjam
      const finePerDay = 1000; // denda per hari per buku (Rp)

      message = `Permintaan peminjaman buku "${request.book_title}" (jumlah: ${request.qty}) telah DITERIMA.\n\n` +
        `Peraturan peminjaman:\n` +
        `- Masa pinjam: ${borrowPeriodDays} hari sejak tanggal persetujuan.\n` +
        `- Denda keterlambatan: Rp ${finePerDay.toLocaleString("id-ID")} per hari per buku.\n` +
        `- Harap jaga kondisi buku; kehilangan atau kerusakan akan dikenakan penggantian sesuai ketentuan.\n\n` +
        `Harap kembalikan tepat waktu. Terima kasih.`;
    }

    // Masukkan notifikasi ke tabel notifications
    await db.execute(
      "INSERT INTO notifications (user_id, message) VALUES (?, ?)",
      [request.user_id, message]
    );

    // ====================================================================

    return new Response(JSON.stringify({ message: "Status updated" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Update failed" }), {
      status: 500,
    });
  }
}

export async function GET() {
  try {
    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    const [rows] = await db.execute(`
      SELECT borrow_requests.id,
             borrow_requests.qty,
             borrow_requests.status,
             borrow_requests.created_at,
             users.username AS username,
             books.title AS book_title
      FROM borrow_requests
      JOIN users ON borrow_requests.user_id = users.id
      JOIN books ON borrow_requests.book_id = books.id
      ORDER BY borrow_requests.id DESC
    `);

    console.log('test', rows)

    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to fetch" }), {
      status: 500,
    });
  }
}
