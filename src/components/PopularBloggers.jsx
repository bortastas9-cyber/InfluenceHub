import { Search, Filter, ChevronRight } from 'lucide-react'
import { useState, useMemo } from 'react'
import BloggerCard from './BloggerCard'
import { bloggers } from '../data/bloggers'

const PLATFORMS = ['Instagram', 'YouTube', 'TikTok', 'Telegram']
const CATEGORIES = ['Авто', 'Спорт', 'Игры', 'Бизнес', 'Технологии', 'Музыка', 'Юмор', 'Лайфстайл']

export default function PopularBloggers() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [maxPrice, setMaxPrice] = useState(2000)

  const filteredBloggers = useMemo(() => {
    return bloggers.filter(blogger => {
      const matchesSearch = blogger.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blogger.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesPlatform = !selectedPlatform || blogger.platform === selectedPlatform
      const matchesCategory = !selectedCategory || blogger.category === selectedCategory
      const matchesPrice = blogger.price <= maxPrice

      return matchesSearch && matchesPlatform && matchesCategory && matchesPrice
    })
  }, [searchQuery, selectedPlatform, selectedCategory, maxPrice])

  const hasFilters = searchQuery || selectedPlatform || selectedCategory || maxPrice < 2000
  const featuredBlogger = filteredBloggers[0]
  const regularBloggers = filteredBloggers.slice(1)

  return (
    <section id="bloggers" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="section-title mb-4 animate-slide-up">Популярные блогеры</h2>
          <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Найдите идеального блогера для вашей кампании
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Поиск по имени или категории..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus-visible:border-primary-500 dark:focus-visible:border-primary-500 transition-colors duration-200"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {/* Platform Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
              <Filter size={16} />
              Платформа
            </label>
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white focus-visible:border-primary-500 transition-colors duration-200"
            >
              <option value="">Все платформы</option>
              {PLATFORMS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">Категория</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-white focus-visible:border-primary-500 transition-colors duration-200"
            >
              <option value="">Все категории</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div className="sm:col-span-2 lg:col-span-2">
            <label className="block text-sm font-semibold mb-2">
              Макс. цена: ${maxPrice}
            </label>
            <input
              type="range"
              min="100"
              max="2000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary-600"
            />
          </div>
        </div>

        {/* Reset Filters */}
        {hasFilters && (
          <div className="mb-8 flex gap-2 animate-slide-up">
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedPlatform('')
                setSelectedCategory('')
                setMaxPrice(2000)
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-200 font-medium"
            >
              ✕ Очистить ({filteredBloggers.length})
            </button>
          </div>
        )}

        {/* Results */}
        {filteredBloggers.length > 0 ? (
          <div className="space-y-8">
            {/* Featured Blogger */}
            {featuredBlogger && (
              <div className="animate-slide-up">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  ⭐ Рекомендуемый блогер
                </h3>
                <BloggerCard blogger={featuredBlogger} featured={true} />
              </div>
            )}

            {/* Regular Bloggers Grid */}
            {regularBloggers.length > 0 && (
              <div>
                <h3 className="text-lg font-bold mb-4">Другие блогеры</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {regularBloggers.map((blogger) => (
                    <div key={blogger.id} className="animate-fade-in">
                      <BloggerCard blogger={blogger} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">Блогеры не найдены</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Попробуйте изменить фильтры для поиска
            </p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedPlatform('')
                setSelectedCategory('')
                setMaxPrice(2000)
              }}
              className="btn-primary"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* View All Button */}
        {filteredBloggers.length > 0 && (
          <div className="mt-12 text-center animate-slide-up">
            <button className="btn-secondary inline-flex items-center gap-2 group">
              Просмотреть всех блогеров
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
