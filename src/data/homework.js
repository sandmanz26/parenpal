/*
  Homework tracker data. Overview (Today cards, monthly %, status counts) is
  shown in the FILLED demo state; EMPTY shows the empty state.
  Design typos fixed: "Match" → "Math", "Hight" → "High".
*/

export const subjects = [
  'English', 'Art', 'Math', 'Physical', 'Music', 'History', 'Science', 'Computer Science', 'Health Education',
]

export const urgencyLevels = ['High', 'Medium', 'Low']

export const subjectIcon = {
  English: '🔤',
  Art: '🎨',
  Math: '➗',
  Physical: '🤸',
  Music: '🎵',
  History: '📜',
  Science: '🔬',
  'Computer Science': '💻',
  'Health Education': '🍎',
}

export const statusMeta = {
  todo: { label: 'Todo', badge: 'bg-sky-50 text-sky-600' },
  'in-progress': { label: 'In progress', badge: 'bg-amber-50 text-amber-600' },
  completed: { label: 'Completed', badge: 'bg-grow-50 text-grow-600' },
  overdue: { label: 'Overdue', badge: 'bg-red-50 text-red-600' },
}

export const priorityMeta = {
  High: 'bg-rose-50 text-rose-600',
  Medium: 'bg-amber-50 text-amber-600',
  Low: 'bg-grow-50 text-grow-600',
}

// Status tiles shown on the overview (icon + tone).
export const statusTiles = [
  { key: 'todo', label: 'Todo', emoji: '📋', tile: 'bg-sky-50' },
  { key: 'in-progress', label: 'In progress', emoji: '⏳', tile: 'bg-amber-50' },
  { key: 'completed', label: 'Completed', emoji: '✅', tile: 'bg-grow-50' },
  { key: 'overdue', label: 'Overdue', emoji: '⚠️', tile: 'bg-red-50' },
]

export const monthlyProgress = 69

export const homeworkTasks = [
  { id: 1, title: 'Vocabulary - Colors', subject: 'English', priority: 'High', status: 'in-progress', due: 'Today' },
  { id: 2, title: 'Animal painting', subject: 'Art', priority: 'Medium', status: 'in-progress', due: 'Today' },
  { id: 3, title: 'Shapes & patterns', subject: 'Math', priority: 'Low', status: 'in-progress', due: 'Today' },
  { id: 4, title: 'Vocabulary - Number', subject: 'English', priority: 'High', status: 'todo', due: 'Tomorrow' },
  { id: 5, title: 'Counting 1 to 10', subject: 'Math', priority: 'Medium', status: 'todo', due: 'Tomorrow' },
  { id: 6, title: 'Color sorting', subject: 'Art', priority: 'Low', status: 'todo', due: 'Wed' },
  { id: 7, title: 'Alphabet tracing', subject: 'English', priority: 'Medium', status: 'completed', due: 'Yesterday' },
  { id: 8, title: 'Nursery rhyme', subject: 'Music', priority: 'Low', status: 'completed', due: 'Yesterday' },
  { id: 9, title: 'Body parts', subject: 'Science', priority: 'Medium', status: 'completed', due: 'Mon' },
  { id: 10, title: 'Story reading', subject: 'English', priority: 'High', status: 'overdue', due: 'Overdue' },
]

// First two cards shown under "Today" on the overview.
export const todayHomework = homeworkTasks.filter((t) => t.due === 'Today').slice(0, 2)

export function statusCount(status) {
  return homeworkTasks.filter((t) => t.status === status).length
}
