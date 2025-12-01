<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const email = ref<string>('');
const password = ref<string>('');
const error = ref<string | null>(null);
const isLoading = ref<boolean>(false);

const handleSubmit = async () => {
  error.value = null;
  
  if (!email.value || !password.value) {
    error.value = 'Please fill in both email and password.';
    return;
  }
  
  if (!/\S+@\S+\.\S+/.test(email.value)) {
    error.value = 'Please enter a valid email address.';
    return;
  }

  isLoading.value = true;

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful login
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userEmail', email.value);
    
    router.push('/');
  } catch (err) {
    error.value = 'Login failed. Please try again.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="flex flex-col min-h-screen bg-white font-sans">
    <!-- Header -->
    <header class="bg-[#188440] border-b-[3px] border-[#facc15]">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-20 items-center">
          <h1 class="text-4xl text-white font-serif">
            SignCare.PH
          </h1>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Welcome Back</h2>
          <p class="mt-2 text-gray-600">Sign in to continue learning sign language</p>
        </div>

        <form @submit.prevent="handleSubmit" novalidate class="bg-white p-8 rounded-lg shadow-sm border">
          <div class="mb-5">
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              v-model="email"
              autocomplete="email"
              required
              placeholder="Enter your email"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
              :disabled="isLoading"
            />
          </div>

          <div class="mb-6">
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              v-model="password"
              autocomplete="current-password"
              required
              placeholder="Enter your password"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
              :disabled="isLoading"
            />
          </div>
          
          <!-- Error Message -->
          <div v-if="error" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p class="text-red-700 text-sm">{{ error }}</p>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full bg-[#188440] hover:bg-[#156c33] text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading">Signing In...</span>
            <span v-else>Sign In</span>
          </button>

          <div class="mt-6 text-center">
            <a class="text-green-600 hover:text-green-800 text-sm font-medium transition-colors" href="#">
              Forgot your password?
            </a>
          </div>

          <div class="mt-6 pt-6 border-t border-gray-200">
            <p class="text-center text-sm text-gray-600">
              Don't have an account? 
              <a class="text-green-600 hover:text-green-800 font-medium ml-1" href="#">
                Sign up here
              </a>
            </p>
          </div>
        </form>
      </div>
    </main>

    <footer class="bg-[#facc15] h-[3px]"></footer>
  </div>
</template>