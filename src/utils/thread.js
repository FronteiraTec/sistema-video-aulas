/** Utilitários para transformar listas planas com `parentId` em árvores. */

const byDateAsc = (a, b) => new Date(a.createdAt) - new Date(b.createdAt)

/**
 * Monta a árvore de comentários/respostas a partir da lista plana.
 * Itens órfãos (pai inexistente) sobem para a raiz em vez de sumirem.
 */
export const buildThread = (items = []) => {
  const nodes = new Map(items.map((item) => [item.id, { ...item, children: [] }]))
  const roots = []

  for (const node of nodes.values()) {
    const parent = node.parentId ? nodes.get(node.parentId) : null
    if (parent) parent.children.push(node)
    else roots.push(node)
  }

  const sortDeep = (list) => {
    list.sort(byDateAsc)
    list.forEach((node) => sortDeep(node.children))
    return list
  }

  return sortDeep(roots)
}

/** Total de nós da árvore, incluindo respostas aninhadas. */
export const countThread = (nodes = []) =>
  nodes.reduce((total, node) => total + 1 + countThread(node.children), 0)
