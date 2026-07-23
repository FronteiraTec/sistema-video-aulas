import { useCallback, useEffect, useRef, useState } from 'react'

const initialState = (key) => ({ data: null, loading: true, error: null, key })

/**
 * Executa uma consulta assíncrona e expõe o ciclo carregando/dados/erro.
 *
 * O alvo da consulta é identificado por `deps`. Quando ele muda, o estado é
 * reiniciado durante a renderização (padrão recomendado pelo React para
 * derivar estado de props) e as respostas em voo são descartadas.
 *
 * @param {() => Promise<T>} asyncFn
 * @param {unknown[]} deps dependências que identificam a consulta
 */
export function useAsync(asyncFn, deps = []) {
  const key = JSON.stringify(deps)
  const [state, setState] = useState(() => initialState(key))
  const [attempt, setAttempt] = useState(0)
  const requestId = useRef(0)

  if (state.key !== key) setState(initialState(key))

  useEffect(() => {
    const id = ++requestId.current
    let cancelled = false

    asyncFn()
      .then((data) => {
        if (!cancelled && id === requestId.current) setState({ data, loading: false, error: null, key })
      })
      .catch((error) => {
        if (!cancelled && id === requestId.current) setState({ data: null, loading: false, error, key })
      })

    return () => {
      cancelled = true
    }
    // `asyncFn` é recriada a cada render por definição; `key` é o contrato de
    // dependências declarado por quem usa o hook.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt])

  const reload = useCallback(() => {
    setState((current) => ({ ...current, loading: true, error: null }))
    setAttempt((value) => value + 1)
  }, [])

  return { data: state.data, loading: state.loading, error: state.error, reload }
}
