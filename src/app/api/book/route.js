import mysql from "mysql2/promise";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req) {
  try {
    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    const [rows] = await db.execute("SELECT * FROM books ORDER BY id");
    await db.end();

    const books = rows.map((book) => ({
      ...book,
      image:
        book.image_url && book.image_url.trim() !== ""
          ? book.image_url
          : "/books/default-cover.jpg",
    }));

    console.log("Books from database:", books);

    return Response.json(books);
  } catch (error) {
    console.error("Database Error:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch books" }), {
      status: 500,
    });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    const body = await req.json();
    const { title, author, category, qty, image_url } = body;

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    await db.execute(
      "INSERT INTO books (title, author, category, qty, image_url) VALUES (?, ?, ?, ?, ?)",
      [title, author, category, qty || 0, image_url || ""]
    );

    await db.end();

    return new Response(JSON.stringify({ message: "Book created" }), {
      status: 201,
    });
  } catch (error) {
    console.error("Create Book Error:", error);
    return new Response(JSON.stringify({ error: "Failed to create book" }), {
      status: 500,
    });
  }
}

export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    const body = await req.json();
    const { id, qty } = body;

    if (!id || typeof qty !== "number") {
      return new Response(JSON.stringify({ error: "Invalid input" }), {
        status: 400,
      });
    }

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    await db.execute("UPDATE books SET qty = qty + ? WHERE id = ?", [qty, id]);
    await db.end();

    return new Response(JSON.stringify({ message: "Stock updated" }));
  } catch (error) {
    console.error("Update Stock Error:", error);
    return new Response(JSON.stringify({ error: "Failed to update stock" }), {
      status: 500,
    });
  }
}

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    const body = await req.json();
    const { id } = body;

    if (!id) {
      return new Response(JSON.stringify({ error: "Invalid input" }), {
        status: 400,
      });
    }

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    await db.execute("DELETE FROM books WHERE id = ?", [id]);
    await db.end();

    return new Response(JSON.stringify({ message: "Book deleted" }));
  } catch (error) {
    console.error("Delete Book Error:", error);
    return new Response(JSON.stringify({ error: "Failed to delete book" }), {
      status: 500,
    });
  }
}
