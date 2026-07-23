import { useCallback, useMemo, useState } from 'react'
import { UserContext } from './UserContext'
import { db } from '../services/db'
import { getCurrentUser } from '../services/userService'

/**
 * Sessão simulada: não há login. O usuário atual é fixo e as notificações
 * ficam em memória apenas para permitir marcar como lida.
 */
export function UserProvider({ children }) {
  const [user] = useState(getCurrentUser)
  const [notifications, setNotifications] = useState(() => db.notifications)

  const markAsRead = useCallback((id) => {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item)),
    )
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })))
  }, [])

  const value = useMemo(
    () => ({
      user,
      notifications,
      unreadCount: notifications.filter((item) => !item.read).length,
      markAsRead,
      markAllAsRead,
    }),
    [user, notifications, markAsRead, markAllAsRead],
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
