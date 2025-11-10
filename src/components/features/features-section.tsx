'use client'

import { motion } from "framer-motion"
import { Globe, Palette, Zap, Users, Shield, Sparkles } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Globe,
    title: "Tối ưu cho Việt Nam",
    description: "Hiểu sâu văn hóa, ngôn ngữ và thẩm mỹ Việt Nam. Tạo ra những hình ảnh phù hợp với bối cảnh địa phương.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Palette,
    title: "Đa dạng phong cách",
    description: "Từ truyền thống đến hiện đại, từ nghệ thuật đến thương mại. Hơn 50 phong cách khác nhau cho mọi nhu cầu.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Tạo nhanh chóng",
    description: "Chỉ trong vài giây, bạn đã có những hình ảnh chất lượng cao. Công nghệ AI tiên tiến nhất hiện tại.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Users,
    title: "Cộng đồng sáng tạo",
    description: "Chia sẻ và học hỏi từ cộng đồng nghệ sĩ Việt Nam. Tham gia các thử thách sáng tạo hàng tuần.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Shield,
    title: "An toàn & Riêng tư",
    description: "Dữ liệu được bảo mật tuyệt đối. Tuân thủ đầy đủ các quy định về bảo vệ thông tin cá nhân.",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: Sparkles,
    title: "Luôn được cập nhật",
    description: "Các tính năng mới và cải tiến liên tục. Luôn đón đầu xu hướng AI và thiết kế mới nhất.",
    gradient: "from-pink-500 to-rose-500",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 lg:px-8">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              Tại sao chọn{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                VietArt AI
              </span>
              ?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              Được thiết kế đặc biệt cho người Việt Nam, với những tính năng độc đáo không tìm thấy ở đâu khác.
            </p>
          </motion.div>
        </div>

        {/* 特性网格 */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader>
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${feature.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* 底部CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 text-sm font-medium text-white">
            <Sparkles className="mr-2 h-4 w-4" />
            Miễn phí mãi mãi cho 10 hình ảnh/tháng
          </div>
        </motion.div>
      </div>
    </section>
  )
}