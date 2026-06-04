import { MessageCircle, Mail, MapPin, Clock } from 'lucide-react'

export default function Contacts() {
  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'Telegram',
      value: '@Gargylia_2',
      href: 'https://t.me/Gargylia_2',
      description: 'Быстрые ответы в рабочие часы',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'bortastas9@gmail.com',
      href: 'mailto:bortastas9@gmail.com',
      description: 'Отправьте нам письмо с вопросом',
    },
    {
      icon: MapPin,
      title: 'Местоположение',
      value: 'Кишинев, Молдова',
      href: '',
      description: 'Мы находимся в сердце Молдовы',
    },
    {
      icon: Clock,
      title: 'Время ответа',
      value: '24-48 часов',
      href: '',
      description: 'Гарантированный ответ за 2 дня',
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center animate-slide-up">
            <h1 className="section-title mb-6">Контакты</h1>
            <p className="section-subtitle">
              Свяжитесь с нами, мы всегда рады помочь
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {contactMethods.map((method, idx) => {
              const Icon = method.icon
              return (
                <div
                  key={idx}
                  className="card-hover group"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:shadow-glow transition-all duration-300">
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{method.title}</h3>
                      {method.href ? (
                        <a
                          href={method.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors mb-2 block"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-gray-900 dark:text-white font-semibold mb-2">{method.value}</p>
                      )}
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{method.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Contact Form */}
          <div className="card animate-slide-up">
            <h2 className="text-2xl font-bold mb-8">Напишите нам</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Имя</label>
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus-visible:border-primary-500 transition-colors duration-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus-visible:border-primary-500 transition-colors duration-200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Тема</label>
                <input
                  type="text"
                  placeholder="О чем ваше письмо?"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus-visible:border-primary-500 transition-colors duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Сообщение</label>
                <textarea
                  placeholder="Расскажите нам подробнее..."
                  rows="6"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus-visible:border-primary-500 transition-colors duration-200 resize-none"
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Отправить сообщение
              </button>
            </form>
          </div>

          {/* FAQ */}
          <div className="mt-16 animate-slide-up">
            <h2 className="text-2xl font-bold mb-8">Часто задаваемые вопросы</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'Как долго обрабатываются запросы?',
                  a: 'Мы отвечаем на все запросы в течение 24-48 часов в рабочие дни.',
                },
                {
                  q: 'Есть ли поддержка на русском языке?',
                  a: 'Да, полная поддержка на русском языке доступна 24/7.',
                },
                {
                  q: 'Какие платежи вы принимаете?',
                  a: 'Мы принимаем все основные платежные системы: Stripe, Wise, Payoneer и другие.',
                },
              ].map((item, idx) => (
                <details key={idx} className="card group cursor-pointer">
                  <summary className="flex items-center justify-between font-semibold group-open:text-primary-600 dark:group-open:text-primary-400 transition-colors duration-200">
                    {item.q}
                    <span className="group-open:rotate-180 transition-transform duration-200">▼</span>
                  </summary>
                  <p className="text-gray-600 dark:text-gray-400 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
