import { Star, CheckCircle, MessageCircle } from 'lucide-react'

const platformColors = {
  Instagram: 'from-pink-500 to-rose-500',
  YouTube: 'from-red-600 to-red-700',
  TikTok: 'from-gray-900 to-black dark:from-white dark:to-gray-300',
  Telegram: 'from-sky-500 to-blue-600',
}

export default function BloggerCard({ blogger, featured = false }) {
  const bgGradient = platformColors[blogger.platform] || 'from-gray-500 to-gray-600'

  return (
    <div className={`group ${featured ? 'md:col-span-2' : ''}`}>
      <div className="card-hover h-full overflow-hidden">
        {/* Image Container */}
        <div className="relative mb-6 overflow-hidden rounded-2xl h-48 md:h-64 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-700">
          <img
            src={blogger.image}
            alt={blogger.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />

          {/* Platform Badge */}
          <div className={`absolute top-4 left-4 bg-gradient-to-r ${bgGradient} text-white px-4 py-2 rounded-full text-xs font-bold backdrop-blur-sm`}>
            {blogger.platform}
          </div>

          {/* Verified Badge */}
          {blogger.verified && (
            <div className="absolute top-4 right-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full p-2 shadow-lg">
              <CheckCircle size={20} className="text-white" />
            </div>
          )}

          {/* Rating Badge */}
          <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-dark-800/90 backdrop-blur-sm px-3 py-2 rounded-xl flex items-center gap-1 text-sm font-semibold">
            <Star size={16} className="text-yellow-500 fill-yellow-500" />
            {blogger.rating}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {/* Name and Category */}
          <div>
            <h3 className="text-lg font-bold line-clamp-2">{blogger.name}</h3>
            <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold">{blogger.category}</p>
          </div>

          {/* Stats */}
          <div className="space-y-3 py-3 border-t border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Подписчики</span>
              <span className="font-bold text-gray-900 dark:text-white">
                {blogger.followers >= 1000000
                  ? `${(blogger.followers / 1000000).toFixed(1)}M`
                  : `${(blogger.followers / 1000).toFixed(0)}K`}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-full rounded-full transition-all duration-1000"
                style={{ width: `${Math.min((blogger.followers / 2000000) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Price */}
          <div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-bold bg-gradient-text">${blogger.price}</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">за пост</span>
            </div>

            {/* Contact Button */}
            <button className="w-full btn-primary flex items-center justify-center gap-2 group/btn">
              <MessageCircle size={18} className="group-hover/btn:scale-110 transition-transform" />
              Связаться
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
