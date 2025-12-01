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
      <!-- Sidebar -->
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
      <main class="flex-1 p-8">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Learning Dashboard</h1>
          <p class="text-gray-600">Welcome to your sign language learning journey</p>
        </div>

        <!-- Quick Stats -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white p-6 rounded-lg shadow-sm border">
            <div class="flex items-center">
              <div class="p-3 rounded-full bg-blue-100 text-blue-600">
                <LearningIcon class="w-6 h-6" />
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Lessons Completed</p>
                <p class="text-2xl font-bold text-gray-900">12/50</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-sm border">
            <div class="flex items-center">
              <div class="p-3 rounded-full bg-green-100 text-green-600">
                <CameraIcon class="w-6 h-6" />
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Practice Sessions</p>
                <p class="text-2xl font-bold text-gray-900">24</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-sm border">
            <div class="flex items-center">
              <div class="p-3 rounded-full bg-purple-100 text-purple-600">
                <ChatIcon class="w-6 h-6" />
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Tutor Chats</p>
                <p class="text-2xl font-bold text-gray-900">8</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <h2 class="text-xl font-semibold mb-4">Recent Activity</h2>
          <div class="space-y-4">
            <div v-for="activity in recentActivities" :key="activity.id" 
                 class="flex items-center space-x-4 p-3 border rounded-lg">
              <div class="w-3 h-3 rounded-full" :class="activity.color"></div>
              <div class="flex-1">
                <p class="font-medium">{{ activity.title }}</p>
                <p class="text-sm text-gray-500">{{ activity.time }}</p>
              </div>
              <span class="text-sm text-gray-500">{{ activity.duration }}</span>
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

// Icons (simplified)
const LearningIcon = { template: '<svg>📚</svg>' }
const CameraIcon = { template: '<svg>📷</svg>' }
const ChatIcon = { template: '<svg>💬</svg>' }
const LogsIcon = { template: '<svg>📊</svg>' }

const router = useRouter()

const navItems = ref([
  { label: 'Dashboard', name: 'Dashboard', path: '/', icon: LearningIcon },
  { label: 'Learn Signs', name: 'Learning', path: '/learning', icon: LearningIcon },
  { label: 'Practice Camera', name: 'Camera', path: '/camera', icon: CameraIcon },
  { label: 'Tutor Chat', name: 'Chat', path: '/chat', icon: ChatIcon },
  { label: 'Session Logs', name: 'SessionLog', path: '/sessionlog', icon: LogsIcon },
])

const recentActivities = ref([
  { id: 1, title: 'Basic Alphabet - Letter A', time: '2 hours ago', duration: '15 mins', color: 'bg-green-500' },
  { id: 2, title: 'Practice Session with Camera', time: '1 day ago', duration: '20 mins', color: 'bg-blue-500' },
  { id: 3, title: 'Chat with Tutor Maria', time: '2 days ago', duration: '30 mins', color: 'bg-purple-500' },
])

const logout = () => {
  localStorage.removeItem('isAuthenticated')
  router.push('/login')
}
</script>