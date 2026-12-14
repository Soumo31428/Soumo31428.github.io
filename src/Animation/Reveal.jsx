import PropTypes from 'prop-types'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const axisByDirection = {
  up: { y: 48, x: 0 },
  down: { y: -48, x: 0 },
  left: { y: 0, x: 48 },
  right: { y: 0, x: -48 },
}

export default function Reveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  once = true,
  amount = 0.25,
  duration = 0.85,
}) {
  const reduceMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  )
  const axis = axisByDirection[direction] || axisByDirection.up
  const shouldReduceMotion = reduceMotion || isMobile

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px), (pointer: coarse)')
    const updateMode = (event) => setIsMobile(event.matches)

    setIsMobile(mediaQuery.matches)
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateMode)
      return () => mediaQuery.removeEventListener('change', updateMode)
    }

    mediaQuery.addListener(updateMode)
    return () => mediaQuery.removeListener(updateMode)
  }, [])

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: axis.y, x: axis.x }
      }
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: isMobile ? Math.min(duration, 0.35) : duration,
        delay: isMobile ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

Reveal.propTypes = {
  amount: PropTypes.number,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
  direction: PropTypes.oneOf(['up', 'down', 'left', 'right']),
  duration: PropTypes.number,
  once: PropTypes.bool,
}
