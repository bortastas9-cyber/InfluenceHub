import { useEffect, useState } from 'react'
import { Users, TrendingUp, Sparkles } from 'lucide-react'

const Counter = ({ end, label, duration = 2000 }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = (timestamp - startTime) / duration
      if (progress < 1) {
        setCount(Math.floor(progress * end))
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }
    requestAnimationFrame(animate)
  }, [end, duration])

  return (
    <div className="text-center animate-slide-up">
      <div className="text-4xl md:text-5xl font-bold bg-gradient-text">{count}+</div>
      <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2">{label}</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-6 py-3 mb-8 animate-slide-down">
          <Sparkles size={18} className="text-primary-500" />
          <span className="text-sm font-semibold bg-gradient-text">Премиум платформа для рекламы №1</span>
        </div>

        {/* Main Title */}
        <h1 className="section-title mb-6 animate-slide-up">
          Найдите блогеров для рекламы или
          <span className="gradient-text"> начните зарабатывать</span>
        </h1>

        {/* Subtitle */}
        <p className="section-subtitle mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
          InfluenceHub Moldova — платформа для поиска блогеров и рекламодателей. Мы помогаем брендам находить аудиторию, а блогерам зарабатывать на контенте.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <button className="btn-primary flex items-center justify-center gap-2 text-lg py-4 group">
            <Users size={24} className="group-hover:scale-110 transition-transform" />
            Я блогер
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2 text-lg py-4 group">
            <TrendingUp size={24} className="group-hover:scale-110 transition-transform" />
            Я рекламодатель
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t border-gray-200 dark:border-gray-800">
          <Counter end={20} label="Блогеров" />
          <Counter end={1000000} label="Подписчиков" />
          <Counter end={100} label="Рекламных интеграций" />
        </div>
      </div>
    </section>
  )
}
