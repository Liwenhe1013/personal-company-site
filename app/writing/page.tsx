import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, FileText, Filter, Search, Tag } from 'lucide-react'
import Link from 'next/link'

const posts = [
  {
    id: '1',
    slug: 'geology-research-methodology',
    title: '地质学研究方法论：从观察到结论',
    excerpt: '系统总结地质学研究中的观察、分析与推理方法，建立科学的研究框架。',
    postType: 'METHOD',
    publishedAt: '2026-03-10',
    stage: 'focus',
    stageTitle: '聚焦阶段',
    tags: ['方法论', '研究', '地质学'],
    readingTime: '8分钟',
  },
  {
    id: '2',
    slug: 'ediacaran-nitrogen-cycle',
    title: '埃迪卡拉纪深水氮循环研究进展',
    excerpt: '综述埃迪卡拉纪深水氮循环的最新研究成果与研究趋势。',
    postType: 'RESEARCH_LOG',
    publishedAt: '2026-02-28',
    stage: 'focus',
    stageTitle: '聚焦阶段',
    tags: ['埃迪卡拉纪', '氮循环', '研究'],
    readingTime: '12分钟',
  },
  {
    id: '3',
    slug: 'research-direction-selection',
    title: '研究方向选择的心路历程',
    excerpt: '分享从广泛探索到聚焦特定领域的过程与思考。',
    postType: 'ESSAY',
    publishedAt: '2025-11-15',
    stage: 'exploration',
    stageTitle: '探索阶段',
    tags: ['思考', '选择', '成长'],
    readingTime: '6分钟',
  },
  {
    id: '4',
    slug: 'stable-isotope-analysis',
    title: '稳定同位素分析技术入门',
    excerpt: '系统介绍稳定同位素分析的基本原理、技术方法与地质学应用。',
    postType: 'GUIDE',
    publishedAt: '2025-09-20',
    stage: 'exploration',
    stageTitle: '探索阶段',
    tags: ['技术', '分析', '同位素'],
    readingTime: '10分钟',
  },
  {
    id: '5',
    slug: 'field-work-experience',
    title: '野外实习经验总结',
    excerpt: '记录野外地质实习的观察、思考与经验教训。',
    postType: 'NOTE',
    publishedAt: '2024-07-10',
    stage: 'formation',
    stageTitle: '形成阶段',
    tags: ['实践', '野外', '经验'],
    readingTime: '5分钟',
  },
  {
    id: '6',
    slug: 'academic-writing-training',
    title: '学术论文写作训练心得',
    excerpt: '分享学术论文写作的系统训练方法与个人体会。',
    postType: 'ESSAY',
    publishedAt: '2024-05-05',
    stage: 'formation',
    stageTitle: '形成阶段',
    tags: ['写作', '学术', '训练'],
    readingTime: '7分钟',
  },
]

const tags = [
  '方法论', '研究', '地质学', '埃迪卡拉纪', '氮循环',
  '思考', '选择', '成长', '技术', '分析', '同位素',
  '实践', '野外', '经验', '写作', '学术', '训练'
]

const postTypes = [
  { value: 'all', label: '全部类型' },
  { value: 'ESSAY', label: '随笔' },
  { value: 'METHOD', label: '方法论' },
  { value: 'RESEARCH_LOG', label: '研究日志' },
  { value: 'GUIDE', label: '指南' },
  { value: 'NOTE', label: '笔记' },
]

const stages = [
  { value: 'all', label: '全部阶段' },
  { value: 'formation', label: '形成阶段' },
  { value: 'exploration', label: '探索阶段' },
  { value: 'focus', label: '聚焦阶段' },
]

export default function WritingPage() {
  return (
    <div className="container py-12">
      {/* Header */}
      <div className="mb-12">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Link>
        </Button>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">文章</h1>
            <p className="mt-4 text-xl text-muted-foreground">
              记录思考、分享知识、沉淀经验。
              每篇文章都归属于特定的发展阶段。
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="搜索文章..."
                className="pl-10 pr-4 py-2 rounded-lg border bg-background text-sm w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              筛选
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Filters */}
          <div className="space-y-6">
            {/* Post Type Filter */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                文章类型
              </h3>
              <div className="space-y-2">
                {postTypes.map((type) => (
                  <button
                    key={type.value}
                    className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-muted transition-colors text-sm"
                  >
                    <span>{type.label}</span>
                    <span className="text-muted-foreground">12</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stage Filter */}
            <div>
              <h3 className="font-semibold mb-3">所属阶段</h3>
              <div className="space-y-2">
                {stages.map((stage) => (
                  <button
                    key={stage.value}
                    className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-muted transition-colors text-sm"
                  >
                    <span>{stage.label}</span>
                    <span className="text-muted-foreground">4</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Tag className="h-4 w-4" />
                标签
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    className="px-3 py-1 rounded-full bg-muted text-sm hover:bg-muted/80 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold mb-3">统计</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">文章总数</span>
                  <span className="font-medium">24 篇</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">总字数</span>
                  <span className="font-medium">约 12 万字</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">最近更新</span>
                  <span className="font-medium">3 天前</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Mobile Search */}
          <div className="md:hidden mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="搜索文章..."
                className="pl-10 pr-4 py-2 rounded-lg border bg-background text-sm w-full"
              />
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group cursor-pointer rounded-lg border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      post.stage === 'formation' 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                        : post.stage === 'exploration'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                        : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
                    }`}>
                      {post.stageTitle}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {post.publishedAt}
                    </div>
                  </div>

                  <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-full bg-muted text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="px-2 py-1 rounded-full bg-muted text-xs">
                          +{post.tags.length - 2}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{post.readingTime}</span>
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        阅读
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {posts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">暂无文章</h3>
              <p className="text-muted-foreground mb-6">
                当前筛选条件下没有找到文章。
              </p>
              <Button variant="outline">清除筛选</Button>
            </div>
          )}

          {/* Pagination */}
          {posts.length > 0 && (
            <div className="mt-12 flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                显示 1-{posts.length} 条，共 24 条
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  上一页
                </Button>
                <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  下一页
                </Button>
              </div>
            </div>
          )}

          {/* Featured Posts */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">精选文章</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  className="rounded-lg border p-4 hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-semibold mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {post.readingTime}
                    </span>
                    <Button variant="ghost" size="sm">
                      阅读
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary/5 to-primary/10 p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">想要更多内容？</h3>
            <p className="text-muted-foreground mb-6">
              订阅我的邮件列表，获取最新文章和研究进展。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="输入您的邮箱"
                className="flex-1 px-4 py-2 rounded-lg border bg-background"
              />
              <Button>订阅</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}