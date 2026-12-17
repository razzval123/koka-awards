export async function GET() {
  try {
    const res = await fetch(
      `https://discord.com/api/guilds/${process.env.DISCORD_GUILD_ID}/members?limit=1000`,
      {
        headers: {
          Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
        },
      }
    )
    if (!res.ok) {
      const err = await res.text()
      return Response.json({ error: 'Discord API: ' + err }, { status: 500 })
    }
    const members = await res.json()
    const result = members
      .map(m => ({
        id: m.user.id,
        username: m.nick || m.user.global_name || m.user.username,
        avatar: m.user.avatar
          ? `https://cdn.discordapp.com/avatars/${m.user.id}/${m.user.avatar}.png`
          : null,
      }))
      .sort((a, b) => a.username.localeCompare(b.username))
    return Response.json(result)
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}