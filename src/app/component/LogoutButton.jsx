"use client"

import { signOut } from "next-auth/react"

export default function LogoutButton() {
    return (
      <button onClick={signOut} className="flex items-center gap-2 p-2 rounded hover:bg-slate-100 text-red-600">Log Out</button>
    )
}