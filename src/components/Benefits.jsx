import { Shield, Zap, Filter, Headphones, Lock } from 'lucide-react'

const benefits = [
  {
    icon: Shield,
    title: 'Проверенные блогеры',
    description: 'Все профили проверены вручную',
  },
  {
    icon: Zap,
    title: 'Быстрый поиск',
    description: 'Найдите идеального блогера за 5 минут',
  },
  {
    icon: Filter,
    title: 'Удобные фильтры',
    description: 'Фильтруйте по платформе, подписчикам и цене',
  },
  {
    icon: Headphones,
    title: 'Поддержка пользователей',
    description: '24/7 помощь на русском языке',
  },
  {
    icon: Lock,
    title: 'Безопасные сделки',
    description: 'Защита обеих сторон с эскроу платежами',
  },
]

function BenefitCard({ benefit, index }) {
  const Icon = benefit.icon
  return (
    <div
      className="glass-card p-6 md:p-8 group hover:shadow-glow transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon size={28} className="text-white" />
      </div>
      <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
    </div>
  )
}

export default function Benefits() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4 animate-slide-up">Преимущества платформы</h2>
          <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Почему выбирают InfluenceHub
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {benefits.map((benefit, idx) => (
            <BenefitCard key={idx} benefit={benefit} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
