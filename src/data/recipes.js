/*
  Recipe library + lookup data for the "Add a recipe" flow.
  Food visuals use emoji + gradient (no photo assets yet).
*/

export const recipeLibrary = [
  { id: 'egg-benedict', title: 'Egg Benedict', emoji: '🍳', gradient: 'from-amber-200 to-orange-300', tags: ['Breakfast', 'Egg', 'Toddlers'], prep: '15 mins', cook: '30 mins', servings: 2 },
  { id: 'ramen-soup', title: 'Chicken asian ramen noodle soup', emoji: '🍜', gradient: 'from-orange-200 to-red-300', tags: ['Lunch', 'Soup', 'Toddlers'], prep: '20 mins', cook: '25 mins', servings: 2 },
  { id: 'potato-soup', title: 'Potato Soup', emoji: '🥣', gradient: 'from-emerald-200 to-teal-300', tags: ['Dinner', 'Soup'], prep: '10 mins', cook: '30 mins', servings: 4 },
  { id: 'chicken-alfredo', title: 'Grilled Chicken Alfredo', emoji: '🍝', gradient: 'from-rose-200 to-red-300', tags: ['Dinner', 'Meat'], prep: '15 mins', cook: '25 mins', servings: 3 },
  { id: 'veggie-pancakes', title: 'Veggie Pancakes', emoji: '🥞', gradient: 'from-rose-200 to-pink-300', tags: ['Breakfast', 'Vegetable'], prep: '10 mins', cook: '10 mins', servings: 2 },
  { id: 'fruit-yogurt', title: 'Fruit Yogurt Bowl', emoji: '🥗', gradient: 'from-violet-200 to-indigo-300', tags: ['Snack', 'Fruit', 'Dairy'], prep: '5 mins', cook: '5 mins', servings: 1 },
  { id: 'chunky-soup', title: 'Chunky Home-Style Soup', emoji: '🍲', gradient: 'from-emerald-200 to-teal-300', tags: ['Lunch', 'Vegetable'], prep: '15 mins', cook: '40 mins', servings: 2 },
]

export const recentSearches = ['Potato Soup', 'Egg Benedict', 'Grilled Chicken Alfredo']

export const ingredientCategories = [
  'Vegetable', 'Fruit', 'Grain', 'Meat', 'Fresh & Seafood', 'Dairy', 'Egg', 'Tree nut', 'Seed',
]

export const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

export const trackableKids = [
  { id: 'jonathan', name: 'Jonathan', age: '4.7 years', avatar: '👦' },
  { id: 'kathy', name: 'Kathy', age: '4.7 years', avatar: '👧' },
  { id: 'emily', name: 'Emily', age: '4.7 years', avatar: '👧' },
]
