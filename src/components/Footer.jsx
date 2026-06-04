import { Mail, Phone, MessageCircle, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-transparent to-gray-100 dark:to-dark-800 border-t border-gray-200 dark:border-gray-800 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold">IH</span>
              </div>
              <span className="text-xl font-bold bg-gradient-text">InfluenceHub</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
              Платформа для поиска блогеров и рекламодателей в Молдове
            </p>
            <div className="flex gap-4">
              {[
                { icon: MessageCircle, href: 'https://t.me/Gargylia_2' },
                { icon: Mail, href: 'mailto:bortastas9@gmail.com' },
              ].map((social, idx) => {
                const Icon = social.icon
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-200 dark:bg-gray-800 hover:bg-primary-600 dark:hover:bg-primary-600 rounded-xl flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-white transition-all duration-200"
                    aria-label="Социальная сеть"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Сервис</h4>
            <ul className="space-y-3">
              {[
                { name: 'Для блогеров', href: '/' },
                { name: 'Для рекламодателей', href: '/' },
                { name: 'Блогеры', href: '/#bloggers' },
                { name: 'Тарифы', href: '/' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Компания</h4>
            <ul className="space-y-3">
              {[
                { name: 'О нас', href: '/about' },
                { name: 'Контакты', href: '/contacts' },
                { name: 'Блог', href: '/' },
                { name: 'Карьера', href: '/' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MessageCircle size={16} className="text-primary-600 flex-shrink-0 mt-1" />
                <a
                  href="https://t.me/Gargylia_2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                >
                  @Gargylia_2
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-primary-600 flex-shrink-0 mt-1" />
                <a
                  href="mailto:bortastas9@gmail.com"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                >
                  bortastas9@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-2">
            © {currentYear} InfluenceHub Moldova. Сделано с <Heart size={16} className="text-red-500 fill-red-500" />
          </p>
          <div className="flex flex-wrap gap-6 justify-center md:justify-end">
            <Link
              to="/"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm transition-colors duration-200"
            >
              Политика конфиденциальности
            </Link>
            <Link
              to="/"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm transition-colors duration-200"
            >
              Пользовательское соглашение
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
