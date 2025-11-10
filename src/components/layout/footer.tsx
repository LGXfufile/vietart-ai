import Link from "next/link"
import { Sparkles, Mail, Github, Twitter } from "lucide-react"

const footerLinks = {
  product: {
    title: "Sản phẩm",
    links: [
      { name: "Tạo hình ảnh", href: "/generate" },
      { name: "Thư viện", href: "/gallery" },
      { name: "API", href: "/api" },
      { name: "Pricing", href: "/pricing" },
    ],
  },
  support: {
    title: "Hỗ trợ",
    links: [
      { name: "Hướng dẫn", href: "/guide" },
      { name: "FAQ", href: "/faq" },
      { name: "Liên hệ", href: "/contact" },
      { name: "Blog", href: "/blog" },
    ],
  },
  company: {
    title: "Công ty",
    links: [
      { name: "Về chúng tôi", href: "/about" },
      { name: "Chính sách bảo mật", href: "/privacy" },
      { name: "Điều khoản", href: "/terms" },
      { name: "Nghề nghiệp", href: "/careers" },
    ],
  },
}

const socialLinks = [
  { name: "Email", href: "mailto:hello@vietart.ai", icon: Mail },
  { name: "GitHub", href: "https://github.com/vietart-ai", icon: Github },
  { name: "Twitter", href: "https://twitter.com/vietart_ai", icon: Twitter },
]

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* 品牌区域 */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                VietArt AI
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Khơi dậy sức sáng tạo Việt Nam với AI. Tạo ra những hình ảnh tuyệt đẹp chỉ với vài từ mô tả.
            </p>
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* 链接区域 */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {Object.entries(footerLinks).map(([key, section]) => (
                <div key={key}>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-700">
          <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2024 VietArt AI. Tất cả quyền được bảo lưu.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacy"
                className="text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Chính sách bảo mật
              </Link>
              <Link
                href="/terms"
                className="text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Điều khoản sử dụng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}