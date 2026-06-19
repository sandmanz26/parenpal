import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import { DemoStateProvider } from './context/DemoStateContext'
import LandingPage from './pages/LandingPage'
import AppLayout from './components/app/AppLayout'
import DashboardPage from './pages/DashboardPage'
import MealPlannerPage from './pages/MealPlannerPage'
import TrackerPage from './pages/TrackerPage'
import MealTrackerPage from './pages/MealTrackerPage'
import HomeworkTrackerPage from './pages/HomeworkTrackerPage'
import HomeworkTasksPage from './pages/HomeworkTasksPage'
import AddKidPage from './pages/AddKidPage'
import PlaceholderPage from './pages/PlaceholderPage'

/* Stand-in for tracker categories not built yet (Homework, Sleep, …). */
function TrackerCategoryPlaceholder() {
  const { slug } = useParams()
  const title = slug.charAt(0).toUpperCase() + slug.slice(1)
  return <PlaceholderPage title={title} />
}

export default function App() {
  return (
    <DemoStateProvider>
      <BrowserRouter>
        <Routes>
          {/* Marketing */}
          <Route path="/" element={<LandingPage />} />

          {/* Focused onboarding flow (no app chrome) */}
          <Route
            path="/app/add-kid"
            element={
              <div className="min-h-screen bg-lavender-50 px-5 py-8">
                <AddKidPage />
              </div>
            }
          />

          {/* App shell with sidebar / bottom nav */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="tracker" element={<TrackerPage />} />
            <Route path="tracker/meal" element={<MealTrackerPage />} />
            <Route path="tracker/homework" element={<HomeworkTrackerPage />} />
            <Route path="tracker/homework/tasks" element={<HomeworkTasksPage />} />
            <Route path="tracker/:slug" element={<TrackerCategoryPlaceholder />} />
            <Route path="meal-planner" element={<MealPlannerPage />} />
            <Route path="parenting" element={<PlaceholderPage title="Parenting" />} />
            <Route path="premium" element={<PlaceholderPage title="Premium" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DemoStateProvider>
  )
}
