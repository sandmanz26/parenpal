/*
  Mock data for the dashboard, split into FILLED and EMPTY variants so the
  demo switcher can toggle between them. In a real build this comes from an API.
*/

export const activeChild = {
  name: 'Jonathan',
  age: '4.7 years',
  avatar: '👦',
}

const filled = {
  today: { done: 2, upcoming: 3 },
  activities: [
    { id: 1, title: 'Breakfast', tag: 'Meal', detail: 'Meatball Taquitos', time: '08.30 AM', emoji: '🥗', tone: 'amber' },
    { id: 2, title: 'Playtime', tag: 'Play', detail: 'Backyard slide', time: '10.00 AM', emoji: '🛝', tone: 'pink' },
    { id: 3, title: 'Nap', tag: 'Sleep', detail: 'Afternoon rest', time: '01.00 PM', emoji: '😴', tone: 'indigo' },
    { id: 4, title: 'Reading', tag: 'Learn', detail: 'Picture book', time: '04.30 PM', emoji: '📚', tone: 'green' },
  ],
  // NOTE: reference screenshot showed "103 kg" for height — corrected to cm.
  health: [
    { key: 'weight', value: '12.8', unit: 'kg', label: 'Weight', trend: 'down', icon: 'scale' },
    { key: 'height', value: '103', unit: 'cm', label: 'Height', trend: 'up', icon: 'ruler' },
    { key: 'steps', value: '129', unit: 'steps', label: '1 hr ago', trend: null, icon: 'steps' },
  ],
  sleep: [
    { value: '9.25 PM', label: 'Bedtime' },
    { value: '8.35 hrs', label: 'Slept' },
    { value: '1.20 hrs', label: 'Awake' },
  ],
  meal: [
    { value: '80 ml', label: 'Bottle' },
    { value: '120 kcal', label: 'Intake' },
    { value: '2 hrs ago', label: 'Last feed' },
  ],
  // Fixed: milestones now hold milestone data (screenshot duplicated meal placeholders).
  milestones: [
    { id: 1, title: 'Speaks in full sentences', status: 'done' },
    { id: 2, title: 'Hops on one foot', status: 'done' },
    { id: 3, title: 'Draws a person with 3 parts', status: 'next' },
  ],
  // Fixed: tip of the day now holds an actual parenting tip.
  tip: {
    category: 'Development',
    title: 'Let them choose',
    body: 'Offer two outfit options each morning. Small choices build confidence and independence at this age.',
  },
}

const empty = {
  today: { done: 0, upcoming: 0 },
  activities: [],
  health: [],
  sleep: [],
  meal: [],
  milestones: [],
  tip: null,
}

const dashboardByState = { filled, empty }

export function getDashboard(state) {
  return dashboardByState[state] ?? filled
}
