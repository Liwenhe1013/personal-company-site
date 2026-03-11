import { Button } from '@/components/ui/button'
import { ArrowLeft, Mail, MessageSquare, Send } from 'lucide-react'
import Link from 'next/link'

export default function ContactPage() {
  return (
    <div className="container py-12">
      <div className="mb-12">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold tracking-tight">联系我</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          欢迎交流合作、分享想法或提出建议。
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <div className="rounded-2xl border p-8">
            <h2 className="text-2xl font-bold mb-6">发送消息</h2>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    姓名 *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 rounded-lg border bg-background"
                    placeholder="您的姓名"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    邮箱 *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 rounded-lg border bg-background"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  主题 *
                </label>
                <select className="w-full px-4 py-2 rounded-lg border bg-background">
                  <option value="">选择联系原因</option>
                  <option value="collaboration">研究合作</option>
                  <option value="consulting">技术咨询</option>
                  <option value="speaking">演讲邀请</option>
                  <option value="feedback">反馈建议</option>
                  <option value="other">其他</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  消息 *
                </label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-4 py-2 rounded-lg border bg-background"
                  placeholder="请详细描述您想要交流的内容..."
                />
              </div>
              
              <Button type="submit" className="w-full">
                <Send className="mr-2 h-4 w-4" />
                发送消息
              </Button>
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-8">
          {/* Response Time */}
          <div className="rounded-2xl border p-8">
            <h3 className="font-semibold text-lg mb-4">响应时间</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">工作日</span>
                <span className="font-medium">24小时内</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">周末</span>
                <span className="font-medium">48小时内</span>
              </div>
            </div>
          </div>

          {/* Preferred Topics */}
          <div className="rounded-2xl border p-8">
            <h3 className="font-semibold text-lg mb-4">优先交流主题</h3>
            <ul className="space-y-3">
              {[
                '地质学研究方法与技术',
                '埃迪卡拉纪与早期地球环境',
                '个人知识管理系统构建',
                '现代Web技术栈应用',
                '学术写作与论文发表',
                '个人成长与职业发展',
              ].map((topic) => (
                <li key={topic} className="flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Alternative Contact */}
          <div className="rounded-2xl border p-8">
            <h3 className="font-semibold text-lg mb-4">其他联系方式</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">邮箱</p>
                  <p className="text-sm text-muted-foreground">hello@example.com</p>
                </div>
              </div>
              
              <Button variant="outline" className="w-full" asChild>
                <Link href="/journey">
                  先了解我的发展历程
                </Link>
              </Button>
              
              <Button variant="outline" className="w-full" asChild>
                <Link href="/projects">
                  查看我的项目
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-8">常见问题</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              q: '您接受研究合作吗？',
              a: '是的，我对有价值的地质学研究合作保持开放态度。',
            },
            {
              q: '可以提供技术咨询吗？',
              a: '可以提供有限的技术咨询，特别是关于个人知识管理系统构建。',
            },
            {
              q: '如何获取您的简历？',
              a: '请通过联系表单请求，我会根据具体情况提供。',
            },
            {
              q: '您会回复所有消息吗？',
              a: '我会尽力回复所有认真撰写的消息，但可能无法回复所有咨询。',
            },
          ].map((faq, index) => (
            <div key={index} className="rounded-lg border p-6">
              <h3 className="font-semibold mb-3">{faq.q}</h3>
              <p className="text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}