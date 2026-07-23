import { db } from './db'
import { request } from './api'

/**
 * Busca instantânea sobre cursos, módulos, aulas e tópicos do fórum.
 * Pontuação simples: título vale mais que descrição, prefixo vale mais que
 * ocorrência no meio da frase.
 */
const score = (text = '', term) => {
  const value = text.toLowerCase()
  if (!value.includes(term)) return 0
  if (value === term) return 100
  if (value.startsWith(term)) return 60
  return 25
}

const buildResults = (term) => {
  const results = []

  db.courses.forEach((course) => {
    const relevance =
      score(course.title, term) * 2 +
      score(course.tagline ?? '', term) +
      score(course.instructor?.name ?? '', term) +
      (course.tags ?? []).reduce((sum, tag) => sum + score(tag, term), 0)

    if (relevance > 0) {
      results.push({
        type: 'curso',
        id: course.id,
        title: course.title,
        subtitle: `${course.instructor?.name ?? 'Instrutor'} · ${course.lessonsCount} aulas`,
        to: `/cursos/${course.id}`,
        accent: course.category?.color,
        relevance,
      })
    }
  })

  db.courses.forEach((course) => {
    db.getCurriculum(course.id).forEach((module) => {
      const relevance = score(module.title, term) * 2 + score(module.summary ?? '', term)
      if (relevance > 0) {
        results.push({
          type: 'módulo',
          id: module.id,
          title: module.title,
          subtitle: course.title,
          to: `/cursos/${course.id}`,
          accent: course.category?.color,
          relevance,
        })
      }
    })
  })

  db.getAllLessons().forEach((lesson) => {
    const relevance = score(lesson.title, term) * 2 + score(lesson.description ?? '', term)
    if (relevance > 0) {
      results.push({
        type: 'aula',
        id: lesson.id,
        title: lesson.title,
        subtitle: lesson.course?.title ?? '',
        to: `/cursos/${lesson.courseId}/aula/${lesson.id}`,
        accent: lesson.course?.category?.color,
        relevance,
      })
    }
  })

  db.forumTopics.forEach((topic) => {
    const relevance = score(topic.title, term) * 2 + score(topic.body, term)
    if (relevance > 0) {
      results.push({
        type: 'fórum',
        id: topic.id,
        title: topic.title,
        subtitle: `${topic.author?.name ?? ''} · ${topic.repliesCount} respostas`,
        to: `/forum/${topic.id}`,
        accent: topic.category?.color,
        relevance,
      })
    }
  })

  return results.sort((a, b) => b.relevance - a.relevance)
}

export const search = (query, limit = 8) =>
  request(
    () => {
      const term = query.trim().toLowerCase()
      if (term.length < 2) return []
      return buildResults(term).slice(0, limit)
    },
    { minDelay: 120, maxDelay: 300 },
  )
