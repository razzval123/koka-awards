import DiscordProvider from 'next-auth/providers/discord'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const authOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID,
      clientSecret: process.env.DISCORD_CLIENT_SECRET,
      authorization: { params: { scope: 'identify guilds' } },
    }),
  ],
  callbacks: {
    async signIn({ profile, account }) {
      try {
        // 1. Проверяем, что пользователь состоит на сервере
        const res = await fetch('https://discord.com/api/users/@me/guilds', {
          headers: { Authorization: `Bearer ${account.access_token}` },
        })
        const guilds = await res.json()
        const isMember = guilds.some(g => g.id === process.env.DISCORD_GUILD_ID)
        if (!isMember) return false

        // 2. Сохраняем или обновляем пользователя в базе
        const avatarUrl = profile.avatar
          ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
          : `https://cdn.discordapp.com/embed/avatars/${Number(profile.discriminator) % 5}.png`

        await prisma.user.upsert({
          where: { id: profile.id },
          update: {
            username: profile.username,
            avatar: avatarUrl,
          },
          create: {
            id: profile.id,
            username: profile.username,
            avatar: avatarUrl,
            isModerator: profile.id === '430347617306804235', // твой ID админа
          },
        })

        return true
      } catch (error) {
        console.error('Ошибка при входе:', error)
        return false
      }
    },
    async jwt({ token, profile, account }) {
      if (account && profile) {
        token.picture = profile.avatar
          ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
          : `https://cdn.discordapp.com/embed/avatars/${Number(profile.discriminator) % 5}.png`
        token.name = profile.username || token.name
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.sub
      session.user.image = token.picture
      session.user.name = token.name
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}