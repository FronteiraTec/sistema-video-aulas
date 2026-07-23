/**
 * Simulador de rede. Não existe back-end: cada consulta resolve os dados
 * locais depois de uma latência artificial, o que dá aos componentes um
 * ciclo de vida realista (carregando → sucesso/erro).
 */

const STORAGE_KEY = 'aula:demo-config'

const defaultConfig = { slowNetwork: false, forceError: false }

const readConfig = () => {
  try {
    return { ...defaultConfig, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') }
  } catch {
    return defaultConfig
  }
}

/** Usado pela página de Configurações para demonstrar os estados visuais. */
export const demoConfig = {
  get: readConfig,
  set: (partial) => {
    const next = { ...readConfig(), ...partial }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return next
  },
}

export class NotFoundError extends Error {
  constructor(what = 'Recurso') {
    super(`${what} não encontrado.`)
    this.name = 'NotFoundError'
    this.status = 404
  }
}

const randomBetween = (min, max) => Math.random() * (max - min) + min

/**
 * @param {() => T} resolver consulta síncrona sobre os dados mockados
 * @returns {Promise<T>}
 */
export const request = (resolver, { minDelay = 180, maxDelay = 420 } = {}) => {
  const { slowNetwork, forceError } = readConfig()
  const delay = slowNetwork ? randomBetween(1400, 2200) : randomBetween(minDelay, maxDelay)

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (forceError) {
        reject(new Error('Não conseguimos carregar estes dados. Verifique sua conexão.'))
        return
      }
      try {
        resolve(resolver())
      } catch (error) {
        reject(error)
      }
    }, delay)
  })
}

/** Lança 404 quando o recurso não existe, para a UI cair no estado de erro. */
export const requireFound = (value, what) => {
  if (!value) throw new NotFoundError(what)
  return value
}
