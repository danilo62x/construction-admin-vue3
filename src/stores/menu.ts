import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Gestão de Obras',
      items: [
        { label: 'Projetos', icon: 'building', href: '/projetos' },
        { label: 'Tarefas', icon: 'clipboard', href: '/tarefas' },
      ],
    },
    {
      title: 'Pessoas',
      items: [
        { label: 'Equipe', icon: 'users', href: '/equipe' },
        { label: 'Clientes', icon: 'briefcase', href: '/clientes' },
      ],
    },
    {
      title: 'Financeiro',
      items: [
        { label: 'Despesas', icon: 'wallet', href: '/despesas' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
