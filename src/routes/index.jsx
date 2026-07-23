import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'

/**
 * Cada página é carregada sob demanda: o bundle inicial fica pequeno e a
 * navegação continua instantânea depois do primeiro acesso.
 */
const HomePage = lazy(() => import('../pages/HomePage'))
const DashboardPage = lazy(() => import('../pages/DashboardPage'))
const CoursesPage = lazy(() => import('../pages/CoursesPage'))
const CourseDetailPage = lazy(() => import('../pages/CourseDetailPage'))
const LessonPage = lazy(() => import('../pages/LessonPage'))
const MyLearningPage = lazy(() => import('../pages/MyLearningPage'))
const ForumPage = lazy(() => import('../pages/ForumPage'))
const ForumTopicPage = lazy(() => import('../pages/ForumTopicPage'))
const ProfilePage = lazy(() => import('../pages/ProfilePage'))
const SettingsPage = lazy(() => import('../pages/SettingsPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />

        <Route path="cursos">
          <Route index element={<CoursesPage />} />
          <Route path=":courseId" element={<CourseDetailPage />} />
          <Route path=":courseId/aula/:lessonId" element={<LessonPage />} />
          <Route path=":courseId/aula" element={<LessonPage />} />
        </Route>

        <Route path="meu-aprendizado" element={<MyLearningPage />} />

        <Route path="forum">
          <Route index element={<ForumPage />} />
          <Route path=":topicId" element={<ForumTopicPage />} />
        </Route>

        <Route path="perfil" element={<ProfilePage />} />
        <Route path="configuracoes" element={<SettingsPage />} />

        {/* Rotas antigas/alternativas */}
        <Route path="courses" element={<Navigate to="/cursos" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
