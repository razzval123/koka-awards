export default function SnowDrifts() {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-10">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-20 md:h-28">
        <path
          fill="#ffffff"
          fillOpacity="0.95"
          d="M0,64 C180,120 360,40 540,64 C720,88 900,16 1080,48 C1260,80 1380,96 1440,64 L1440,120 L0,120 Z"
        />
        <path
          fill="#e2f0ff"
          fillOpacity="0.9"
          d="M0,88 C200,120 400,80 600,96 C800,112 1000,72 1200,88 C1320,96 1400,104 1440,88 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  )
}