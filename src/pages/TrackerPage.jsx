import { useNavigate } from 'react-router-dom'
import { BellIcon, MenuIcon } from '../components/icons'
import { trackerCategories } from '../data/tracker'

function CategoryCard({ category, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-start gap-4 rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-lavender-200 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-900/5"
    >
      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${category.tile}`}>
        {category.emoji}
      </span>
      <span className="font-extrabold text-ink">{category.label}</span>
    </button>
  )
}

export default function TrackerPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-ink">Tracker</h1>
        <div className="flex items-center gap-2">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200 hover:bg-lavender-50">
            <BellIcon className="h-5 w-5" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200 hover:bg-lavender-50">
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {trackerCategories.map((category) => (
          <CategoryCard
            key={category.slug}
            category={category}
            onClick={() => navigate(category.ready ? '/app/tracker/meal' : `/app/tracker/${category.slug}`)}
          />
        ))}
      </div>
    </div>
  )
}
