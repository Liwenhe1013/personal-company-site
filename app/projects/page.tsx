import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Target, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const projects = [
  {
    id: '1',
    slug: 'phd-research',
    title: '博士课题研究',
    projectType: 'RESEARCH',
    status: '进行中',
    stage: 'focus',
    stageTitle: '聚焦阶段',
    summary: '埃迪卡拉纪深水氮循环与有机碳地球化学系统研究',
    startDate: '2024-09',
    endDate: null,
    technologies: ['稳定同位素分析', '地球化学', '数据分析'],
  },
  {
    id: '2',
    slug: 'knowledge-management-system',
    title: '个人知识管理系统',
    projectType: 'TECHNICAL',
    status: '进行中',
    stage: 'focus',
    stageTitle: '聚焦阶段',
    summary: '基于现代Web技术的个人知识管理工具开发',
    startDate: '2024-03',
    endDate: null,
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: '3',
    slug: 'master-thesis',
    title: '硕士课题研究',
    projectType: 'RESEARCH',
    status: '已完成',
    stage: 'exploration',
    stageTitle: '探索阶段',
    summary: '埃迪卡拉纪深水氮循环初步探索',
    startDate: '2021-09',
    endDate: '2024-06',
    technologies: ['文献调研', '实验设计', '数据分析'],
  },
  {
    id: '4',
    slug: 'academic-writing-training',
    title: '学术论文写作训练',
    projectType: 'WRITING',
    status: '已完成',
    stage: 'exploration',
    stageTitle: '探索阶段',
    summary: '系统学习学术论文写作规范与方法',
    startDate: '2022-03',
    endDate: '2023-12',
    technologies: ['学术写作', '文献管理', '同行评审'],
  },
  {
    id: '5',
    slug: 'undergraduate-thesis',
    title: '本科毕业论文研究',
    projectType: 'RESEARCH',
    status: '已完成',
    stage: 'formation',
    stageTitle: '形成阶段',
    summary: '基于野外调查的区域地质研究',
    startDate: '2020-09',
    endDate: '2021-06',
    technologies: ['野外调查', '样品分析', '报告撰写'],
  },
]

export default function ProjectsPage() {
  return (
    <div className="container py-12">
      <div className="mb-12">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold tracking-tight">项目</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          每个项目都是发展阶段的行动案例，记录从构想到成果的完整过程。
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="rounded-lg border p-6">
          <div className="flex items-center gap-3 mb-2">
            <Target className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">项目总数</h3>
          </div>
          <p className="text-3xl font-bold">12</p>
        </div>
        
        <div className="rounded-lg border p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <h3 className="font-semibold">进行中</h3>
          </div>
          <p className="text-3xl font-bold">3</p>
        </div>
        
        <div className="rounded-lg border p-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="h-5 w-5 text-blue-500" />
            <h3 className="font-semibold">已完成</h3>
          </div>
          <p className="text-3xl font-bold">9</p>
        </div>
        
        <div className="rounded-lg border p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">📈</span>
            <h3 className="font-semibold">成功率</h3>
          </div>
          <p className="text-3xl font-bold">92%</p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group rounded-lg border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.stage === 'formation' 
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                    : project.stage === 'exploration'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                    : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
                }`}>
                  {project.stageTitle}
                </span>
                
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === '进行中'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                    : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                }`}>
                  {project.status}
                </span>
              </div>

              {/* Title & Summary */}
              <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h2>
              
              <p className="text-muted-foreground mb-4 line-clamp-2">
                {project.summary}
              </p>

              {/* Technologies */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-full bg-muted text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  <Calendar className="inline h-3 w-3 mr-1" />
                  {project.startDate} - {project.endDate || '至今'}
                </div>
                
                <Button variant="ghost" size="sm">
                  查看详情
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl font-bold mb-4">想要合作？</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          如果您对我的项目感兴趣，或者有合作的想法，欢迎联系我。
          我始终对有意义的研究和技术项目保持开放态度。
        </p>
        <Button size="lg" asChild>
          <Link href="/contact">
            联系我
          </Link>
        </Button>
      </div>
    </div>
  )
}