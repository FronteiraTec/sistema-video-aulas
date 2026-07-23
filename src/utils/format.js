/** Formatação de datas, durações e números — sempre em pt-BR. */

const LOCALE = 'pt-BR'

/** 4530 -> "1h 15min" · 428 -> "7min" */
export const formatDuration = (seconds = 0) => {
  const total = Math.max(0, Math.round(seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.round((total % 3600) / 60)
  if (hours && minutes) return `${hours}h ${minutes}min`
  if (hours) return `${hours}h`
  return `${minutes}min`
}

/** 742 -> "12:22" — formato de player. */
export const formatTimecode = (seconds = 0) => {
  const total = Math.max(0, Math.floor(seconds))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const pad = (n) => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`
}

/** 386 -> "6h 26min" */
export const formatMinutes = (minutes = 0) => formatDuration(minutes * 60)

export const formatNumber = (value = 0) => new Intl.NumberFormat(LOCALE).format(value)

/** 42800 -> "42,8 mil" */
export const formatCompact = (value = 0) =>
  new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 1 }).format(value)

export const formatDecimal = (value = 0, digits = 1) =>
  new Intl.NumberFormat(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value)

/** Aplica o `format` declarado em stats.json. */
export const formatStatValue = (value, format) => {
  switch (format) {
    case 'compact':
      return formatCompact(value)
    case 'decimal':
      return formatDecimal(value)
    case 'percent':
      return `${Math.round(value)}%`
    default:
      return formatNumber(value)
  }
}

export const formatDate = (iso, options = { day: '2-digit', month: 'short', year: 'numeric' }) => {
  if (!iso) return ''
  return new Intl.DateTimeFormat(LOCALE, options).format(new Date(iso))
}

export const formatDateTime = (iso) =>
  formatDate(iso, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

/**
 * "há 3 dias", "agora mesmo".
 * A data-base é fixa para que o mock não envelheça de forma estranha.
 */
const NOW = new Date('2026-07-22T14:00:00Z')

const RELATIVE_UNITS = [
  ['year', 60 * 60 * 24 * 365],
  ['month', 60 * 60 * 24 * 30],
  ['week', 60 * 60 * 24 * 7],
  ['day', 60 * 60 * 24],
  ['hour', 60 * 60],
  ['minute', 60],
]

export const formatRelativeTime = (iso) => {
  if (!iso) return ''
  const deltaSeconds = (new Date(iso).getTime() - NOW.getTime()) / 1000
  const abs = Math.abs(deltaSeconds)
  if (abs < 60) return 'agora mesmo'

  const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' })
  for (const [unit, secondsInUnit] of RELATIVE_UNITS) {
    if (abs >= secondsInUnit) {
      return rtf.format(Math.round(deltaSeconds / secondsInUnit), unit)
    }
  }
  return 'agora mesmo'
}

/** "Marina Alves" -> "MA" */
export const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

/**
 * Remove a marcação leve usada nos posts do fórum (**negrito**, `código`,
 * marcadores de lista) para gerar o resumo exibido nos cards.
 */
export const stripMarkdown = (text = '') =>
  text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*([-*]|\d+\.)\s+/gm, '')
    .replace(/\s*\n+\s*/g, ' ')
    .trim()

/** Corta o texto preservando a última palavra inteira. */
export const truncate = (text = '', max = 140) => {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max))}…`
}

export const pluralize = (count, singular, plural) =>
  `${formatNumber(count)} ${count === 1 ? singular : plural}`
