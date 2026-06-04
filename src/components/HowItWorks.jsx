import { Check, Zap, Gift } from 'lucide-react'

const steps = [
  {
    title: 'Создать профиль',
    description: 'Заполните информацию о себе за 5 минут',
    icon: Check,
  },
  {
    title: 'Указать цену',
    description: 'Установите стоимость за рекламный пост',
    icon: Gift,
  },
  {
    title: 'Получать заказы',
    description: 'Начните зарабатывать на своем контенте',
    icon: Zap,
  },
]

const advSteps = [
  {
    title: 'Найти блогера',
    description: 'Используйте фильтры для поиска',
    icon: Check,
  },
  {
    title: 'Отправить заявку',
    description: 'Свяжитесь напрямую с блогером',
    icon: Gift,
  },
  {
    title: 'Запустить рекламу',
    description: 'Отслеживайте результаты в реальном времени',
    icon: Zap,
  },
]

function StepCard({ step, index }) {
  const Icon = step.icon
  return (
    <div
      className="card-hover group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-300">
        <Icon size={32} className="text-white" />
      </div>
      <h3 className="text-xl font-bold mb-3">{step.title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4 animate-slide-up">Как это работает</h2>
          <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Простой и удобный процесс для всех
          </p>
        </div>

        {/* For Bloggers */}
        <div className="mb-20">
          <h3 className="text-2xl md:text-3xl font-bold mb-12 text-center">Для блогеров</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, idx) => (
              <StepCard key={idx} step={step} index={idx} />
            ))}
          </div>
        </div>

        {/* For Advertisers */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-12 text-center">Для рекламодателей</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {advSteps.map((step, idx) => (
              <StepCard key={idx} step={step} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
