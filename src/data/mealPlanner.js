/*
  Meal Planner mock data with FILLED / EMPTY variants for the demo switcher.
  Recipe photos are represented by an emoji + gradient (no image assets yet).
*/

export const weekDays = [
  { dow: 'Sun', date: 11, active: true },
  { dow: 'Mon', date: 12 },
  { dow: 'Tue', date: 13 },
  { dow: 'Wed', date: 14 },
  { dow: 'Thu', date: 15 },
  { dow: 'Fri', date: 16 },
  { dow: 'Sat', date: 17 },
]

export const suggestions = [
  { id: 1, title: 'Egg Benedict', meta: '45 Mins · Intermediate', emoji: '🍳', gradient: 'from-amber-200 to-orange-300', liked: true },
  { id: 2, title: 'Chunky Home-Style Soup', meta: '1 serving · Intermediate', emoji: '🥣', gradient: 'from-emerald-200 to-teal-300' },
  { id: 3, title: 'Veggie Pancakes', meta: '20 Mins · Easy', emoji: '🥞', gradient: 'from-rose-200 to-pink-300' },
  { id: 4, title: 'Fruit Yogurt Bowl', meta: '10 Mins · Easy', emoji: '🥗', gradient: 'from-violet-200 to-indigo-300' },
]

// The three meal slots; `recipe` is null when nothing is planned (empty state).
const MEAL_SLOTS = [
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'dinner', label: 'Dinner' },
]

const filled = {
  breakfast: { title: 'Egg Benedict', meta: '45 Mins · Intermediate', emoji: '🍳', gradient: 'from-amber-200 to-orange-300' },
  lunch: { title: 'Grilled Chicken & Rice', meta: '30 Mins · Easy', emoji: '🍗', gradient: 'from-lime-200 to-green-300' },
  dinner: { title: 'Creamy Veggie Pasta', meta: '25 Mins · Easy', emoji: '🍝', gradient: 'from-rose-200 to-red-300' },
}

const empty = { breakfast: null, lunch: null, dinner: null }

const mealsByState = { filled, empty }

export function getMeals(state) {
  return MEAL_SLOTS.map((slot) => ({
    ...slot,
    recipe: (mealsByState[state] ?? filled)[slot.key],
  }))
}
