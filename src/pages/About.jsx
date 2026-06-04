import { CheckCircle, Users, Zap } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-900">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-16 animate-slide-up">
            <h1 className="section-title mb-6">О нас</h1>
            <p className="section-subtitle">
              Все, что вам нужно знать о InfluenceHub Moldova
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-12">
            {/* Mission */}
            <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Наша миссия</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                InfluenceHub Moldova — платформа для поиска блогеров и рекламодателей. Мы помогаем брендам находить аудиторию, а блогерам зарабатывать на контенте. Наша цель — создать экосистему, где каждый может найти идеального партнера для сотрудничества.
              </p>
            </div>

            {/* Values */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">Наши ценности</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: CheckCircle,
                    title: 'Прозрачность',
                    description: 'Честные цены и условия для всех',
                  },
                  {
                    icon: Users,
                    title: 'Сообщество',
                    description: 'Поддержка друг друга и сотрудничество',
                  },
                  {
                    icon: Zap,
                    title: 'Инновация',
                    description: 'Постоянное улучшение и новые возможности',
                  },
                ].map((value, idx) => {
                  const Icon = value.icon
                  return (
                    <div key={idx} className="card">
                      <Icon size={32} className="text-primary-600 mb-4" />
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Statistics */}
            <div className="glass-card p-8 md:p-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">По цифрам</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { number: '20+', label: 'Блогеров' },
                  { number: '100+', label: 'Интеграций' },
                  { number: '1M+', label: 'Подписчиков' },
                  { number: '2026', label: 'Год основания' },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-text">{stat.number}</div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">Наша команда</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                InfluenceHub Moldova создана энтузиастами из Молдовы, которые верят в силу влияния и возможности монетизации контента. Мы постоянно работаем над улучшением платформы и добавлением новых функций для удобства наших пользователей.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
