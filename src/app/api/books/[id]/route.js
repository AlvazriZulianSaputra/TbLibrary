import mysql from "mysql2/promise";

export async function GET(req, context) {
  try {
        const db = await mysql.createConnection({
          host: "localhost",
          user: "root",
          database: "tblibrary",
          port: 3307,
        });
    // FIX PARAMS HARUS DI-AWAIT
    const { id } = await context.params;

    const [rows] = await db.query("SELECT * FROM books WHERE id = ?", [id]);

    if (rows.length === 0) {
      return Response.json({ error: "Book not found" }, { status: 404 });
    }

    return Response.json(rows[0]); 
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Failed to fetch details" }, { status: 500 });
  }
}
