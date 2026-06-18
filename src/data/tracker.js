/*
  Tracker hub categories + the "Add meal" type configs.
  Icons use emoji + tinted tiles (consistent with the rest of the app).
*/

export const trackerCategories = [
  { slug: 'meal', label: 'Meal', emoji: '🍗', tile: 'bg-amber-50', ready: true },
  { slug: 'homework', label: 'Homework', emoji: '🎒', tile: 'bg-violet-100' },
  { slug: 'pumping', label: 'Pumping', emoji: '🍼', tile: 'bg-pink-50' },
  { slug: 'activities', label: 'Activities', emoji: '🐴', tile: 'bg-sky-50' },
  { slug: 'sleep', label: 'Sleep', emoji: '🌙', tile: 'bg-violet-50' },
  { slug: 'growth', label: 'Growth', emoji: '👟', tile: 'bg-grow-50' },
  { slug: 'medication', label: 'Medication', emoji: '💊', tile: 'bg-red-50' },
  { slug: 'vaccine', label: 'Vaccine', emoji: '💉', tile: 'bg-amber-50' },
  { slug: 'custom', label: 'Custom', emoji: '⚙️', tile: 'bg-indigo-50' },
]

/*
  Each meal type drives its own form. `fields` is a small declarative spec the
  form renderer iterates over. Only `Bottle` was provided in the design; `Breast`
  and `Meal` use sensible inferred fields with the same structure.
*/
export const mealEntryTypes = [
  {
    id: 'bottle',
    label: 'Bottle',
    emoji: '🍼',
    tile: 'bg-sky-50',
    dateSection: { label: 'Time of feeding', showTime: true },
    fields: [
      { name: 'milk', label: 'Type', required: true, kind: 'select', placeholder: 'Breast milk or Formula', options: ['Breast milk', 'Formula'] },
      { name: 'amount', label: 'How much was enjoyed?', required: true, kind: 'number', placeholder: 'Enter amount in ml.', unit: 'ml' },
    ],
  },
  {
    id: 'breast',
    label: 'Breast',
    emoji: '🤱',
    tile: 'bg-pink-50',
    dateSection: { label: 'Date', showTime: false },
    // Live total of both sides, shown above the inputs (e.g. 30 + 25 = 55.00).
    total: { label: 'Total', sumFields: ['left', 'right'], unit: 'min' },
    requireAny: ['left', 'right'], // at least one side must be filled
    fields: [
      // Design typo "deeding" corrected to "feeding".
      { name: 'left', label: 'Left breast feeding time', kind: 'number', placeholder: 'Enter total feeding time (minutes)', unit: 'min' },
      { name: 'right', label: 'Right breast feeding time', kind: 'number', placeholder: 'Enter total feeding time (minutes)', unit: 'min' },
    ],
  },
  {
    id: 'meal',
    label: 'Meal',
    emoji: '🥗',
    tile: 'bg-amber-50',
    dateSection: { label: 'Time of feeding', showTime: true },
    fields: [
      { name: 'food', label: 'What did they eat?', required: true, kind: 'text', placeholder: 'e.g. Meatball Taquitos' },
      { name: 'amount', label: 'How much was enjoyed?', required: false, kind: 'select', placeholder: 'Portion', options: ['A little', 'Half', 'All'] },
    ],
  },
]
