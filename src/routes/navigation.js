import {
  LuHouse,
  LuLayoutDashboard,
  LuLibraryBig,
  LuGraduationCap,
  LuMessagesSquare,
  LuCircleUser,
  LuSettings,
} from 'react-icons/lu'

/** Estrutura da navegação principal — consumida pela Sidebar e pelo Drawer. */
export const navigationSections = [
  {
    id: 'principal',
    label: 'Navegação',
    items: [
      { label: 'Início', to: '/', icon: LuHouse, end: true },
      { label: 'Dashboard', to: '/dashboard', icon: LuLayoutDashboard },
      { label: 'Cursos', to: '/cursos', icon: LuLibraryBig },
      { label: 'Meu Aprendizado', to: '/meu-aprendizado', icon: LuGraduationCap },
      { label: 'Fórum', to: '/forum', icon: LuMessagesSquare, badge: 'Novo' },
    ],
  },
  {
    id: 'conta',
    label: 'Conta',
    items: [
      { label: 'Perfil', to: '/perfil', icon: LuCircleUser },
      { label: 'Configurações', to: '/configuracoes', icon: LuSettings },
    ],
  },
]
