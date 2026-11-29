
import { motion } from 'framer-motion'
import { ChevronDown, Heart } from 'lucide-react'

interface FilmIntroProps {
  onStart: () => void
}

export default function FilmIntro({ onStart }: FilmIntroProps) {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">

      <div className="absolute inset-0">
        <img
          src="/images/portada.jpg"
          alt="Un recuerdo especial"
          className="h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#160c10]/65 to-[#100b0d]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8 }}
        className="relative z-10 max-w-md"
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-10 flex justify-center"
        >
          <Heart
            size={27}
            strokeWidth={1}
            className="text-rose-200"
          />
        </motion.div>

        <p className="mb-5 text-[10px] tracking-[0.5em] text-rose-200/70">
          UNA HISTORIA QUE MERECE SER CONTADA
        </p>

        <h1 className="text-glow text-5xl leading-tight text-white sm:text-6xl">
          Lo que aún
          <br />
          quisiera
          <br />
          <span className="italic text-rose-200">decirte...</span>
        </h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 90 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="mx-auto my-9 h-px bg-rose-200/70"
        />

        <p className="mx-auto max-w-xs text-sm leading-7 text-white/65">
          Hay palabras que a veces tardan en salir,
          pero que merecen ser dichas desde el corazón.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="mt-12 rounded-full border border-rose-200/40 bg-rose-100/10 px-9 py-4 text-xs tracking-[0.25em] text-rose-100 backdrop-blur-md transition hover:bg-rose-100/20"
        >
          COMENZAR ESTA HISTORIA
        </motion.button>

        <p className="mt-5 text-[10px] tracking-wider text-white/35">
          UNA PEQUEÑA SORPRESA PARA TI
        </p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-7 z-10 text-white/40"
      >
        <ChevronDown size={21} />
      </motion.div>
    </section>
  )
}
