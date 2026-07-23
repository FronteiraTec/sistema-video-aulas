import { db } from './db'
import { request, requireFound } from './api'

const sorters = {
  recentes: (a, b) => new Date(b.lastActivityAt) - new Date(a.lastActivityAt),
  novos: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  populares: (a, b) => b.likes - a.likes,
  respondidos: (a, b) => b.repliesCount - a.repliesCount,
}

/** Tópicos fixados sempre no topo, independentemente da ordenação escolhida. */
const pinnedFirst = (sorter) => (a, b) => {
  if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
  return sorter(a, b)
}

export const listTopics = (filters = {}) =>
  request(() => {
    const { search = '', categoryId = 'todas', sort = 'recentes' } = filters
    const term = search.trim().toLowerCase()

    return db.forumTopics
      .filter((topic) => (categoryId === 'todas' ? true : topic.categoryId === categoryId))
      .filter((topic) =>
        term
          ? [topic.title, topic.body, topic.author?.name, ...(topic.tags ?? [])]
              .join(' ')
              .toLowerCase()
              .includes(term)
          : true,
      )
      .sort(pinnedFirst(sorters[sort] ?? sorters.recentes))
  })

export const getTopic = (idOrSlug) =>
  request(() => {
    const topic = requireFound(db.getTopic(idOrSlug), 'Tópico')
    return { topic, replies: db.getReplies(topic.id) }
  })

export const listForumCategories = () => request(() => db.forumCategories)

/** Ranking simples de participação, exibido na barra lateral do fórum. */
export const getTopContributors = (limit = 5) =>
  request(() => {
    const tally = new Map()
    const bump = (userId, amount) => tally.set(userId, (tally.get(userId) ?? 0) + amount)

    db.forumTopics.forEach((topic) => bump(topic.authorId, 3))
    db.forumTopics.forEach((topic) =>
      db.getReplies(topic.id).forEach((reply) => bump(reply.userId, 1)),
    )

    return [...tally.entries()]
      .map(([userId, score]) => ({ user: db.getUser(userId), score }))
      .filter((entry) => entry.user)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
  })

export const getTrendingTags = (limit = 8) =>
  request(() => {
    const tally = new Map()
    db.forumTopics.forEach((topic) =>
      (topic.tags ?? []).forEach((tag) => tally.set(tag, (tally.get(tag) ?? 0) + 1)),
    )
    return [...tally.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit)
  })
