
import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, Play, Volume2 } from 'lucide-react'

interface MusicPlayerProps {
  started: boolean
}

export default function MusicPlayer({ started }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.55)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !started) return

    audio.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
  }, [started])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/perdon-camila.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {started && (
        <div className="fixed bottom-5 right-4 z-50 flex items-center gap-3 rounded-full border border-white/15 bg-black/75 px-4 py-3 shadow-2xl backdrop-blur-xl">
          <button
            onClick={toggleMusic}
            aria-label={playing ? 'Pausar música' : 'Reproducir música'}
            className="text-rose-200 hover:text-white transition"
          >
            {playing ? <Pause size={19} /> : <Play size={19} />}
          </button>

          <Music2 size={16} className="text-rose-200" />

          <div className="flex flex-col">
            <span className="text-[10px] tracking-widest text-white/50">
              REPRODUCIENDO
            </span>
            <span className="text-xs text-white">
              Perdón · Camila
            </span>
          </div>

          <Volume2 size={15} className="text-white/60" />

          <input
            aria-label="Volumen"
            className="audio-range w-14"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>
      )}
    </>
  )
}
