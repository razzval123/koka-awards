'use client'

export default function HolidayDeco() {
  return (
    <>
      {/* Гирлянда сверху */}
      <div className="fixed top-0 left-0 right-0 z-20 flex justify-around pointer-events-none">
        {['🎄', '✨', '🎁', '❄️', '🔔', '✨', '🎄'].map((e, i) => (
          <span
            key={i}
            className="text-2xl md:text-3xl drop-shadow-lg opacity-80"
            style={{
              animation: `swing ${2 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
              transformOrigin: 'top center',
            }}
          >
            {e}
          </span>
        ))}
      </div>

      {/* Шары по бокам */}
      <div className="fixed left-2 top-1/3 z-10 text-4xl opacity-60 pointer-events-none select-none">🔴</div>
      <div className="fixed right-2 top-1/4 z-10 text-4xl opacity-60 pointer-events-none select-none">🟢</div>
      <div className="fixed left-4 bottom-1/3 z-10 text-3xl opacity-50 pointer-events-none select-none">🟡</div>
      <div className="fixed right-4 bottom-1/4 z-10 text-3xl opacity-50 pointer-events-none select-none">🔵</div>

      <style jsx>{`
        @keyframes swing {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
      `}</style>
    </>
  )
}