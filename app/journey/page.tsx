import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, ChevronRight, Target } from 'lucide-react'
import Link from 'next/link'

const stages = [
  {
    id: '1',
    slug: 'formation',
    title: '形成阶段',
    type: 'FORMATION',
    startDate: '2018-09',
    endDate: '2021-06',
    isCurrent: false,
    theme: '基础教育与知识基础构建',
    summary: '大学本科阶段，系统学习地质学基础理论，建立科学思维框架。',
    mission: '掌握地质学基础知识，培养科学研究的基本素养。',
    challenges: ['理论知识与实践结合', '科研方法入门', '专业方向选择'],
    outcomes: ['完成本科学习', '参与科研项目', '确定研究生方向'],
  },
  {
    id: '2',
    slug: 'exploration',
    title: '探索阶段',
    type: 'EXPLORATION',
    startDate: '2021-09',
    endDate: '2024-06',
    isCurrent: false,
    theme: '多领域探索与研究方向确定',
    summary: '研究生初期，广泛涉猎地质学各分支，最终聚焦深水氮循环研究。',
    mission: '探索地质学前沿领域，确定个人研究方向。',
    challenges: ['研究领域选择', '技术方法学习', '学术论文写作'],
    outcomes: ['确定研究方向', '掌握关键技术', '发表初步成果'],
  },
  {
    id: '3',
    slug: 'focus',
    title: '聚焦阶段',
    type: 'FOCUS',
    startDate: '2024-09',
    endDate: null,
    isCurrent: true,
    theme: '埃迪卡拉纪深水氮循环与有机碳地球化学',
    summary: '深入研究特定领域，构建专业核心能力，产出系统性研究成果。',
    mission: '在选定领域做出原创性贡献，建立个人学术品牌。',
    challenges: ['研究深度突破', '国际学术交流', '成果系统化'],
    outcomes: ['完成学位论文', '发表高质量论文', '建立学术网络'],
  },
]

const keyEvents = [
  {
    id: '1',
    title: '确定研究方向',
    date: '2023-03',
    type: 'DECISION',
    stageId: '2',
    summary: '经过多轮文献调研与导师讨论，最终确定埃迪卡拉纪深水氮循环作为研究方向。',
  },
  {
    id: '2',
    title: '首次学术会议报告',
    date: '2023-10',
    type: 'TALK',
    stageId: '2',
    summary: '在全国地质学学术会议上报告初步研究成果，获得同行反馈。',
  },
  {
    id: '3',
    title: '论文投稿',
    date: '2024-01',
    type: 'PUBLICATION',
    stageId: '3',
    summary: '完成第一篇研究论文并投稿至国际期刊。',
  },
  {
    id: '4',
    title: '技术栈探索',
    date: '2024-03',
    type: 'PROJECT',
    stageId: '3',
    summary: '开始系统学习现代Web开发技术，构建个人数字资产管理系统。',
  },
]

export default function JourneyPage() {
  return (
    <div className="container py-12">
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold tracking-tight">发展历程</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          个人即公司，人生发展轨迹即公司发展史。
          这里记录了我从形成到聚焦的完整发展路径。
        </p>
      </div>

      {/* Current Stage Highlight */}
      <div className="mb-12 rounded-2xl border bg-gradient-to-r from-primary/5 to-primary/10 p-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
            <Target className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">当前阶段</h2>
              <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                进行中
              </span>
            </div>
            <p className="text-muted-foreground mt-1">
              聚焦阶段 · 2024年9月至今
            </p>
          </div>
        </div>
        
        <div className="mt-6">
          <h3 className="font-semibold text-lg mb-2">阶段主题</h3>
          <p className="text-muted-foreground">
            埃迪卡拉纪深水氮循环与有机碳地球化学研究，构建地质学专业核心能力，
            同时探索现代Web技术栈，建立个人数字资产管理系统。
          </p>
        </div>
      </div>

      {/* Stages Timeline */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8">阶段演化</h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 right-0 top-8 h-0.5 bg-border" />
          
          <div className="relative grid md:grid-cols-3 gap-8">
            {stages.map((stage, index) => (
              <div key={stage.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-8">
                  <div className={`h-6 w-6 rounded-full border-4 ${
                    stage.isCurrent 
                      ? 'border-primary bg-primary' 
                      : 'border-background bg-muted'
                  }`} />
                </div>
                
                <div className={`pt-12 ${
                  index % 2 === 0 ? 'md:pt-0' : 'md:pt-24'
                }`}>
                  <div className="bg-card rounded-lg border p-6 hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        stage.type === 'FORMATION' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                        stage.type === 'EXPLORATION' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                        'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
                      }`}>
                        {stage.title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {stage.startDate} - {stage.endDate || '至今'}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-2">{stage.theme}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {stage.summary}
                    </p>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm font-medium">使命：</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          {stage.mission}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm font-medium">关键挑战：</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          {stage.challenges.join(' · ')}
                        </span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm" className="w-full mt-4" asChild>
                      <Link href={`/journey/${stage.slug}`}>
                        查看阶段详情
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Events */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8">关键事件</h2>
        
        <div className="space-y-6">
          {keyEvents.map((event) => {
            const stage = stages.find(s => s.id === event.stageId)
            return (
              <div key={event.id} className="flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold">{event.title}</h3>
                    <span className="text-sm text-muted-foreground">
                      {event.date}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">
                    {event.summary}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-muted">
                      {event.type}
                    </span>
                    {stage && (
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                        {stage.title}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Stage Comparison */}
      <div className="rounded-lg border p-6 bg-muted/30">
        <h2 className="text-2xl font-bold mb-6">阶段对比</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">阶段</th>
                <th className="text-left py-3 px-4">时间</th>
                <th className="text-left py-3 px-4">核心任务</th>
                <th className="text-left py-3 px-4">关键产出</th>
              </tr>
            </thead>
            <tbody>
              {stages.map((stage) => (
                <tr key={stage.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4 font-medium">{stage.title}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {stage.startDate} - {stage.endDate || '至今'}
                  </td>
                  <td className="py-3 px-4">{stage.mission}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {stage.outcomes.map((outcome, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full bg-muted">
                          {outcome}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-between">
        <Button variant="outline" asChild>
          <Link href="/writing">
            查看阶段相关文章
          </Link>
        </Button>
        <Button asChild>
          <Link href="/contact">
            联系我交流发展经验
          </Link>
        </Button>
      </div>
    </div>
  )
}