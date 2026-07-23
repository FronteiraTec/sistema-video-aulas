import { createElement } from 'react'

/**
 * Renderiza um ícone recebido como valor (`as`), em vez de atribuí-lo a uma
 * variável local em maiúscula durante a renderização — padrão que o React
 * Compiler sinaliza como "criação de componente durante o render".
 *
 * @example <Icon as={getCategoryIcon('code')} size={18} />
 */
export function Icon({ as, ...props }) {
  return as ? createElement(as, props) : null
}
