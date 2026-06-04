import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Benefits from '../components/Benefits'
import PopularBloggers from '../components/PopularBloggers'

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-900">
      <Hero />
      <Benefits />
      <HowItWorks />
      <PopularBloggers />
    </div>
  )
}
