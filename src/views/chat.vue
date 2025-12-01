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

      <!-- Main Chat Content -->
      <main class="flex-1 p-6">
        <div class="max-w-4xl mx-auto">
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Tutor Chat</h1>
            <p class="text-gray-600">Connect with sign language tutors for real-time assistance</p>
          </div>

          <!-- Chat Container -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <!-- Chat Header -->
            <div class="bg-green-50 px-6 py-4 border-b border-gray-200">
              <div class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <h3 class="font-semibold text-gray-900">Tutor Maria</h3>
                  <p class="text-sm text-gray-600">Online - Filipino Sign Language Specialist</p>
                </div>
              </div>
            </div>

            <!-- Messages Area -->
            <div class="h-96 overflow-y-auto p-6 bg-gray-25" ref="messagesBox">
              <div v-for="(message, index) in messages" :key="index" class="mb-4">
                <!-- Tutor Message -->
                <div v-if="message.from === 'tutor'" class="flex items-start space-x-3">
                  <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="text-green-600 text-sm font-bold">T</span>
                  </div>
                  <div class="flex-1">
                    <div class="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3 max-w-md">
                      <p class="text-gray-800">{{ message.text }}</p>
                    </div>
                    <span class="text-xs text-gray-500 mt-1 block">{{ message.time }}</span>
                  </div>
                </div>

                <!-- User Message -->
                <div v-else class="flex items-start space-x-3 justify-end">
                  <div class="flex-1 max-w-md">
                    <div class="bg-green-600 text-white rounded-2xl rounded-tr-none px-4 py-3">
                      <p>{{ message.text }}</p>
                    </div>
                    <span class="text-xs text-gray-500 mt-1 block text-right">{{ message.time }}</span>
                  </div>
                  <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="text-gray-600 text-sm font-bold">Y</span>
                  </div>
                </div>
              </div>

              <!-- Typing Indicator -->
              <div v-if="isTyping" class="flex items-start space-x-3 mb-4">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-green-600 text-sm font-bold">T</span>
                </div>
                <div class="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3">
                  <div class="flex space-x-1">
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Input Area -->
            <div class="border-t border-gray-200 p-4 bg-white">
              <div class="flex space-x-3">
                <div class="flex-1">
                  <input 
                    v-model="text" 
                    @keyup.enter="send" 
                    placeholder="Type your message here..." 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                    :disabled="isTyping"
                  />
                </div>
                <button 
                  @click="send" 
                  :disabled="!text.trim() || isTyping"
                  class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium flex items-center space-x-2"
                >
                  <span>Send</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <p class="text-xs text-gray-500 mt-2 text-center">
                Press Enter to send • Connect with tutors for sign language guidance
              </p>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <div class="text-2xl mb-2">📚</div>
              <h3 class="font-semibold text-gray-900 mb-1">Learning Resources</h3>
              <p class="text-sm text-gray-600">Access sign language materials</p>
            </div>
            <div class="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <div class="text-2xl mb-2">🎥</div>
              <h3 class="font-semibold text-gray-900 mb-1">Video Call</h3>
              <p class="text-sm text-gray-600">Start video session with tutor</p>
            </div>
            <div class="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <div class="text-2xl mb-2">💬</div>
              <h3 class="font-semibold text-gray-900 mb-1">Common Phrases</h3>
              <p class="text-sm text-gray-600">Quick sign references</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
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

const messages = ref([
  { 
    from: 'tutor', 
    text: 'Hello! I\'m Tutor Maria. I specialize in Filipino Sign Language. How can I help you today?', 
    time: '10:00 AM' 
  },
  { 
    from: 'me', 
    text: 'Hi Maria! I\'m having trouble with the sign for "Thank You". Can you help me?', 
    time: '10:01 AM' 
  },
  { 
    from: 'tutor', 
    text: 'Of course! For "Thank You" in FSL, place your open hand near your lips and move it forward and downward. Would you like me to show you in a video call?', 
    time: '10:02 AM' 
  }
])

const text = ref('')
const messagesBox = ref<HTMLElement | null>(null)
const isTyping = ref(false)

function getCurrentTime() {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

function send() {
  if (!text.value.trim()) return
  
  // Add user message
  messages.value.push({ 
    from: 'me', 
    text: text.value.trim(), 
    time: getCurrentTime() 
  })
  
  const userText = text.value.trim()
  text.value = ''
  
  nextTick(() => { scrollToBottom() })
  
  // Simulate tutor typing
  isTyping.value = true
  setTimeout(() => {
    isTyping.value = false
    // Simulate tutor response
    const responses = [
      `I understand you're asking about "${userText}". Let me explain that sign in detail.`,
      `Great question about "${userText}"! In Filipino Sign Language, that sign involves...`,
      `For "${userText}", the hand movement is important. Let me break it down for you.`,
      `I'd be happy to help with "${userText}". This is a common sign that many learners practice.`
    ]
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    messages.value.push({ 
      from: 'tutor', 
      text: randomResponse, 
      time: getCurrentTime() 
    })
    nextTick(() => { scrollToBottom() })
  }, 2000)
}

function scrollToBottom() {
  const el = messagesBox.value
  if (el) {
    el.scrollTop = el.scrollHeight
  }
}

function logout() {
  localStorage.removeItem('isAuthenticated')
  router.push('/login')
}

onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
.bg-gray-25 {
  background-color: #fafafa;
}
</style>