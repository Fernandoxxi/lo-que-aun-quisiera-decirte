
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Heart, Sparkles } from 'lucide-react'

import FilmIntro from './components/FilmIntro'
import MusicPlayer from './components/MusicPlayer'

const photos = Array.from({ length: 16 }, (_, i) => ({
  src: `/images/recuerdo-${String(i + 1).padStart(2, '0')}.jpg`,
  number: String(i + 1).padStart(2, '0'),
}))

const fade = {
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.7 },
}

function App() {
  const [started, setStarted] = useState(false)
  const [scene, setScene] = useState(0)
  const [letterOpen, setLetterOpen] = useState(false)

  const nextScene = () => {
    setScene((current) => Math.min(current + 1, 3))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const previousScene = () => {
    setScene((current) => Math.max(current - 1, 0))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#100b0d] text-white">

      <div className="film-grain" />
      <div className="film-vignette" />

      <MusicPlayer started={started} />

      {!started ? (
        <FilmIntro onStart={() => setStarted(true)} />
      ) : (
        <AnimatePresence mode="wait">

          {scene === 0 && (
            <motion.section
              key="memories"
              {...fade}
              className="relative min-h-screen px-5 py-20"
            >
              <div className="mx-auto max-w-4xl">

                <div className="mb-14 text-center">
                  <Sparkles className="mx-auto mb-5 text-rose-200" />

                  <p className="mb-4 text-[10px] tracking-[0.4em] text-rose-200/60">
                    CAPÍTULO I
                  </p>

                  <h2 className="text-4xl italic text-rose-100 sm:text-5xl">
                    Nuestros recuerdos
                  </h2>

                  <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-white/50">
                    Hay momentos que, por más que pase el tiempo,
                    siempre tendrán un lugar especial.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                  {photos.map((photo, index) => (
                    <motion.div
                      key={photo.number}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index % 4) * 0.1 }}
                      className="photo-card"
                      style={{
                        transform: `rotate(${index % 2 === 0 ? '-2deg' : '2deg'})`,
                      }}
                    >
                      <img
                        src={photo.src}
                        alt={`Recuerdo ${photo.number}`}
                        loading="lazy"
                        className="aspect-[3/4]"
                      />

                      <p className="mt-2 text-center font-serif text-xs text-[#45312d]">
                        Recuerdo {photo.number}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-16 text-center">
                  <p className="text-sm italic text-rose-100/70">
                    Cada fotografía guarda un pedacito de nuestra historia.
                  </p>

                  <button
                    onClick={nextScene}
                    className="mt-9 inline-flex items-center gap-3 rounded-full border border-rose-200/30 px-8 py-4 text-xs tracking-widest text-rose-100 transition hover:bg-rose-100/10"
                  >
                    CONTINUAR <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {scene === 1 && (
            <motion.section
              key="letter"
              {...fade}
              className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center"
            >
              <p className="mb-5 text-[10px] tracking-[0.4em] text-rose-200/60">
                CAPÍTULO II
              </p>

              <h2 className="mb-5 text-4xl italic text-rose-100">
                Hay algo que quiero decirte
              </h2>

              <p className="mb-14 max-w-xs text-sm leading-7 text-white/50">
                No quiero esconder mis sentimientos detrás del silencio.
                Hay algo que necesito expresarte sinceramente.
              </p>

              <motion.button
                onClick={() => setLetterOpen(!letterOpen)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="floating relative flex h-44 w-64 items-center justify-center rounded-md border border-rose-200/30 bg-gradient-to-br from-[#6d303e] to-[#321720] shadow-2xl"
              >
                <Heart size={35} className="text-rose-200" strokeWidth={1} />

                <span className="absolute bottom-4 text-[10px] tracking-[0.3em] text-rose-100/70">
                  {letterOpen ? 'CERRAR CARTA' : 'ABRIR CARTA'}
                </span>
              </motion.button>

              <AnimatePresence>
                {letterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 30, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: 20, height: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mt-10 w-full max-w-lg overflow-hidden rounded-sm border border-rose-100/15 bg-[#f0e4d8] p-7 text-left text-[#49302f] shadow-2xl sm:p-12"
                  >
                    <p className="mb-7 font-serif text-xl italic">
                      Para ti...
                    </p>

                    <div className="space-y-5 font-serif text-sm leading-8">
                      <p>
                        No sé si estas palabras llegarán en el momento
                        adecuado, pero necesitaba encontrar una manera
                        de expresarte lo que llevo dentro.
                      </p>

                      <p>
                        Quiero pedirte perdón de corazón por mis errores,
                        por las veces en las que no supe actuar como
                        debía y por todo aquello que pudo haberte
                        lastimado.
                      </p>

                      <p>
                        No quiero justificarme ni buscar excusas.
                        Reconozco que tengo cosas que mejorar y que
                        no basta con decirlo. Quiero trabajar en mí,
                        aprender de lo sucedido y demostrar con hechos
                        que puedo ser una mejor persona.
                      </p>

                      <p>
                        No espero que estas palabras solucionen todo
                        ni que olvides lo ocurrido. Sé que los cambios
                        verdaderos necesitan tiempo y constancia.
                      </p>

                      <p>
                        Simplemente quería que supieras que lo siento
                        y que lo que vivimos sigue siendo importante
                        para mí.
                      </p>

                      <p className="pt-5 italic">
                        Con cariño,
                        <br />
                        Alguien que sinceramente desea mejorar.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {letterOpen && (
                <button
                  onClick={nextScene}
                  className="mt-10 inline-flex items-center gap-3 rounded-full border border-rose-200/30 px-8 py-4 text-xs tracking-widest text-rose-100 hover:bg-rose-100/10"
                >
                  CONTINUAR <ArrowRight size={16} />
                </button>
              )}
            </motion.section>
          )}

          {scene === 2 && (
            <motion.section
              key="promise"
              {...fade}
              className="flex min-h-screen flex-col items-center justify-center px-7 py-20 text-center"
            >
              <Heart size={30} className="mb-8 text-rose-200" />

              <p className="mb-5 text-[10px] tracking-[0.4em] text-rose-200/60">
                CAPÍTULO III
              </p>

              <h2 className="mb-10 text-4xl italic text-rose-100">
                Lo que quiero cambiar
              </h2>

              <div className="max-w-md space-y-8 text-sm leading-7 text-white/65">
                <p>
                  Quiero aprender a escuchar mejor, comprender
                  y no dar por sentado lo que realmente importa.
                </p>

                <p>
                  Quiero que mis acciones hablen más fuerte
                  que cualquier promesa que pueda hacerte.
                </p>

                <p>
                  Quiero crecer, reconocer mis errores y esforzarme
                  por no repetir aquello que nos hizo daño.
                </p>
              </div>

              <button
                onClick={nextScene}
                className="mt-14 inline-flex items-center gap-3 rounded-full border border-rose-200/30 px-8 py-4 text-xs tracking-widest text-rose-100 hover:bg-rose-100/10"
              >
                CONTINUAR <ArrowRight size={16} />
              </button>
            </motion.section>
          )}

          {scene === 3 && (
            <motion.section
              key="ending"
              {...fade}
              className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-7 py-20 text-center"
            >
              <img
                src="/images/portada.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-[#100b0d]/80 via-[#100b0d]/70 to-[#100b0d]" />

              <div className="relative z-10 max-w-md">
                <Sparkles className="mx-auto mb-9 text-rose-200" />

                <p className="mb-6 text-[10px] tracking-[0.4em] text-rose-200/60">
                  ANTES DE TERMINAR...
                </p>

                <h2 className="mb-9 text-4xl italic leading-tight text-rose-100 sm:text-5xl">
                  No sé qué nos depara el futuro...
                </h2>

                <div className="space-y-6 text-sm leading-8 text-white/65">
                  <p>
                    No quiero apresurarte, ni pedirte que tomes
                    una decisión ahora.
                  </p>

                  <p>
                    Si algún día te nace conversar, escucharnos
                    y hablar de todo con tranquilidad, me gustaría
                    tener esa oportunidad.
                  </p>

                  <p>
                    Mientras tanto, quiero respetar tu espacio
                    y demostrar con mis acciones que mis palabras
                    son sinceras.
                  </p>
                </div>

                <div className="my-12 h-px w-20 mx-auto bg-rose-200/40" />

                <p className="text-xl italic text-rose-100">
                  Gracias por tomarte el tiempo de leerme.
                </p>

                <Heart className="mx-auto mt-9 text-rose-200/70" size={22} />
              </div>
            </motion.section>
          )}

        </AnimatePresence>
      )}

      {started && (
        <div className="fixed bottom-5 left-4 z-40 flex gap-2">
          {scene > 0 && (
            <button
              onClick={previousScene}
              aria-label="Escena anterior"
              className="rounded-full border border-white/15 bg-black/60 p-3 text-white/70 backdrop-blur"
            >
              <ArrowLeft size={17} />
            </button>
          )}

          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-2 backdrop-blur">
            {[0, 1, 2, 3].map((step) => (
              <span
                key={step}
                className={`h-1.5 rounded-full transition-all ${
                  scene === step
                    ? 'w-6 bg-rose-200'
                    : 'w-1.5 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </main>
  )
}

export default App
