<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-[#188440] border-b-[3px] border-[#facc15] shadow-sm">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-20 items-center justify-between">
          <h1 class="text-4xl text-white font-serif">SignCare.PH</h1>
          <div class="flex items-center space-x-4">
            <span class="text-white">Welcome, User!</span>
            <button @click="logout" class="text-white hover:text-gray-200 text-sm">
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="flex">
      <!-- Sidebar Navigation -->
      <aside class="w-64 bg-white shadow-lg min-h-[calc(100vh-5rem)]">
        <nav class="p-6">
          <ul class="space-y-2">
            <li v-for="item in navItems" :key="item.name">
              <router-link
                :to="item.path"
                class="flex items-center space-x-3 p-3 rounded-lg transition-colors"
                :class="[
                  $route.name === item.name 
                    ? 'bg-[#188440] text-white' 
                    : 'text-gray-700 hover:bg-green-50'
                ]"
              >
                <component :is="item.icon" class="w-5 h-5" />
                <span class="font-medium">{{ item.label }}</span>
              </router-link>
            </li>
          </ul>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 p-6">
        <div class="max-w-6xl mx-auto">
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Learn Sign Language</h1>
            <p class="text-gray-600">Step-by-step lessons to master Filipino Sign Language</p>
          </div>

          <!-- Progress -->
          <div class="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-semibold">Your Progress</h2>
              <span class="text-lg font-bold text-green-600">{{ progress }}% Complete</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-4">
              <div class="bg-green-600 h-4 rounded-full transition-all duration-300" 
                   :style="{ width: progress + '%' }"></div>
            </div>
            <div class="mt-4 flex justify-between text-sm text-gray-600">
              <span>{{ completedLessons }} of {{ totalLessons }} lessons completed</span>
              <span>{{ remainingLessons }} lessons remaining</span>
            </div>
          </div>

          <!-- Lesson Categories -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div v-for="category in categories" :key="category.id" 
                 class="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer group"
                 @click="selectCategory(category)"
                 :class="{ 'ring-2 ring-green-500': selectedCategory?.id === category.id }">
              <div class="flex items-center justify-between mb-3">
                <h3 class="text-lg font-semibold text-gray-900">{{ category.title }}</h3>
                <span class="text-2xl transition-transform group-hover:scale-110">{{ category.icon }}</span>
              </div>
              <p class="text-gray-600 text-sm mb-3">{{ category.description }}</p>
              <div class="flex justify-between text-sm text-gray-500">
                <span>{{ category.lessons }} lessons</span>
                <span class="font-semibold text-green-600">{{ category.progress }}% complete</span>
              </div>
              <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div class="bg-green-500 h-2 rounded-full transition-all duration-300" 
                     :style="{ width: category.progress + '%' }"></div>
              </div>
            </div>
          </div>

          <!-- Current Lessons -->
          <div v-if="selectedCategory" class="bg-white rounded-lg shadow-sm border p-6">
            <div class="flex items-center justify-between mb-6">
              <div>
                <h2 class="text-2xl font-semibold text-gray-900">{{ selectedCategory.title }} Lessons</h2>
                <p class="text-gray-600 mt-1">{{ selectedCategory.description }}</p>
              </div>
              <button @click="selectedCategory = null" 
                      class="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to Categories</span>
              </button>
            </div>

            <div class="space-y-4">
              <div v-for="lesson in selectedCategory.lessonsList" :key="lesson.id"
                   class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors group">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold transition-all duration-300"
                       :class="lesson.completed 
                         ? 'bg-green-100 text-green-600 ring-2 ring-green-200' 
                         : 'bg-gray-100 text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600'">
                    {{ lesson.completed ? '✓' : lesson.number }}
                  </div>
                  <div>
                    <h3 class="font-semibold text-gray-900">{{ lesson.title }}</h3>
                    <p class="text-sm text-gray-500">{{ lesson.description }}</p>
                    <div class="flex items-center space-x-4 mt-1">
                      <span class="text-xs text-gray-400 flex items-center">
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {{ lesson.duration }}
                      </span>
                      <span v-if="lesson.difficulty" 
                            class="text-xs px-2 py-1 rounded-full"
                            :class="getDifficultyClass(lesson.difficulty)">
                        {{ lesson.difficulty }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center space-x-3">
                  <button @click="startLesson(lesson)"
                          class="px-6 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2"
                          :class="lesson.completed 
                            ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                            : 'bg-green-600 text-white hover:bg-green-700'">
                    <span>{{ lesson.completed ? 'Review' : 'Start' }}</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Practice -->
          <div v-if="!selectedCategory" class="bg-white rounded-lg shadow-sm border p-6">
            <h2 class="text-xl font-semibold mb-4">Quick Practice</h2>
            <p class="text-gray-600 mb-4">Practice common signs to build your muscle memory</p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button v-for="sign in quickSigns" :key="sign.name" 
                      @click="practiceSign(sign)"
                      class="p-4 border-2 border-gray-200 rounded-lg text-center hover:border-green-500 hover:bg-green-50 transition-all duration-300 group">
                <span class="text-3xl block mb-2 transition-transform group-hover:scale-110">{{ sign.emoji }}</span>
                <span class="text-sm font-medium text-gray-900 block">{{ sign.name }}</span>
                <span class="text-xs text-gray-500 mt-1">{{ sign.fslName }}</span>
              </button>
            </div>
          </div>

          <!-- Achievement Badges -->
          <div v-if="!selectedCategory" class="bg-white rounded-lg shadow-sm border p-6 mt-6">
            <h2 class="text-xl font-semibold mb-4">Your Achievements</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div v-for="badge in achievements" :key="badge.name"
                   class="text-center p-4 rounded-lg transition-all duration-300"
                   :class="badge.earned ? 'bg-yellow-50 border-2 border-yellow-200' : 'bg-gray-50 border-2 border-gray-200 opacity-50'">
                <div class="text-2xl mb-2">{{ badge.emoji }}</div>
                <h3 class="font-semibold text-sm mb-1">{{ badge.name }}</h3>
                <p class="text-xs text-gray-500">{{ badge.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Icons for navigation
const DashboardIcon = { template: '<svg>📊</svg>' }
const LearningIcon = { template: '<svg>📚</svg>' }
const CameraIcon = { template: '<svg>📷</svg>' }
const ChatIcon = { template: '<svg>💬</svg>' }
const LogsIcon = { template: '<svg>📋</svg>' }

const navItems = ref([
  { label: 'Dashboard', name: 'Dashboard', path: '/', icon: DashboardIcon },
  { label: 'Learn Signs', name: 'Learning', path: '/learning', icon: LearningIcon },
  { label: 'Practice Camera', name: 'Camera', path: '/camera', icon: CameraIcon },
  { label: 'Tutor Chat', name: 'Chat', path: '/chat', icon: ChatIcon },
  { label: 'Session Logs', name: 'SessionLog', path: '/sessionlog', icon: LogsIcon },
])

const categories = ref([
  {
    id: 1,
    title: 'Basic Alphabet',
    icon: '🔤',
    description: 'Learn the sign language alphabet from A to Z',
    lessons: 26,
    progress: 65,
    lessonsList: [
      { id: 1, number: 1, title: 'Letter A', description: 'Learn sign for letter A', duration: '5 mins', completed: true, difficulty: 'Easy' },
      { id: 2, number: 2, title: 'Letter B', description: 'Learn sign for letter B', duration: '5 mins', completed: true, difficulty: 'Easy' },
      { id: 3, number: 3, title: 'Letter C', description: 'Learn sign for letter C', duration: '5 mins', completed: false, difficulty: 'Easy' },
      { id: 4, number: 4, title: 'Letter D', description: 'Learn sign for letter D', duration: '5 mins', completed: false, difficulty: 'Easy' },
      { id: 5, number: 5, title: 'Letter E', description: 'Learn sign for letter E', duration: '5 mins', completed: false, difficulty: 'Easy' },
    ]
  },
  {
    id: 2,
    title: 'Common Phrases',
    icon: '💬',
    description: 'Essential everyday phrases and greetings',
    lessons: 15,
    progress: 30,
    lessonsList: [
      { id: 6, number: 1, title: 'Hello/Goodbye', description: 'Basic greetings in FSL', duration: '8 mins', completed: true, difficulty: 'Easy' },
      { id: 7, number: 2, title: 'Thank You', description: 'Expressing gratitude', duration: '6 mins', completed: false, difficulty: 'Easy' },
      { id: 8, number: 3, title: 'How Are You?', description: 'Asking about well-being', duration: '7 mins', completed: false, difficulty: 'Easy' },
    ]
  },
  {
    id: 3,
    title: 'Numbers',
    icon: '🔢',
    description: 'Counting and numbers in sign language',
    lessons: 10,
    progress: 10,
    lessonsList: [
      { id: 9, number: 1, title: 'Numbers 1-10', description: 'Basic counting', duration: '10 mins', completed: false, difficulty: 'Easy' },
      { id: 10, number: 2, title: 'Numbers 11-20', description: 'Advanced counting', duration: '12 mins', completed: false, difficulty: 'Medium' },
    ]
  },
  {
    id: 4,
    title: 'Family & Relationships',
    icon: '👨‍👩‍👧‍👦',
    description: 'Signs for family members and relationships',
    lessons: 12,
    progress: 0,
    lessonsList: [
      { id: 11, number: 1, title: 'Immediate Family', description: 'Mother, father, siblings', duration: '8 mins', completed: false, difficulty: 'Easy' },
    ]
  },
  {
    id: 5,
    title: 'Food & Dining',
    icon: '🍽️',
    description: 'Signs related to food and eating',
    lessons: 18,
    progress: 0,
    lessonsList: [
      { id: 12, number: 1, title: 'Basic Foods', description: 'Common food items', duration: '9 mins', completed: false, difficulty: 'Easy' },
    ]
  },
  {
    id: 6,
    title: 'Emergency Signs',
    icon: '🆘',
    description: 'Important signs for emergency situations',
    lessons: 8,
    progress: 0,
    lessonsList: [
      { id: 13, number: 1, title: 'Help & Emergency', description: 'Critical communication signs', duration: '6 mins', completed: false, difficulty: 'Easy' },
    ]
  }
])

const selectedCategory = ref<any>(null)
const quickSigns = ref([
  { name: 'Hello', emoji: '👋', fslName: 'Kamusta' },
  { name: 'Thank You', emoji: '🙏', fslName: 'Salamat' },
  { name: 'Help', emoji: '🆘', fslName: 'Tulong' },
  { name: 'Water', emoji: '💧', fslName: 'Tubig' },
  { name: 'Food', emoji: '🍚', fslName: 'Pagkain' },
  { name: 'Home', emoji: '🏠', fslName: 'Bahay' },
  { name: 'Family', emoji: '👪', fslName: 'Pamilya' },
  { name: 'Friend', emoji: '🤝', fslName: 'Kaibigan' }
])

const achievements = ref([
  { name: 'First Steps', emoji: '👣', description: 'Complete your first lesson', earned: true },
  { name: 'Alphabet Master', emoji: '🔤', description: 'Complete alphabet category', earned: false },
  { name: 'Quick Learner', emoji: '⚡', description: 'Complete 10 lessons', earned: true },
  { name: 'Practice Makes Perfect', emoji: '🎯', description: 'Practice 10 signs', earned: false }
])

const totalLessons = computed(() => {
  return categories.value.reduce((sum, cat) => sum + cat.lessons, 0)
})

const completedLessons = computed(() => {
  return categories.value.reduce((sum, cat) => {
    const completed = cat.lessonsList.filter((l: any) => l.completed).length
    return sum + completed
  }, 0)
})

const remainingLessons = computed(() => {
  return totalLessons.value - completedLessons.value
})

const progress = computed(() => {
  return Math.round((completedLessons.value / totalLessons.value) * 100)
})

function selectCategory(category: any) {
  selectedCategory.value = category
}

function startLesson(lesson: any) {
  // Mark lesson as completed for demo purposes
  if (!lesson.completed) {
    lesson.completed = true
    // Update category progress
    const category = categories.value.find(cat => cat.lessonsList.includes(lesson))
    if (category) {
      const completedInCategory = category.lessonsList.filter((l: any) => l.completed).length
      category.progress = Math.round((completedInCategory / category.lessons) * 100)
    }
  }
  
  // In real app, this would navigate to lesson detail
  // For now, redirect to camera for practice
  router.push('/camera')
}

function practiceSign(sign: any) {
  // Quick practice - go directly to camera with this sign
  router.push('/camera')
}

function getDifficultyClass(difficulty: string) {
  switch (difficulty) {
    case 'Easy': return 'bg-green-100 text-green-800'
    case 'Medium': return 'bg-yellow-100 text-yellow-800'
    case 'Hard': return 'bg-red-100 text-red-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

function logout() {
  localStorage.removeItem('isAuthenticated')
  router.push('/login')
}
</script>

<style scoped>
/* Additional custom styles can be added here if needed */
</style>