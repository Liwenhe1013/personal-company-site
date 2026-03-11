import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, ChevronLeft, ChevronRight, FileText, Target, Users } from 'lucide-react'
import Link from 'next/link'

// Mock data - in real app this would come from database
const stages = {
  formation: {
    id: '1',
    title: '形成阶段',
    type: 'FORMATION',
    startDate: '2018-09',
    endDate: '2021-06',
    isCurrent: false,
    theme: '基础教育与知识基础构建',
    summary: '大学本科阶段，系统学习地质学基础理论，建立科学思维框架。',
    mission: '掌握地质学基础知识，培养科学研究的基本素养。',
    challenges: [
      '理论知识与实践结合',
      '科研方法入门',
      '专业方向选择',
      '学术英语能力提升',
    ],
    outcomes: [
      '完成本科学习并获得学位',
      '参与国家级科研项目',
      '确定研究生研究方向',
      '建立基础科研能力',
    ],
    lessons: [
      '系统学习的重要性',
      '理论与实践结合的方法',
      '科研规范与伦理',
    ],
  },
  exploration: {
    id: '2',
    title: '探索阶段',
    type: 'EXPLORATION',
    startDate: '2021-09',
    endDate: '2024-06',
    isCurrent: false,
    theme: '多领域探索与研究方向确定',
    summary: '研究生初期，广泛涉猎地质学各分支，最终聚焦深水氮循环研究。',
    mission: '探索地质学前沿领域，确定个人研究方向，掌握关键技术方法。',
    challenges: [
      '研究领域选择与聚焦',
      '先进技术方法学习',
      '学术论文写作与发表',
      '国际学术交流',
    ],
    outcomes: [
      '确定埃迪卡拉纪深水氮循环研究方向',
      '掌握稳定同位素分析技术',
      '发表2篇学术论文',
      '参加3次全国性学术会议',
    ],
    lessons: [
      '研究方向需要深度与广度的平衡',
      '技术方法是科研的基础',
      '学术交流促进研究进展',
    ],
  },
  focus: {
    id: '3',
    title: '聚焦阶段',
    type: 'FOCUS',
    startDate: '2024-09',
    endDate: null,
    isCurrent: true,
    theme: '埃迪卡拉纪深水氮循环与有机碳地球化学',
    summary: '深入研究特定领域，构建专业核心能力，产出系统性研究成果。',
    mission: '在选定领域做出原创性贡献，建立个人学术品牌，完成博士学位。',
    challenges: [
      '研究深度突破与创新',
      '高质量论文发表',
      '国际学术合作',
      '研究成果系统化',
    ],
    outcomes: [
      '完成博士学位论文',
      '发表高水平国际期刊论文',
      '建立国际学术合作网络',
      '构建个人知识管理系统',
    ],
    lessons: [
      '深度研究需要长期专注',
      '学术品牌需要持续建设',
      '知识管理提升研究效率',
    ],
  },
}

const stagePosts = {
  formation: [
    { id: '1', title: '地质学基础理论学习心得', date: '2020-03', excerpt: '系统总结地质学基础理论的学习方法与体会' },
    { id: '2', title: '野外实习经验总结', date: '2020-07', excerpt: '记录野外地质实习的观察与思考' },
  ],
  exploration: [
    { id: '3', title: '研究方向选择的心路历程', date: '2022-05', excerpt: '分享从广泛探索到聚焦特定领域的过程' },
    { id: '4', title: '稳定同位素分析技术入门', date: '2023-01', excerpt: '系统介绍稳定同位素分析的基本原理与应用' },
  ],
  focus: [
    { id: '5', title: '埃迪卡拉纪研究现状与展望', date: '2024-10', excerpt: '综述埃迪卡拉纪研究的最新进展与未来方向' },
    { id: '6', title: '深水氮循环研究方法论', date: '2025-01', excerpt: '系统总结深水氮循环研究的技术方法与分析框架' },
  ],
}

const stageProjects = {
  formation: [
    { id: '1', title: '本科毕业论文研究', status: '已完成', description: '基于野外调查的区域地质研究' },
  ],
  exploration: [
    { id: '2', title: '硕士课题研究', status: '进行中', description: '埃迪卡拉纪深水氮循环初步探索' },
    { id: '3', title: '学术论文写作训练', status: '已完成', description: '系统学习学术论文写作规范与方法' },
  ],
  focus: [
    { id: '4', title: '博士课题研究', status: '进行中', description: '深水氮循环与有机碳地球化学系统研究' },
    { id: '5', title: '个人知识管理系统', status: '进行中', description: '基于现代Web技术的知识管理工具开发' },
  ],
}

export default function StageDetailPage({ params }: { params: { slug: string } }) {
  const stage = stages[params.slug as keyof typeof stages]
  
  if (!stage) {
    notFound()
  }
  
  const posts = stagePosts[params.slug as keyof typeof stagePosts] || []
  const projects = stageProjects[params.slug as keyof typeof stageProjects] || []
  
  // Get previous and next stages
  const stageKeys = Object.keys(stages)
  const currentIndex = stageKeys.indexOf(params.slug)
  const prevStage = currentIndex > 0 ? stages[stageKeys[currentIndex - 1] as keyof typeof stages] : null
  const nextStage = currentIndex < stageKeys.length - 1 ? stages[stageKeys[currentIndex + 1] as keyof typeof stages] : null

  return (
    <div className="container py-12">
      {/* Navigation */}
      <div className="mb-8 flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/journey">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回历程总览
          </Link>
        </Button>
        
        <div className="flex items-center gap-2">
          {prevStage && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/journey/${stageKeys[currentIndex - 1]}`}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                上一阶段
              </Link>
            </Button>
          )}
          {nextStage && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/journey/${stageKeys[currentIndex + 1]}`}>
                下一阶段
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Stage Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
            stage.type === 'FORMATION' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
            stage.type === 'EXPLORATION' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
            'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
          }`}>
            {stage.title}
          </span>
          {stage.isCurrent && (
            <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
              当前阶段
            </span>
          )}
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight mb-4">{stage.theme}</h1>
        
        <div className="flex items-center gap-4 text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{stage.startDate} - {stage.endDate || '至今'}</span>
          </div>
        </div>
        
        <p className="text-xl text-muted-foreground">{stage.summary}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Stage Mission */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Target className="h-6 w-6 text-primary" />
              阶段使命
            </h2>
            <div className="bg-card rounded-lg border p-6">
              <p className="text-lg">{stage.mission}</p>
            </div>
          </section>

          {/* Challenges */}
          <section>
            <h2 className="text-2xl font-bold mb-6">关键挑战</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {stage.challenges.map((challenge, index) => (
                <div key={index} className="bg-card rounded-lg border p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                      <span className="font-semibold">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold">挑战 {index + 1}</h3>
                  </div>
                  <p className="text-muted-foreground">{challenge}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Expected Outcomes */}
          <section>
            <h2 className="text-2xl font-bold mb-6">预期成果</h2>
            <div className="space-y-4">
              {stage.outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg border">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{outcome}</h3>
                    <p className="text-sm text-muted-foreground">
                      {stage.isCurrent ? '进行中' : '已完成'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Lessons Learned */}
          <section>
            <h2 className="text-2xl font-bold mb-6">经验教训</h2>
            <div className="bg-muted/30 rounded-lg border p-6">
              <ul className="space-y-3">
                {stage.lessons.map((lesson, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Stage Posts */}
          <div className="bg-card rounded-lg border p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              阶段文章
            </h3>
            
            {posts.length > 0 ? (
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="group cursor-pointer">
                    <h4 className="font-medium group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {post.date}
                      </span>
                      <Button variant="ghost" size="sm">
                        阅读
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">暂无文章</p>
            )}
            
            <Button variant="outline" className="w-full mt-4" asChild>
              <Link href="/writing">
                查看所有文章
              </Link>
            </Button>
          </div>

          {/* Stage Projects */}
          <div className="bg-card rounded-lg border p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              阶段项目
            </h3>
            
            {projects.length > 0 ? (
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="group cursor-pointer">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium group-hover:text-primary transition-colors">
                        {project.title}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.status === '已完成' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">暂无项目</p>
            )}
            
            <Button variant="outline" className="w-full mt-4" asChild>
              <Link href="/projects">
                查看所有项目
              </Link>
            </Button>
          </div>

          {/* Stage Stats */}
          <div className="bg-card rounded-lg border p-6">
            <h3 className="font-semibold text-lg mb-4">阶段统计</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">持续时间</span>
                <span className="font-medium">
                  {stage.endDate ? '已完成' : '进行中'}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">文章数量</span>
                <span className="font-medium">{posts.length} 篇</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">项目数量</span>
                <span className="font-medium">{projects.length} 个</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">完成度</span>
                <span className="font-medium">
                  {stage.isCurrent ? '进行中' : '100%'}
                </span>
              </div>
            </div>
          </div>

          {/* Related Stages */}
          <div className="bg-card rounded-lg border p-6">
            <h3 className="font-semibold text-lg mb-4">相关阶段</h3>
            
            <div className="space-y-3">
              {prevStage && (
                <div className="p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">上一阶段</span>
                    <span className="text-xs text-muted-foreground">
                      {prevStage.startDate} - {prevStage.endDate || '至今'}
                    </span>
                  </div>
                  <h4 className="font-semibold">{prevStage.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {prevStage.theme}
                  </p>
                  <Button variant="ghost" size="sm" className="w-full mt-2" asChild>
                    <Link href={`/journey/${stageKeys[currentIndex - 1]}`}>
                      查看详情
                    </Link>
                  </Button>
                </div>
              )}
              
              {nextStage && (
                <div className="p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">下一阶段</span>
                    <span className="text-xs text-muted-foreground">
                      {nextStage.startDate} - {nextStage.endDate || '至今'}
                    </span>
                  </div>
                  <h4 className="font-semibold">{nextStage.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {nextStage.theme}
                  </p>
                  <Button variant="ghost" size="sm" className="w-full mt-2" asChild>
                    <Link href={`/journey/${stageKeys[currentIndex + 1]}`}>
                      查看详情
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-12 pt-8 border-t">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/writing">
                <FileText className="mr-2 h-4 w-4" />
                查看所有文章
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/projects">
                <Target className="mr-2 h-4 w-4" />
                查看所有项目
              </Link>
            </Button>
          </div>
          
          <Button asChild>
            <Link href="/contact">
              <Users className="mr-2 h-4 w-4" />
              交流阶段经验
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}