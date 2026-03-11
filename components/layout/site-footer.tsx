import Link from 'next/link'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

const footerLinks = {
  导航: [
    { name: '首页', href: '/' },
    { name: '发展历程', href: '/journey' },
    { name: '文章', href: '/writing' },
    { name: '项目', href: '/projects' },
    { name: '年度报告', href: '/reports' },
    { name: '知识库', href: '/knowledge' },
  ],
  资源: [
    { name: '关于', href: '/about' },
    { name: '联系', href: '/contact' },
    { name: '归档', href: '/archive' },
    { name: '隐私政策', href: '/privacy' },
    { name: '使用条款', href: '/terms' },
  ],
}

const socialLinks = [
  { name: 'GitHub', icon: Github, href: 'https://github.com' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
  { name: 'Email', icon: Mail, href: 'mailto:hello@example.com' },
]

export function SiteFooter() {
  return (
    <footer className="border-t py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">L</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">李文赫 · 个人公司</h3>
                <p className="text-sm text-muted-foreground">
                  个人即公司，人生发展轨迹即公司发展史
                </p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <link.icon className="h-5 w-5" />
                  <span className="sr-only">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} 李文赫 · 个人公司。保留所有权利。
          </p>
          <p className="mt-2">
            本网站基于 Next.js、TypeScript 和 Tailwind CSS 构建。
          </p>
        </div>
      </div>
    </footer>
  )
}