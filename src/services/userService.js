import { db, CURRENT_USER_ID } from './db'
import { request } from './api'

export const getCurrentUser = () => db.getUser(CURRENT_USER_ID)

export const getProfile = () =>
  request(() => ({
    user: db.getUser(CURRENT_USER_ID),
    stats: db.stats.user,
    certificates: db.stats.certificates,
    enrolledCourses: db.courses.filter((course) => course.enrolled),
  }))

export const getDashboardData = () =>
  request(() => {
    const enrolled = db.courses.filter((course) => course.enrolled)

    return {
      stats: db.stats.user,
      weeklyProgress: db.stats.weeklyProgress,
      monthlyHours: db.stats.monthlyHours,
      categoryBreakdown: db.stats.categoryBreakdown,
      studyDays: db.stats.studyDays,
      upcoming: db.stats.upcoming,
      activities: db.stats.activities.map((activity) => ({
        ...activity,
        course: activity.courseId ? db.getCourse(activity.courseId) : null,
      })),
      continueWatching: enrolled
        .filter((course) => course.lastWatchedLessonId)
        .map((course) => ({ course, lesson: db.getLesson(course.lastWatchedLessonId) }))
        .filter((item) => item.lesson),
    }
  })

export const getPlatformStats = () => request(() => db.stats.platform)

export const getNotifications = () => request(() => db.notifications, { minDelay: 120, maxDelay: 260 })

export const getInstructor = (id) =>
  request(() => ({
    instructor: db.getUser(id),
    courses: db.courses.filter((course) => course.instructorId === id),
  }))
