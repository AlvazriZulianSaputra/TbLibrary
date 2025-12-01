"use server"

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import connection from "./database";


export async function storeUser(formData){
    const email = formData.get("email")
    const username = formData.get("username")
    const password = bcrypt.hashSync(formData.get("password"))

    await connection.execute(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, password]
    )
    redirect("/login")
}

    export async function getUserByEmail(email){
        const [users] = await connection.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        )

    if(!users.length){
        return null
    }{

        return users[0]
    }
    }
