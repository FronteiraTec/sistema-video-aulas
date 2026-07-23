/**
 * Camada de dados. Lê os JSON de `src/mocks`, normaliza e indexa uma única vez.
 * Tudo aqui é síncrono e somente leitura — o `api.js` adiciona a latência
 * simulada e os serviços de domínio expõem as consultas.
 */
import coursesRaw from '../mocks/courses.json'
import modulesRaw from '../mocks/modules.json'
import lessonsRaw from '../mocks/lessons.json'
import usersRaw from '../mocks/users.json'
import categoriesRaw from '../mocks/categories.json'
import commentsRaw from '../mocks/comments.json'
import forumTopicsRaw from '../mocks/forumTopics.json'
import forumRepliesRaw from '../mocks/forumReplies.json'
import forumCategoriesRaw from '../mocks/forumCategories.json'
import notificationsRaw from '../mocks/notifications.json'
import statsRaw from '../mocks/stats.json'

const indexById = (items) => new Map(items.map((item) => [item.id, item]))

const groupBy = (items, key) =>
  items.reduce((acc, item) => {
    const bucket = acc.get(item[key])
    if (bucket) bucket.push(item)
    else acc.set(item[key], [item])
    return acc
  }, new Map())

const byOrder = (a, b) => a.order - b.order

// --- Índices base -----------------------------------------------------------

const usersById = indexById(usersRaw)
const categoriesById = indexById(categoriesRaw)
const forumCategoriesById = indexById(forumCategoriesRaw)

const lessonsByModule = groupBy(lessonsRaw, 'moduleId')
const lessonsByCourse = groupBy(lessonsRaw, 'courseId')
const modulesByCourse = groupBy(modulesRaw, 'courseId')
const commentsByLesson = groupBy(commentsRaw, 'lessonId')
const repliesByTopic = groupBy(forumRepliesRaw, 'topicId')

// --- Cursos -----------------------------------------------------------------

/**
 * Campos derivados (duração, contagem de aulas/módulos) são recalculados a
 * partir do currículo real para que o mock nunca fique inconsistente.
 */
const buildCourse = (course) => {
  const modules = (modulesByCourse.get(course.id) ?? []).slice().sort(byOrder)
  const lessons = (lessonsByCourse.get(course.id) ?? []).slice()

  return {
    ...course,
    instructor: usersById.get(course.instructorId) ?? null,
    category: categoriesById.get(course.categoryId) ?? null,
    modulesCount: modules.length,
    lessonsCount: lessons.length,
    duration: lessons.reduce((total, lesson) => total + lesson.duration, 0),
    moduleIds: modules.map((m) => m.id),
  }
}

const courses = coursesRaw.map(buildCourse)
const coursesById = indexById(courses)
const coursesBySlug = new Map(courses.map((course) => [course.slug, course]))

const lessons = lessonsRaw.map((lesson) => ({
  ...lesson,
  course: coursesById.get(lesson.courseId) ?? null,
}))
const lessonsById = indexById(lessons)

const modules = modulesRaw.map((module) => ({
  ...module,
  lessons: (lessonsByModule.get(module.id) ?? []).slice().sort(byOrder),
}))
const modulesById = indexById(modules)

/** Currículo completo de um curso: módulos ordenados com suas aulas. */
const curriculumByCourse = new Map(
  courses.map((course) => [course.id, course.moduleIds.map((id) => modulesById.get(id))]),
)

/** Ordem linear de aulas — usada para "próxima" e "anterior" no player. */
const lessonOrderByCourse = new Map(
  courses.map((course) => [
    course.id,
    (curriculumByCourse.get(course.id) ?? []).flatMap((module) => module.lessons.map((l) => l.id)),
  ]),
)

// --- Fórum ------------------------------------------------------------------

const forumTopics = forumTopicsRaw.map((topic) => {
  const replies = repliesByTopic.get(topic.id) ?? []
  return {
    ...topic,
    author: usersById.get(topic.authorId) ?? null,
    category: forumCategoriesById.get(topic.categoryId) ?? null,
    lastActivityUser: usersById.get(topic.lastActivityUserId) ?? null,
    repliesCount: replies.length,
  }
})
const forumTopicsById = indexById(forumTopics)
const forumTopicsBySlug = new Map(forumTopics.map((topic) => [topic.slug, topic]))

const withAuthor = (item) => ({ ...item, user: usersById.get(item.userId) ?? null })

// --- Categorias com contagem real ------------------------------------------

const categories = categoriesRaw.map((category) => ({
  ...category,
  coursesCount: courses.filter((course) => course.categoryId === category.id).length,
}))

const forumCategories = forumCategoriesRaw.map((category) => ({
  ...category,
  topicsCount: forumTopics.filter((topic) => topic.categoryId === category.id).length,
}))

// --- API interna ------------------------------------------------------------

export const db = {
  courses,
  categories,
  forumCategories,
  forumTopics,
  users: usersRaw,
  stats: statsRaw,
  notifications: notificationsRaw.map((n) => ({ ...n, user: n.userId ? usersById.get(n.userId) : null })),

  getUser: (id) => usersById.get(id) ?? null,
  getCourse: (idOrSlug) => coursesById.get(idOrSlug) ?? coursesBySlug.get(idOrSlug) ?? null,
  getCategory: (idOrSlug) =>
    categories.find((category) => category.id === idOrSlug || category.slug === idOrSlug) ?? null,
  getModule: (id) => modulesById.get(id) ?? null,
  getLesson: (id) => lessonsById.get(id) ?? null,
  getCurriculum: (courseId) => curriculumByCourse.get(courseId) ?? [],
  getLessonOrder: (courseId) => lessonOrderByCourse.get(courseId) ?? [],
  getAllLessons: () => lessons,
  getCourseLessons: (courseId) => lessonsByCourse.get(courseId) ?? [],
  getComments: (lessonId) => (commentsByLesson.get(lessonId) ?? []).map(withAuthor),
  getTopic: (idOrSlug) => forumTopicsById.get(idOrSlug) ?? forumTopicsBySlug.get(idOrSlug) ?? null,
  getReplies: (topicId) => (repliesByTopic.get(topicId) ?? []).map(withAuthor),
  getForumCategory: (idOrSlug) =>
    forumCategories.find((category) => category.id === idOrSlug || category.slug === idOrSlug) ?? null,
}

export const CURRENT_USER_ID = 'u-100'
