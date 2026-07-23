/** Variantes de animação reutilizadas em todo o app (Framer Motion). */

const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE } },
}

/** Container que escalona a entrada dos filhos. */
export const stagger = (staggerChildren = 0.06, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
})

export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } },
}

/** Expansão de acordeão (módulos do curso). */
export const collapse = {
  hidden: { height: 0, opacity: 0, transition: { duration: 0.25, ease: EASE } },
  visible: { height: 'auto', opacity: 1, transition: { duration: 0.32, ease: EASE } },
}

export const springHover = { type: 'spring', stiffness: 400, damping: 30 }
