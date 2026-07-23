import { useCallback, useMemo } from 'react'
import { ProgressContext } from './ProgressContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { db } from '../services/db'

/** Estado inicial: o que já vem marcado como concluído nos dados mockados. */
const initialCompleted = () =>
  db
    .getAllLessons()
    .filter((lesson) => lesson.completed)
    .map((lesson) => lesson.id)

const initialWatched = () =>
  Object.fromEntries(
    db.courses.filter((course) => course.lastWatchedLessonId).map((c) => [c.id, c.lastWatchedLessonId]),
  )

/**
 * Progresso do aluno. Como não há back-end, o estado vive em memória e é
 * espelhado no localStorage para sobreviver a um refresh.
 */
export function ProgressProvider({ children }) {
  const [completedIds, setCompletedIds] = useLocalStorage('aula:completed-lessons', initialCompleted)
  const [lastWatched, setLastWatched] = useLocalStorage('aula:last-watched', initialWatched)

  const completed = useMemo(() => new Set(completedIds), [completedIds])

  const isCompleted = useCallback((lessonId) => completed.has(lessonId), [completed])

  const setLessonCompleted = useCallback(
    (lessonId, value) => {
      setCompletedIds((current) => {
        const set = new Set(current)
        if (value) set.add(lessonId)
        else set.delete(lessonId)
        return [...set]
      })
    },
    [setCompletedIds],
  )

  const toggleLesson = useCallback(
    (lessonId) => setLessonCompleted(lessonId, !completed.has(lessonId)),
    [completed, setLessonCompleted],
  )

  const getCourseStats = useCallback(
    (courseId) => {
      const lessons = db.getCourseLessons(courseId)
      if (!lessons.length) return { completed: 0, total: 0, percent: 0, remainingSeconds: 0 }

      const done = lessons.filter((lesson) => completed.has(lesson.id))
      return {
        completed: done.length,
        total: lessons.length,
        percent: Math.round((done.length / lessons.length) * 100),
        remainingSeconds: lessons
          .filter((lesson) => !completed.has(lesson.id))
          .reduce((total, lesson) => total + lesson.duration, 0),
      }
    },
    [completed],
  )

  const getCourseProgress = useCallback((courseId) => getCourseStats(courseId).percent, [getCourseStats])

  /** Próxima aula não concluída — alvo do botão "Continuar". */
  const getResumeLessonId = useCallback(
    (courseId) => {
      const order = db.getLessonOrder(courseId)
      return (
        order.find((id) => !completed.has(id)) ?? lastWatched[courseId] ?? order[order.length - 1] ?? null
      )
    },
    [completed, lastWatched],
  )

  const markWatched = useCallback(
    (courseId, lessonId) => setLastWatched((current) => ({ ...current, [courseId]: lessonId })),
    [setLastWatched],
  )

  const resetCourse = useCallback(
    (courseId) => {
      const ids = new Set(db.getCourseLessons(courseId).map((lesson) => lesson.id))
      setCompletedIds((current) => current.filter((id) => !ids.has(id)))
    },
    [setCompletedIds],
  )

  const value = useMemo(
    () => ({
      completedIds,
      isCompleted,
      toggleLesson,
      setLessonCompleted,
      getCourseStats,
      getCourseProgress,
      getResumeLessonId,
      markWatched,
      lastWatched,
      resetCourse,
      totalCompleted: completedIds.length,
    }),
    [
      completedIds,
      isCompleted,
      toggleLesson,
      setLessonCompleted,
      getCourseStats,
      getCourseProgress,
      getResumeLessonId,
      markWatched,
      lastWatched,
      resetCourse,
    ],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}
