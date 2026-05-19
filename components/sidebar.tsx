'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, BookMarked, Plus, RotateCcw, LayoutGrid } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const items = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutGrid,
  },
  {
    title: 'Books',
    href: '/books',
    icon: BookOpen,
  },
  {
    title: 'Issue Book',
    href: '/issue',
    icon: Plus,
  },
  {
    title: 'Return Book',
    href: '/return',
    icon: RotateCcw,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col hidden md:flex min-h-screen pt-6 px-4 py-8 gap-8">
      <div className="px-2 flex items-center gap-2">
        <BookMarked className="h-6 w-6 text-primary" />
        <span className="font-bold text-lg">LibraryHub</span>
      </div>

      <nav className="flex-1 space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className="w-full justify-start gap-3"
              >
                <Icon className="h-4 w-4" />
                <span>{item.title}</span>
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="pt-4 border-t border-sidebar-border text-xs text-muted-foreground text-center">
        <p>Library Management v1.0</p>
      </div>
    </aside>
  )
}
