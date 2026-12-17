'use client'
import { signOut } from 'next-auth/react'

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/' })}
      className="bg-white/10 hover:bg-red-500/30 px-4 py-2 rounded-lg border border-white/20 text-sm"
    >
      Выйти
    </button>
  )
}