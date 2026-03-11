import { Button } from '@/components/ui/button'
import { ArrowLeft, Mail, MapPin, Globe, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="mb-12">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold tracking-tight">关于我</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          地质学研究者，技术探索者，终身学习者。
        </p>
      </div>

      {/* Hero */}
      <div className="grid lg:grid-cols-3 gap-12 mb-16">
        <div className="lg:col-span-2">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2>个人即公司</h2>
            <p>
              我将自己视为一家正在发展的公司。这家公司的产品是我的知识、技能和研究成果，
              客户是学术界和社会，股东是我未来的自己。
            </p>
            
            <h3>核心使命</h3>
            <p>
              通过地质学研究理解地球历史，通过技术探索构建个人数字资产，
              通过持续学习实现个人成长。
            </p>
            
            <h3>研究重点</h3>
            <p>
              专注于埃迪卡拉纪深水氮循环与有机碳地球化学研究。
              探索早期地球环境演化与生命演化的关系。
            </p>
            
            <h3>技术兴趣</h3>
            <p>
              探索现代Web技术栈，构建可持续的个人知识管理系统。
              关注AI在科研中的应用，特别是自然语言处理与数据分析。
            </p>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="rounded-2xl border p-6">
            <h3 className="font-semibold text-lg mb-4">基本信息</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">地质学研究生</p>
                  <p className="text-sm text-muted-foreground">研究方向</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">中国 · 上海</p>
                  <p className="text-sm text-muted-foreground">所在地</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">中文 / 英文</p>
                  <p className="text-sm text-muted-foreground">语言能力</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl border p-6">
            <h3 className="font-semibold text-lg mb-4">核心能力</h3>
            <div className="space-y-3">
              {[
                '地质学研究方法',
                '稳定同位素分析',
                '学术论文写作',
                'Web开发技术',
                '知识管理',
                '数据分析',
              ].map((skill) => (
                <div key={skill} className="flex items-center justify-between">
                  <span>{skill}</span>
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${70 + Math.random() * 20}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8">价值观</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: '深度优先',
              description: '在选定领域深入探索，追求理解而非表面知识。',
            },
            {
              title: '系统思考',
              description: '建立知识体系，理解事物间的联系与演化规律。',
            },
            {
              title: '持续改进',
              description: '通过反思与总结，不断优化方法与流程。',
            },
          ].map((value) => (
            <div key={value.title} className="rounded-lg border p-6">
              <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="rounded-2xl bg-gradient-to-r from-primary/5 to-primary/10 p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">想要了解更多？</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          如果您对我的研究、项目或技术探索感兴趣，欢迎联系我。
          我始终对有价值的交流与合作保持开放态度。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/contact">
              <Mail className="mr-2 h-5 w-5" />
              联系我
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/journey">
              查看发展历程
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}