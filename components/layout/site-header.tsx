import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, Search } from 'lucide-react'

const navigation = [
  { name: '首页', href: '/' },
  { name: '发展历程', href: '/journey' },
  { name: '文章', href: '/writing' },
  { name: '项目', href: '/projects' },
  { name: '年度报告', href: '/reports' },
  { name: '知识库', href: '/knowledge' },
  { name: '关于', href: '/about' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">L</span>
            </div>
            <span className="font-bold text-lg">李文赫 · 个人公司</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <Search className="h-4 w-4" />
            <span className="sr-only">搜索</span>
          </Button>
          
          <Button variant="outline" size="sm" className="hidden md:inline-flex">
            联系我
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">菜单</span>
          </Button>
        </div>
      </div>
    </header>
  )
}