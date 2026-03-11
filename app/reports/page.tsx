import { Button } from '@/components/ui/button'
import { ArrowLeft, BarChart, Calendar, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const reports = [
  {
    year: 2025,
    title: '2025年度报告：深度聚焦',
    theme: '研究深化与技术探索',
    summary: '在埃迪卡拉纪研究取得突破，同时开始系统学习现代Web技术。',
    highlights: [
      '完成核心实验数据分析',
      '开始个人知识管理系统开发',
      '参加国际学术会议',
    ],
  },
  {
    year: 2024,
    title: '2024年度报告：探索与确定',
    theme: '研究方向确定与技术入门',
    summary: '确定研究方向，掌握关键技术，开始学术论文写作。',
    highlights: [
      '确定埃迪卡拉纪研究方向',
      '掌握稳定同位素分析技术',
      '完成第一篇学术论文',
    ],
  },
  {
    year: 2023,
    title: '2023年度报告：广泛探索',
    theme: '多领域学习与能力构建',
    summary: '广泛涉猎地质学各分支，建立科研基础能力。',
    highlights: [
      '系统学习地质学各分支',
      '参与多个科研项目',
      '建立科研工作流程',
    ],
  },
]

export default function ReportsPage() {
  return (
    <div className="container py-12">
      <div className="mb-12">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold tracking-tight">年度报告</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          个人即公司，年度报告即经营报告。
          记录每年的成长、收获与反思。
        </p>
      </div>

      {/* Stats */}
      <div className="rounded-2xl bg-gradient-to-r from-primary/5 to-primary/10 p-8 mb-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-2">报告周期</h3>
            <p className="text-2xl font-bold">2018-2025</p>
            <p className="text-sm text-muted-foreground mt-1">8年持续记录</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">总字数</h3>
            <p className="text-2xl font-bold">约 5 万字</p>
            <p className="text-sm text-muted-foreground mt-1">深度反思与总结</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">更新频率</h3>
            <p className="text-2xl font-bold">每年一次</p>
            <p className="text-sm text-muted-foreground mt-1">持续改进</p>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-8">
        {reports.map((report) => (
          <div
            key={report.year}
            className="group rounded-xl border bg-card hover:border-primary/50 transition-all duration-300 p-8"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl font-bold text-primary">
                    {report.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    年度报告
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-2">{report.title}</h2>
                <p className="text-lg text-muted-foreground">{report.theme}</p>
              </div>
              
              <Button variant="outline" size="sm">
                阅读报告
              </Button>
            </div>

            <p className="text-muted-foreground mb-6">{report.summary}</p>

            <div className="mb-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                年度亮点
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {report.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border bg-background"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold">{index + 1}</span>
                      </div>
                      <h4 className="font-semibold">亮点 {index + 1}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{report.year}年12月发布</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart className="h-4 w-4" />
                  <span>包含详细数据与分析</span>
                </div>
              </div>
              
              <Button variant="ghost" size="sm">
                查看详细数据
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Archive */}
      <div className="mt-16 rounded-lg border p-8">
        <h2 className="text-2xl font-bold mb-6">历史报告归档</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[2022, 2021, 2020, 2019].map((year) => (
            <div
              key={year}
              className="p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl font-bold">{year}</span>
                <span className="text-xs px-2 py-1 rounded-full bg-muted">
                  已归档
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {year}年度总结与反思
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl font-bold mb-4">年度反思的价值</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          年度报告不仅是记录，更是深度反思。
          通过系统总结，明确方向，持续改进。
        </p>
        <Button size="lg" variant="outline" asChild>
          <Link href="/journey">
            查看完整发展历程
          </Link>
        </Button>
      </div>
    </div>
  )
}