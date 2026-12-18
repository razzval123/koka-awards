const decorMap = {
  home: ['🎄', '🎅', '❄️', '🎁'],
  vote: ['⛄', '🔔', '❄️', '🎁'],
  submit: ['🎁', '🎄', '⛄', '🔔'],
  login: ['❄️', '🎄', '🔔', '🎁'],
  admin: ['🎅', '⛄', '🎁', '❄️'],
  leaderboard: ['🏆', '🎄', '🎁', '⛄'],
}

export default function HolidayDecor({ page = 'home' }) {
  const items = decorMap[page] || decorMap.home

  const positions = [
    { top: '8%', left: '5%', size: 'text-4xl', rotate: '-rotate-6' },
    { top: '14%', right: '6%', size: 'text-5xl', rotate: 'rotate-6' },
    { bottom: '18%', left: '7%', size: 'text-3xl', rotate: 'rotate-3' },
    { bottom: '22%', right: '8%', size: 'text-4xl', rotate: '-rotate-3' },
  ]

  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      {items.map((emoji, i) => (
        <span
          key={i}
          className={`absolute ${positions[i].size} ${positions[i].rotate} drop-shadow-[0_0_12px_rgba(255,255,255,0.35)] animate-pulse`}
          style={{ top: positions[i].top, left: positions[i].left, right: positions[i].right, bottom: positions[i].bottom }}
        >
          {emoji}
        </span>
      ))}
    </div>
  )
}