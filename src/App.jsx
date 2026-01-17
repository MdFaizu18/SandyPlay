"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Sun, Laugh, Music, Heart, Cherry, Music4, CloudRain, AlertCircle } from "lucide-react"
import sandy from "./assets/sandy2.png"
import happyAudio from "./assets/Happy.ogg"
import malikAudio from "./assets/Malik.ogg"
import konichivaAudio from "./assets/Konnichiva.ogg"
import sadAudio from "./assets/motivation.ogg"
import hindiAudio from "./assets/tune.ogg"
import devotionalAudio from "./assets/iraivan1.ogg"
import chupiAudio from "./assets/chupi.ogg"
import sad2Audio from "./assets/sad2.ogg"

// Mood data with icons and properties
const moods = [
  {
    id: "happy",
    label: "Happy",
    icon: Sun,
    emoji: "☀️",
    audio: happyAudio,
    color: "from-yellow-400 to-orange-400",
    glowColor: "shadow-yellow-400/50",
    caption: "When she felt most alive.",
    position: 0,
  },
  {
    id: "fun",
    label: "Chupi Chupi",
    icon: Laugh,
    emoji: "🎈",
    audio: chupiAudio,
    color: "from-pink-400 to-purple-400",
    glowColor: "shadow-pink-400/50",
    caption: 'When words were hard, she sang "Chupi Chupi".',
    position: 45,
  },
  {
    id: "hindi",
    label: "Hindi",
    icon: Music,
    emoji: "🎶",
    audio: hindiAudio,
    color: "from-amber-400 to-yellow-300",
    glowColor: "shadow-amber-400/50",
    caption: "A soulful friendship song for us.",
    position: 90,
  },
  {
    id: "sad",
    label: "Sad",
    icon: CloudRain,
    emoji: "🌧️",
    audio: sadAudio,
    color: "from-blue-400 to-indigo-500",
    glowColor: "shadow-blue-400/40",
    caption: "She sang when I got serupadi.",
    position: 180,
  },
  {
    id: "problem",
    label: "Problem",
    icon: AlertCircle,
    emoji: "🫧",
    audio: malikAudio,
    color: "from-slate-400 to-gray-500",
    glowColor: "shadow-slate-400/40",
    caption: "Her Manthara for tough times.",
    position: 225,
  },
  {
    id: "japanese",
    label: "Japanese",
    icon: Cherry,
    emoji: "🌸",
    audio: konichivaAudio,
    color: "from-pink-300 to-rose-300",
    glowColor: "shadow-pink-300/50",
    caption: "Sang under request ",
    position: 270,
  },
  {
    id: "devotional",
    label: "Devotional",
    icon: Heart,
    emoji: "🙏",
    audio: devotionalAudio,
    color: "from-green-400 to-teal-400",
    glowColor: "shadow-green-400/50",
    caption: "Devotional songs for my peace.",
    position: 315,
  },
  {
    id: "oldtamil",
    label: "Old Ones",
    icon: Music4,
    emoji: "🎵",
    audio: sad2Audio,
    color: "from-red-400 to-pink-400",
    glowColor: "shadow-red-400/50",
    caption: "Her timeless old Tamil Songs.",
    position: 135,
  }

];


export default function App() {
  const [showHero, setShowHero] = useState(true)
  const [activeMood, setActiveMood] = useState(moods[0] | null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showCaption, setShowCaption] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const audioRef = useRef(null)
  const captionTimeoutRef = useRef(null)
const [focusMoodId, setFocusMoodId] = useState(null)

  // Client-side only rendering
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Handle audio playback
  const handleMoodClick = (mood) => {
    if (activeMood?.id === mood.id && isPlaying) {
      // Pause current
      audioRef.current?.pause()
      setIsPlaying(false)
      setShowCaption(false)
      if (captionTimeoutRef.current) {
        clearTimeout(captionTimeoutRef.current)
      }
   } else {
  // Play new mood
  if (audioRef.current) {
    audioRef.current.pause()
    audioRef.current.src = mood.audio
    audioRef.current.play().catch((err) => console.log("Audio play failed:", err))
  }

  setActiveMood(mood)
  setIsPlaying(true)

  // TEMPORARY focus effect
  setFocusMoodId(mood.id)

  // Release orbs back to original position
  setTimeout(() => {
    setFocusMoodId(null)
  }, 1200) // 👈 tweak timing (1–1.5s feels perfect)

  // Show caption
  setShowCaption(true)
  if (captionTimeoutRef.current) {
    clearTimeout(captionTimeoutRef.current)
  }
  captionTimeoutRef.current = setTimeout(() => {
    setShowCaption(false)
  }, 4000)
}

  }

  // Handle audio end
  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      const handleEnded = () => {
        setIsPlaying(false)
        setShowCaption(false)
      }
      audio.addEventListener("ended", handleEnded)
      return () => audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  // Cleanup timeout
  useEffect(() => {
    return () => {
      if (captionTimeoutRef.current) {
        clearTimeout(captionTimeoutRef.current)
      }
    }
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <div className="min-h-screen relative">
      {/* Audio element */}
      <audio ref={audioRef} />

      {/* Hero Section */}
      {showHero && (
        <section className="h-screen flex items-center justify-center relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-pink-900 to-red-900" />

          <div className="relative z-10 text-center px-4 max-w-2xl mx-auto space-y-8">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent animate-[fadeIn_1s_ease-out]">
              Playgirl Sandy
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed text-balance animate-[fadeIn_1.5s_ease-out]">
              She never sang on stage… but somehow the songs found their way here
            </p>

            <button
              onClick={() => setShowHero(false)}
              className="group mt-8 px-8 py-4 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 animate-[fadeIn_2s_ease-out] inline-flex items-center gap-3"
            >
              <Play className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              Enter the Secret Playlist
            </button>
          </div>
        </section>
      )}

      {/* Main Music Experience */}
      {!showHero && (
        <>
        <div>
          <header className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-md border-b border-white/10 z-50">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <h2 className="text-white text-lg font-semibold">Sandyy !!</h2>
              <button
                onClick={() => {
                  setShowHero(true)
                  // Stop audio when going back to hero
                  audioRef.current?.pause()
                  setIsPlaying(false)
                  setShowCaption(false)
                }}
                className="text-sm text-white/80 hover:text-white transition-colors"
              >
                Back to Intro
              </button>
            </div>
          </header>
        </div>
          {/* Breathing background */}
          <div
            className={`fixed inset-0 bg-gradient-to-br  from-red-900 via-pink-900 to-red-900 transition-all duration-[3000ms] ${
              isPlaying ? "animate-[breathe_4s_ease-in-out_infinite]" : ""
            }`}
            style={{
              filter:
                activeMood?.id === "japanese"
                  ? "hue-rotate(20deg)"
                  : activeMood?.id === "devotional"
                    ? "brightness(1.1)"
                    : activeMood?.id === "oldtamil"
                      ? "sepia(0.2)"
                      : "none",
            }}
          />

          {/* Sakura particles for Japanese */}
          {isPlaying && activeMood?.id === "japanese" && (
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-2xl animate-[sakura_8s_linear_infinite]"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.8}s`,
                  }}
                >
                  🌸
                </div>
              ))}
            </div>
          )}

          <section className="min-h-screen flex items-center justify-center relative px-4 py-20">
            <div className="relative w-full max-w-4xl mx-auto">
              {/* Constellation Container */}
              <div className="relative h-[600px] md:h-[700px] flex items-center justify-center">
                {/* Central Image */}
                <div className="relative z-20">
                  <div
                    className={`relative transition-all duration-1000 ${
                      isPlaying ? "animate-[sway_3s_ease-in-out_infinite]" : ""
                    }`}
                  >
                    {/* Glow effect */}
                    {isPlaying && (
                      <div
                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${activeMood?.color || "from-purple-400 to-pink-400"} blur-3xl opacity-50 animate-[pulse-glow_2s_ease-in-out_infinite]`}
                      />
                    )}

                    {/* Image */}
                    <div
                      className={`relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 ${
                        isPlaying ? "border-white/50" : "border-white/20"
                      } shadow-2xl transition-all duration-500 ${isPlaying ? "scale-105" : "scale-100"}`}
                    >
                      <img
                        src={sandy}
                        alt="Sandy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Additional glow ring for Hindi */}
                    {isPlaying && activeMood?.id === "hindi" && (
                      <div
                        className="absolute inset-0 rounded-full border-2 border-amber-400/50 animate-[pulse-glow_2s_ease-in-out_infinite]"
                        style={{ transform: "scale(1.2)" }}
                      />
                    )}
                  </div>
                </div>

                {/* Floating Orbs */}
                {moods.map((mood, index) => {
                  const isActive = activeMood?.id === mood.id
                  const angle = (mood.position * Math.PI) / 180
                  const baseRadius = typeof window !== "undefined" && window.innerWidth < 768 ? 140 : 200
                 const isFocused = focusMoodId === mood.id
const radius = isFocused ? baseRadius * 0.7 : baseRadius

                  const x = Math.cos(angle) * radius
                  const y = Math.sin(angle) * radius
                  const Icon = mood.icon

                  return (
                    <button
                      key={mood.id}
                      onClick={() => handleMoodClick(mood)}
                      className={`absolute top-1/2 left-1/2 group transition-all duration-500 ${
  isActive ? "z-30" : "z-10"
}`}

                      style={{
                        transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                        animation: !isPlaying ? `float ${3 + index * 0.5}s ease-in-out infinite` : "none",
                        animationDelay: `${index * 0.2}s`,
                      }}
                    >
                      <div
                        className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${mood.color} flex items-center justify-center shadow-lg transition-all duration-300 ${
                          isActive && isPlaying
                            ? `scale-110 ${mood.glowColor} shadow-2xl`
                            : "group-hover:scale-125 group-hover:shadow-xl"
                        }`}
                      >
                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />

                        {/* Pulse ring when active */}
                        {isActive && isPlaying && (
                          <div
                            className={`absolute inset-0 rounded-full bg-gradient-to-br ${mood.color} animate-ping opacity-75`}
                          />
                        )}
                      </div>

                      {/* Label */}
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span className="text-xs md:text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                          {mood.label}
                        </span>
                      </div>
                    </button>
                  )
                })}

                {/* Memory Card Caption */}
                {showCaption && activeMood && (
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 z-40 animate-[fadeIn_0.5s_ease-out]">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 shadow-2xl">
                      <p className="text-sm md:text-base text-white/90 italic text-balance">
                        &ldquo;{activeMood.caption}&rdquo;
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

       
        </>
      )}
    </div>
  )
}
