import { useCallback, useMemo, useState } from 'react'
import { buildThread, countThread } from '../utils/thread'
import { useUser } from '../contexts/UserContext'

let localId = 0
const nextId = () => `local-${++localId}`

/**
 * Estado de uma conversa (comentários de aula ou respostas do fórum).
 *
 * Como não há back-end, o que o usuário cria nesta sessão vive em `drafts` e
 * as curtidas em `likes`. Os dois são sobrepostos à lista vinda do serviço no
 * momento da renderização — assim não é preciso copiar props para o estado
 * nem ressincronizar quando a consulta muda de alvo.
 */
export function useThread(initialItems) {
  const { user } = useUser()
  const [drafts, setDrafts] = useState([])
  const [likes, setLikes] = useState({})

  const addReply = useCallback(
    (parentId, body) => {
      setDrafts((current) => [
        ...current,
        {
          id: nextId(),
          parentId,
          userId: user.id,
          user,
          body,
          createdAt: new Date().toISOString(),
          likes: 0,
          likedByMe: false,
          isLocal: true,
        },
      ])
    },
    [user],
  )

  const toggleLike = useCallback((id) => {
    setLikes((current) => ({ ...current, [id]: !current[id] }))
  }, [])

  const thread = useMemo(() => {
    const source = [...(initialItems ?? []), ...drafts]

    const applyLike = (item) => {
      if (!(item.id in likes)) return item
      const flipped = likes[item.id]
      // `flipped` indica que o usuário inverteu o estado original da curtida.
      const likedByMe = flipped ? !item.likedByMe : item.likedByMe
      return {
        ...item,
        likedByMe,
        likes: item.likes + (likedByMe === item.likedByMe ? 0 : likedByMe ? 1 : -1),
      }
    }

    return buildThread(source.map(applyLike))
  }, [initialItems, drafts, likes])

  return {
    thread,
    total: useMemo(() => countThread(thread), [thread]),
    addReply,
    toggleLike,
    currentUserId: user.id,
  }
}
