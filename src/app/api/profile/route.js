import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return new Response(JSON.stringify({ error: "Invalid content type" }), { status: 400 });
    }

    const formData = await req.formData();
    const name = formData.get("name");
    const file = formData.get("avatar");
    const userId = formData.get("user_id");

    if (!userId) {
      return new Response(JSON.stringify({ error: "Missing user_id" }), { status: 400 });
    }

    let avatarUrl = null;

    if (file && file.size && file.name) {
      // ensure uploads folder exists
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.promises.mkdir(uploadsDir, { recursive: true });

      const filename = `${Date.now()}-${file.name.replaceAll(/\s+/g, "-")}`;
      const destPath = path.join(uploadsDir, filename);

      // file is a Blob; get arrayBuffer and write
      const arrayBuffer = await file.arrayBuffer();
      await fs.promises.writeFile(destPath, Buffer.from(arrayBuffer));

      avatarUrl = `/uploads/${filename}`;
    }

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      database: "tblibrary",
      port: 3307,
    });

    // Build update query dynamically
    const fields = [];
    const values = [];
    if (name) {
      fields.push("username = ?");
      values.push(name);
    }
    if (avatarUrl) {
      fields.push("avatar_url = ?");
      values.push(avatarUrl);
    }

    if (fields.length === 0) {
      await db.end();
      return new Response(JSON.stringify({ error: "Nothing to update" }), { status: 400 });
    }

    values.push(userId);

    const sql = `UPDATE users SET ${fields.join(", ")} WHERE id = ?`;
    await db.execute(sql, values);
    await db.end();

    return new Response(JSON.stringify({ message: "Profile updated", avatar_url: avatarUrl, name }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
