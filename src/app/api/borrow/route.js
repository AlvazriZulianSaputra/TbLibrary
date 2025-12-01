import mysql from "mysql2/promise";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user;

    
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }
    
    const { book_id, qty } = await req.json();
    
    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

 await db.execute(
  "INSERT INTO borrow_requests (user_id, book_id, qty, status) VALUES (?, ?, ?, 'Pending')",
  [user.id, book_id, qty]
)

 await db.end();

    return new Response(JSON.stringify({ message: "Request berhasil dibuat" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Gagal membuat request" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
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
      SELECT br.id, br.qty, br.status, br.created_at,
             u.username AS username,
             b.title AS title
      FROM borrow_requests br
      JOIN users u ON br.user_id = u.id
      JOIN books b ON br.book_id = b.id
      ORDER BY br.id DESC
    `);

    await db.end();

    return new Response(JSON.stringify(rows), { 
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to fetch" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
