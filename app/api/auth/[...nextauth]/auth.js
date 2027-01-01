import DiscordProvider from 'next-auth/providers/discord'

export const authOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.1583203061659336706,
      clientSecret: process.env.4nqa-oobQGqk_b0Qmsei-AZtglHpHzCY,
      authorization: { params: { scope: 'identify guilds' } },
    }),
  ],
  callbacks: {
    async signIn({ profile, account }) {
      try {
        const res = await fetch('https://discord.com/api/users/@me/guilds', {
          headers: { Authorization: `Bearer ${account.access_token}` },
        })
        const guilds = await res.json()
        const isMember = guilds.some(g => g.id === process.env.DISCORD_GUILD_ID)
        if (!isMember) return false
      } catch {
        return false
      }
      return true
    },
    async session({ session, token }) {
      session.user.id = token.sub
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}