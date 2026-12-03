'use client'

import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX, Maximize2 } from 'lucide-react'

const VIDEOS = [
  { src: '/videos/tangara/tangara-2.mp4', titulo: 'Toboáguas' },
  { src: '/videos/tangara/tangara-1.mp4', titulo: 'Conheça o clube' },
  { src: '/videos/tangara/tangara-3.mp4', titulo: 'Praia e lazer' },
]

// Laterais inclinadas e o do meio em destaque (só no computador)
const POSE = [
  'sm:-rotate-6 sm:translate-y-8 sm:scale-90 sm:hover:rotate-0 sm:hover:translate-y-0 sm:hover:scale-95',
  'sm:z-10 sm:scale-105 sm:hover:scale-110',
  'sm:rotate-6 sm:translate-y-8 sm:scale-90 sm:hover:rotate-0 sm:hover:translate-y-0 sm:hover:scale-95',
]

function Video({ src, titulo, pose, atraso }: { src: string; titulo: string; pose: string; atraso: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [mudo, setMudo] = useState(true)

  // Toca quando aparece na tela e pausa quando sai
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.4 })
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  const alternarSom = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMudo(v.muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <div className={`snap-center shrink-0 w-[70vw] sm:w-auto transition-all duration-500 ${pose}`}>
      <div className="animate-flutuar" style={{ animationDelay: atraso }}>
        <div className="group relative rounded-[2rem] p-1.5 bg-gradient-to-br from-primary via-sky-400 to-secondary shadow-2xl">
          <div className="relative rounded-[1.6rem] overflow-hidden bg-black aspect-[9/16]">
            <video ref={ref} src={src} poster={src.replace(/.mp4$/, ".jpg")} muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-3 left-4 text-white text-sm font-semibold">{titulo}</p>
            <div className="absolute top-3 right-3 flex gap-2">
              <button type="button" onClick={alternarSom} aria-label={mudo ? 'Ativar som' : 'Desativar som'}
                className="w-9 h-9 rounded-full bg-black/45 backdrop-blur text-white flex items-center justify-center hover:bg-black/70 transition">
                {mudo ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button type="button" onClick={() => ref.current?.requestFullscreen?.()} aria-label="Tela cheia"
                className="w-9 h-9 rounded-full bg-black/45 backdrop-blur text-white flex items-center justify-center hover:bg-black/70 transition">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TangaraVideos() {
  return (
    <div className="flex sm:grid sm:grid-cols-3 gap-5 sm:gap-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory px-[15vw] sm:px-0 pb-6 sm:pb-12 pt-2 max-w-[900px] mx-auto -mx-4 sm:mx-auto [scrollbar-width:none]">
      {VIDEOS.map((v, i) => (
        <Video key={v.src} {...v} pose={POSE[i]} atraso={`${i * 0.6}s`} />
      ))}
    </div>
  )
}
