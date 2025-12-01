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
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Sign Practice</h1>
            <p class="text-gray-600">Practice your sign language with real-time feedback</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Camera Section -->
            <div class="bg-white rounded-lg shadow-sm border p-6">
              <h3 class="text-xl font-semibold mb-4">Practice Camera</h3>
              
              <div class="relative">
                <video 
                  ref="video" 
                  autoplay 
                  playsinline 
                  class="w-full rounded-lg border-2 border-gray-300"
                  :class="{ 'border-green-500': isRecording }"
                ></video>
                
                <!-- Feedback Overlay -->
                <div v-if="feedback" class="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-lg">
                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 rounded-full" :class="feedbackClass"></div>
                    <span class="font-medium">{{ feedback }}</span>
                  </div>
                </div>
              </div>

              <div class="mt-4 flex flex-wrap gap-2">
                <button 
                  @click="startCamera" 
                  :disabled="cameraActive"
                  class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                  Start Camera
                </button>
                <button 
                  @click="stopCamera" 
                  :disabled="!cameraActive"
                  class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400"
                >
                  Stop Camera
                </button>
                <button 
                  @click="captureForAnalysis" 
                  :disabled="!cameraActive"
                  class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                >
                  Analyze Sign
                </button>
                <button 
                  @click="toggleRecording" 
                  :class="[isRecording ? 'bg-red-600' : 'bg-purple-600']"
                  class="px-4 py-2 text-white rounded-lg hover:opacity-90"
                >
                  {{ isRecording ? 'Stop Recording' : 'Record Practice' }}
                </button>
              </div>

              <!-- Current Lesson -->
              <div v-if="currentLesson" class="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 class="font-semibold text-blue-900 mb-2">Current Lesson: {{ currentLesson.title }}</h4>
                <p class="text-blue-800 text-sm">{{ currentLesson.description }}</p>
                <div class="mt-2 flex items-center space-x-4">
                  <span class="text-sm text-blue-700">Target Sign: <strong>{{ currentLesson.targetSign }}</strong></span>
                  <button @click="showDemo" class="text-sm text-blue-600 hover:text-blue-800 underline">
                    Show Demo
                  </button>
                </div>
              </div>
            </div>

            <!-- Analysis & Results -->
            <div class="space-y-6">
              <!-- Captured Image -->
              <div class="bg-white rounded-lg shadow-sm border p-6">
                <h3 class="text-xl font-semibold mb-4">Captured Sign</h3>
                <canvas ref="canvas" class="w-full border rounded-lg"></canvas>
                <div v-if="capturedData" class="mt-4 flex gap-2">
                  <button @click="download" class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                    Download
                  </button>
                  <button @click="saveToProgress" class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                    Save to Progress
                  </button>
                </div>
              </div>

              <!-- Analysis Results -->
              <div class="bg-white rounded-lg shadow-sm border p-6">
                <h3 class="text-xl font-semibold mb-4">Analysis Results</h3>
                <div v-if="analysisResults">
                  <div class="space-y-3">
                    <div v-for="result in analysisResults" :key="result.category" 
                         class="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span class="font-medium">{{ result.category }}</span>
                      <span :class="result.score > 70 ? 'text-green-600' : 'text-yellow-600'">
                        {{ result.score }}%
                      </span>
                    </div>
                  </div>
                  <div class="mt-4 p-3 bg-yellow-50 rounded">
                    <p class="text-sm text-yellow-800">
                      <strong>Tip:</strong> {{ analysisTips }}
                    </p>
                  </div>
                </div>
                <div v-else class="text-gray-500 text-center py-8">
                  Capture a sign to see analysis results
                </div>
              </div>
            </div>
          </div>

          <!-- Practice History -->
          <div class="mt-8 bg-white rounded-lg shadow-sm border p-6">
            <h3 class="text-xl font-semibold mb-4">Recent Practice Sessions</h3>
            <div class="space-y-3">
              <div v-for="session in practiceSessions" :key="session.id" 
                   class="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p class="font-medium">{{ session.sign }}</p>
                  <p class="text-sm text-gray-500">{{ session.date }}</p>
                </div>
                <div class="text-right">
                  <p class="font-medium" :class="session.score > 70 ? 'text-green-600' : 'text-yellow-600'">
                    {{ session.score }}%
                  </p>
                  <p class="text-sm text-gray-500">{{ session.duration }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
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

// Camera functionality variables
const video = ref<HTMLVideoElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let stream: MediaStream | null = null

const cameraActive = ref(false)
const isRecording = ref(false)
const capturedData = ref('')
const feedback = ref('')
const feedbackClass = ref('')

// Mock data for demonstration
const currentLesson = ref({
  title: 'Basic Alphabet - Letter A',
  description: 'Learn the sign for letter A in Filipino Sign Language',
  targetSign: 'Letter A'
})

const analysisResults = ref<Array<{category: string, score: number}> | null>(null)
const analysisTips = ref('Keep your thumb positioned correctly')
const practiceSessions = ref([
  { id: 1, sign: 'Letter A', score: 85, date: 'Today', duration: '5 mins' },
  { id: 2, sign: 'Letter B', score: 72, date: 'Yesterday', duration: '7 mins' },
  { id: 3, sign: 'Hello', score: 68, date: '2 days ago', duration: '10 mins' }
])

function logout() {
  localStorage.removeItem('isAuthenticated')
  router.push('/login')
}

async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ 
      video: { 
        width: 1280, 
        height: 720,
        facingMode: 'user'
      }, 
      audio: false 
    })
    if (video.value) {
      video.value.srcObject = stream
      cameraActive.value = true
      setFeedback('Camera started successfully', 'bg-green-500')
    }
  } catch (err) {
    setFeedback('Could not access camera: ' + (err as Error).message, 'bg-red-500')
  }
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop())
    stream = null
  }
  if (video.value) video.value.srcObject = null
  cameraActive.value = false
  isRecording.value = false
  setFeedback('Camera stopped', 'bg-gray-500')
}

function captureForAnalysis() {
  if (!video.value || !canvas.value) return
  
  const videoEl = video.value
  const canvasEl = canvas.value
  const ctx = canvasEl.getContext('2d')
  
  if (!ctx) return

  canvasEl.width = videoEl.videoWidth
  canvasEl.height = videoEl.videoHeight
  ctx.drawImage(videoEl, 0, 0)
  capturedData.value = canvasEl.toDataURL('image/png')
  
  // Simulate analysis
  simulateSignAnalysis()
  setFeedback('Sign captured for analysis', 'bg-blue-500')
}

function toggleRecording() {
  isRecording.value = !isRecording.value
  setFeedback(
    isRecording.value ? 'Recording practice session' : 'Recording stopped',
    isRecording.value ? 'bg-red-500' : 'bg-gray-500'
  )
}

function showDemo() {
  setFeedback('Showing sign demonstration', 'bg-purple-500')
  // In real app, this would show a video/gif of the sign
}

function download() {
  if (!capturedData.value) return
  const a = document.createElement('a')
  a.href = capturedData.value
  a.download = `sign-practice-${new Date().getTime()}.png`
  a.click()
}

function saveToProgress() {
  setFeedback('Practice saved to your progress', 'bg-green-500')
  // In real app, this would save to backend
}

function setFeedback(message: string, colorClass: string) {
  feedback.value = message
  feedbackClass.value = colorClass
  setTimeout(() => {
    feedback.value = ''
  }, 3000)
}

function simulateSignAnalysis() {
  // Mock analysis results - in real app, this would come from ML model
  analysisResults.value = [
    { category: 'Hand Shape', score: 85 },
    { category: 'Movement', score: 72 },
    { category: 'Position', score: 90 },
    { category: 'Timing', score: 68 }
  ]
}

onBeforeUnmount(() => {
  stopCamera()
})
</script>

<style scoped>
video {
  background: #000;
  min-height: 200px;
}
canvas {
  min-height: 200px;
}
</style>