import mysql from "mysql2/promise";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return Response.json([], { status: 200 });
    }

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    const [rows] = await db.execute(
  `SELECT f.*, b.title, b.image_url AS image, b.price
   FROM favourites f
   JOIN books b ON f.book_id = b.id
   WHERE f.user_id = ?`,
  [session.user.id]
);


    return Response.json(rows, { status: 200 });
  } catch (err) {
    console.error("API ERROR:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(req) {
  const session = await getServerSession(authOptions);
  const { book_id } = await req.json();

  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "tblibrary",
    port: 3307,
  });

  await db.execute(
    `DELETE FROM favourites WHERE user_id = ? AND book_id = ?`,
    [session.user.id, book_id]
  );

  return Response.json({ success: true }, { status: 200 });
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  const { book_id } = await req.json();

  if (!session?.user?.id) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "tblibrary",
    port: 3307,
  });

  await db.execute(
    `INSERT INTO favourites (user_id, book_id) VALUES (?, ?)`,
    [session.user.id, book_id]
  );

  return Response.json({ message: "Bookmark added" }, { status: 200 });
}
