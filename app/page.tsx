import { Button } from '@/components/ui/button'
import { ArrowRight, Calendar, FileText, Target, Users } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              李文赫 ·{' '}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                个人公司
              </span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              个人即公司，人生发展轨迹即公司发展史。
              这里记录我的发展历程、项目成果、年度报告与知识沉淀。
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/journey">
                  查看发展历程
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">
                  关于我
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Current Focus */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">当前重点</h2>
            <Button variant="ghost" asChild>
              <Link href="/journey">
                查看完整历程
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">研究阶段</h3>
              </div>
              <p className="text-muted-foreground">
                专注于埃迪卡拉纪深水氮循环与有机碳地球化学研究，
                构建地质学专业核心能力。
              </p>
            </div>
            
            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">论文写作</h3>
              </div>
              <p className="text-muted-foreground">
                系统整理研究成果，撰写学术论文，
                建立专业写作流程与知识管理体系。
              </p>
            </div>
            
            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">技术探索</h3>
              </div>
              <p className="text-muted-foreground">
                探索现代Web技术栈，构建个人数字资产，
                建立长期可持续的技术学习体系。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Featured Posts */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">精选文章</h2>
                <Button variant="ghost" asChild>
                  <Link href="/writing">
                    查看全部
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center">
                        <FileText className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          地质学研究方法论：从观察到结论
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          系统总结地质学研究中的观察、分析与推理方法
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-muted">
                            方法论
                          </span>
                          <span className="text-xs text-muted-foreground">
                            2026年3月
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">重点项目</h2>
                <Button variant="ghost" asChild>
                  <Link href="/projects">
                    查看全部
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center">
                        <Target className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          个人知识管理系统构建
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          基于现代Web技术构建可持续的个人知识管理系统
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                            进行中
                          </span>
                          <span className="text-xs text-muted-foreground">
                            2024年至今
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Preview */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">发展历程概览</h2>
            <Button asChild>
              <Link href="/journey">
                探索完整历程
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
            
            <div className="space-y-12">
              {[
                { year: '2024-至今', title: '聚焦阶段', description: '地质学专业研究，构建核心能力' },
                { year: '2021-2024', title: '探索阶段', description: '多领域学习，确定研究方向' },
                { year: '2018-2021', title: '形成阶段', description: '基础教育，建立知识基础' },
              ].map((stage, index) => (
                <div key={index} className="relative pl-16">
                  <div className="absolute left-0 top-0">
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm text-muted-foreground">
                        {stage.year}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {stage.title}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{stage.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 md:p-12 text-center text-primary-foreground">
            <h2 className="text-3xl font-bold mb-4">
              开始探索我的发展历程
            </h2>
            <p className="text-lg mb-8 opacity-90">
              从形成到聚焦，每个阶段都有其独特的挑战与收获。
              了解我的发展路径，或许能为您带来启发。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/journey">
                  查看发展历程
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20" asChild>
                <Link href="/contact">
                  联系我
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}