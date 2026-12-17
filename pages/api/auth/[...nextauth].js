import NextAuth from 'next-auth'
import DiscordProvider from 'next-auth/providers/discord'

export const authOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID,
      clientSecret: process.env.DISCORD_CLIENT_SECRET,
      issuer: 'https://discord.com',
      authorization: { params: { scope: 'identify guilds' } },
    }),
  ],
  callbacks: {
    async signIn({ account }) {
      try {
        const res = await fetch('https://discord.com/api/users/@me/guilds', {
          headers: { Authorization: `Bearer ${account.access_token}` },
        })
        const guilds = await res.json()
        console.log('=== ОТЛАДКА ===')
        console.log('DISCORD_GUILD_ID:', process.env.DISCORD_GUILD_ID)
        console.log('Серверы:', guilds.map(g => ({ id: g.id, name: g.name })))
        const ok = guilds.some(g => g.id === process.env.DISCORD_GUILD_ID)
        console.log('Совпадение:', ok)
        return ok
      } catch (e) {
        console.log('Ошибка:', e)
        return false
      }
    },
    async session({ session, token }) {
      session.user.id = token.sub
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}

export default NextAuth(authOptions)