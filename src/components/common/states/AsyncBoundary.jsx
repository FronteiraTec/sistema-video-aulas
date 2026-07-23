import { AnimatePresence, motion } from 'framer-motion'
import { ErrorState } from './ErrorState'
import { fadeIn } from '../../../utils/motion'

/**
 * Concentra o trio carregando / erro / vazio de uma consulta assíncrona,
 * para que as páginas fiquem com o caminho feliz em evidência.
 *
 * @param {{ data: unknown, loading: boolean, error: Error|null, reload: () => void }} query
 * @param {React.ReactNode} skeleton conteúdo exibido durante o carregamento
 * @param {(data: unknown) => boolean} isEmpty define quando mostrar `empty`
 */
export function AsyncBoundary({ query, skeleton, isEmpty, empty, errorTitle, children }) {
  const { data, loading, error, reload } = query

  const key = loading ? 'loading' : error ? 'error' : isEmpty?.(data) ? 'empty' : 'content'

  const content = () => {
    if (loading) return skeleton ?? null
    if (error) return <ErrorState error={error} onRetry={reload} title={errorTitle} />
    if (isEmpty?.(data)) return empty ?? null
    return children(data)
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={key} variants={fadeIn} initial="hidden" animate="visible" exit={{ opacity: 0 }}>
        {content()}
      </motion.div>
    </AnimatePresence>
  )
}
