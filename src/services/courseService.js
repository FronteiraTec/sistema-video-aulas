import { db } from './db'
import { request, requireFound } from './api'

const matches = (course, term) => {
  const haystack = [course.title, course.tagline, course.description, course.instructor?.name, ...(course.tags ?? [])]
  return haystack.join(' ').toLowerCase().includes(term)
}

const sorters = {
  relevantes: (a, b) => b.studentsCount - a.studentsCount,
  recentes: (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
  avaliados: (a, b) => b.rating - a.rating,
  duracao: (a, b) => a.duration - b.duration,
}

/**
 * @param {{ search?: string, categoryId?: string, level?: string, sort?: keyof sorters }} filters
 */
export const listCourses = (filters = {}) =>
  request(() => {
    const { search = '', categoryId = 'todas', level = 'todos', sort = 'relevantes' } = filters
    const term = search.trim().toLowerCase()

    return db.courses
      .filter((course) => (categoryId === 'todas' ? true : course.categoryId === categoryId))
      .filter((course) => (level === 'todos' ? true : course.level === level))
      .filter((course) => (term ? matches(course, term) : true))
      .sort(sorters[sort] ?? sorters.relevantes)
  })

export const getFeaturedCourses = (limit = 3) =>
  request(() => db.courses.filter((course) => course.featured).slice(0, limit))

export const getLatestCourses = (limit = 4) =>
  request(() =>
    db.courses
      .slice()
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
      .slice(0, limit),
  )

export const getEnrolledCourses = () => request(() => db.courses.filter((course) => course.enrolled))

export const getCourse = (idOrSlug) =>
  request(() => requireFound(db.getCourse(idOrSlug), 'Curso'))

/** Curso + currículo completo, usado na página de aula. */
export const getCourseWithCurriculum = (idOrSlug) =>
  request(() => {
    const course = requireFound(db.getCourse(idOrSlug), 'Curso')
    return { course, curriculum: db.getCurriculum(course.id) }
  })

export const getLesson = (courseIdOrSlug, lessonId) =>
  request(() => {
    const course = requireFound(db.getCourse(courseIdOrSlug), 'Curso')
    const order = db.getLessonOrder(course.id)
    const targetId = lessonId ?? course.lastWatchedLessonId ?? order[0]
    const lesson = requireFound(db.getLesson(targetId), 'Aula')

    const index = order.indexOf(lesson.id)
    return {
      lesson,
      module: db.getModule(lesson.moduleId),
      previousLessonId: index > 0 ? order[index - 1] : null,
      nextLessonId: index >= 0 && index < order.length - 1 ? order[index + 1] : null,
      position: index + 1,
      total: order.length,
    }
  })

export const getLessonComments = (lessonId) => request(() => db.getComments(lessonId))

export const listCategories = () => request(() => db.categories)

/** Cursos relacionados: mesma categoria, excluindo o atual. */
export const getRelatedCourses = (courseId, limit = 3) =>
  request(() => {
    const course = db.getCourse(courseId)
    if (!course) return []
    return db.courses
      .filter((item) => item.id !== courseId && item.categoryId === course.categoryId)
      .concat(db.courses.filter((item) => item.id !== courseId && item.categoryId !== course.categoryId))
      .slice(0, limit)
  })
