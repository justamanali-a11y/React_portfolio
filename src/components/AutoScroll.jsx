
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

export default function AutoScroll() {
  const [isPaused, setIsPaused] = useState(false)
  const pausedRef = useRef(false)

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  useEffect(() => {
    let animationId
    let lastTime = 0

    const speed = 50

    const scrollPage = (time) => {
      if (!lastTime) lastTime = time

      const delta = Math.min(time - lastTime, 100)
      lastTime = time

      if (pausedRef.current) {
        animationId = requestAnimationFrame(scrollPage)
        return
      }

      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight

      if (maxScroll <= 0 || window.scrollY >= maxScroll) {
        return
      }

      window.scrollBy({
        top: (speed * delta) / 1000,
        behavior: 'instant'
      })

      animationId = requestAnimationFrame(scrollPage)
    }

    const startTimer = requestAnimationFrame(scrollPage)

    return () => {
      cancelAnimationFrame(startTimer)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={() => setIsPaused(prev => !prev)}
      className="fixed bottom-6 right-6 z-[9999] flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-orange-500 px-5 py-3 text-white shadow-xl"
    >
      {isPaused ? (
        <>
          <Play size={17} />
          Resume Scroll
        </>
      ) : (
        <>
          <Pause size={17} />
          Pause Scroll
        </>
      )}
    </motion.button>
  )
}
