'use client'

import { useState } from "react"
import { ArrowRight, Sparkles, Image, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"

export function HeroSection() {
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    // 这里后续会集成 DeepSeek API
    setTimeout(() => {
      setIsGenerating(false)
    }, 3000)
  }

  const examplePrompts = [
    "một cô gái Việt Nam mặc áo dài truyền thống",
    "phong cảnh vịnh Hạ Long lúc bình minh",
    "street food Việt Nam trong con phố cổ",
    "thiết kế logo hiện đại cho startup Việt Nam"
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* 背景装饰 */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-gradient-to-br from-blue-200 to-purple-200 opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-32 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 opacity-20 blur-3xl"></div>
      </div>
      
      <div className="relative container mx-auto px-4 py-24 lg:px-8">
        <div className="text-center">
          {/* 主标题 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
              Khơi dậy{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                sức sáng tạo
              </span>
              <br />
              Việt Nam với AI
            </h1>
          </motion.div>

          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-8 max-w-2xl text-lg text-gray-600 dark:text-gray-300 sm:text-xl"
          >
            Tạo ra những hình ảnh tuyệt đẹp chỉ với vài từ mô tả. 
            Được tối ưu đặc biệt cho văn hóa và ngôn ngữ Việt Nam.
          </motion.p>

          {/* 生成器界面 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-12 max-w-2xl"
          >
            <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 shadow-xl border border-gray-200/50 dark:bg-gray-900/80 dark:border-gray-700/50">
              <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                <div className="flex-1">
                  <Input
                    placeholder="Mô tả hình ảnh bạn muốn tạo... (tiếng Việt)"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="text-base h-12"
                  />
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8"
                >
                  {isGenerating ? (
                    <>
                      <Wand2 className="mr-2 h-4 w-4 animate-spin" />
                      Đang tạo...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Tạo ngay
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* 示例提示词 */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                Thử các ý tưởng này:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {examplePrompts.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(example)}
                    className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CTA 按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 flex flex-col items-center space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4"
          >
            <Button size="lg" className="bg-black hover:bg-gray-800 px-8">
              Bắt đầu miễn phí
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="ghost" size="lg" className="px-8">
              <Image className="mr-2 h-4 w-4" />
              Xem thư viện
            </Button>
          </motion.div>

          {/* 统计数据 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mx-auto mt-16 grid max-w-lg grid-cols-3 gap-4 sm:max-w-xl"
          >
            {[
              { number: "1M+", label: "Hình ảnh đã tạo" },
              { number: "50K+", label: "Người dùng" },
              { number: "99%", label: "Hài lòng" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                  {stat.number}
                </div>
                <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}