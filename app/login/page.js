'use client'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import Snowfall from '@/components/Snowfall'
import SnowDrifts from '@/components/SnowDrifts'
import HolidayDecor from '@/components/HolidayDecor'

export default function LoginPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center text-white p-8 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg.jpg')", filter: 'brightness(0.35) contrast(1.1)' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,1) 100%)',
        }}
      />

      <Snowfall density={70} />
      <SnowDrifts />
      <HolidayDecor page="login" />

      <div className="relative z-30 w-full max-w-md p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md text-center shadow-2xl">
        <div className="text-6xl mb-4">🐸</div>
        <h1 className="text-3xl font-black mb-2 text-green-400">Премия «Кока»</h1>
        <p className="text-gray-400 mb-8">
          Войди через Discord, чтобы предлагать кандидатов и голосовать
        </p>

        <button
          onClick={() => signIn('discord', { callbackUrl: '/' })}
          className="block w-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold py-4 rounded-xl text-lg transition"
        >
          Войти через Discord
        </button>

        <Link href="/" className="inline-block mt-6 text-sm text-gray-400 hover:text-white transition">
          ← На главную
        </Link>
      </div>
    </main>
  )
}