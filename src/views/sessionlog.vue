<script lang="ts">
import { defineComponent, ref, h, FunctionalComponent, SVGAttributes } from 'vue';

// --- TYPES ---
interface NavItemData {
  label: string;
  icon: FunctionalComponent<SVGAttributes>;
}

interface LogEvent {
  time: string;
  title: string;
  details: string[];
}

interface SessionLogData {
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  events: LogEvent[];
}

// --- ICONS (as Functional Components) ---
const IconDashboard: FunctionalComponent<SVGAttributes> = (props) => h('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, [
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" })
]);

const IconStartApp: FunctionalComponent<SVGAttributes> = (props) => h('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, [
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0013.5 5.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z" })
]);

const IconLogs: FunctionalComponent<SVGAttributes> = (props) => h('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, [
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72-3.72a1.5 1.5 0 010-2.122l3.72-3.72zM3.75 8.511c-.884.284-1.5 1.128-1.5 2.097v4.286c0 1.136.847 2.1 1.98 2.193l3.72-3.72a1.5 1.5 0 010-2.122l-3.72-3.72z" }),
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 5.25h-7.5a3 3 0 00-3 3v6a3 3 0 003 3h7.5a3 3 0 003-3v-6a3 3 0 00-3-3z" })
]);

const IconPSLLibrary: FunctionalComponent<SVGAttributes> = (props) => h('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, [
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" })
]);

const IconPictureComm: FunctionalComponent<SVGAttributes> = (props) => h('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, [
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" })
]);

const IconPatientChat: FunctionalComponent<SVGAttributes> = (props) => h('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, [
  h('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" })
]);

// --- CHILD COMPONENTS ---

const TheHeader = defineComponent({
  name: 'TheHeader',
  template: `
    <header class="bg-[#008040] text-white p-6 shadow-md">
      <h1 class="text-5xl font-serif">SignCare.PH</h1>
    </header>
  `,
});

const TheSidebar = defineComponent({
  name: 'TheSidebar',
  components: {
    IconDashboard,
    IconStartApp,
    IconLogs,
    IconPSLLibrary,
    IconPictureComm,
    IconPatientChat,
  },
  setup() {
    const navItems = ref<NavItemData[]>([
      { label: 'Dashboard', icon: IconDashboard },
      { label: 'Start App', icon: IconStartApp },
      { label: 'Logs', icon: IconLogs },
      { label: 'PSL Library', icon: IconPSLLibrary },
      { label: 'Picture-Based Communication', icon: IconPictureComm },
      { label: 'Patient-Provider Chat', icon: IconPatientChat },
    ]);

    return { navItems };
  },
  template: `
    <aside class="w-full md:w-72 bg-[#F5F3F8] p-6 flex-shrink-0">
      <h2 class="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Navigation</h2>
      <nav>
        <ul class="space-y-2">
          <li v-for="item in navItems" :key="item.label" class="flex items-center space-x-4 p-2 rounded-md cursor-pointer hover:bg-violet-100 text-gray-700">
            <component :is="item.icon" class="h-6 w-6 text-gray-600" />
            <span class="text-base">{{ item.label }}</span>
          </li>
        </ul>
      </nav>
    </aside>
  `,
});

const SessionLogs = defineComponent({
  name: 'SessionLogs',
  setup() {
    const sessionLog = ref<SessionLogData>({
      userId: '12345',
      date: '30-Dec-2024',
      startTime: '10:15 AM',
      endTime: '11:00 AM',
      events: [
        {
          time: '10:15 AM',
          title: 'Login Successful',
          details: ['User authenticated successfully.'],
        },
        {
          time: '10:20 AM',
          title: 'Chat Initiated',
          details: [
            'Recipient: Provider ID 67890.',
            'First message sent: "Hello, I need help with a consultation."',
          ],
        },
        {
          time: '10:40 AM',
          title: 'Session Ended',
          details: ['User logged out successfully.'],
        },
      ],
    });

    return { sessionLog };
  },
  template: `
    <main class="flex-1 p-4 sm:p-8 lg:p-12 bg-white">
      <h1 class="text-4xl font-serif text-gray-800 mb-8">Session logs</h1>
      <div class="bg-gray-200 p-6 sm:p-8">
        <h2 class="text-3xl font-serif text-gray-800 mb-6">Session Log for User ID: {{ sessionLog.userId }}</h2>
        <div class="font-serif text-lg text-gray-700 mb-8 space-y-1">
          <p>Date: {{ sessionLog.date }}</p>
          <p>Session Start Time: {{ sessionLog.startTime }}</p>
          <p>Session End Time: {{ sessionLog.endTime }}</p>
        </div>
        <div class="space-y-6">
          <h3 class="text-2xl font-serif text-gray-800">Session Events</h3>
          <div v-for="event in sessionLog.events" :key="event.time" class="font-serif text-lg text-gray-700">
            <p class="font-normal"><span class="font-bold">{{ event.time }}</span> - {{ event.title }}</p>
            <ul class="list-disc list-inside ml-5 mt-2 space-y-1 text-base">
              <li v-for="detail in event.details" :key="detail">{{ detail }}</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  `,
});

// --- MAIN APP COMPONENT ---
export default defineComponent({
  name: 'App',
  components: {
    TheHeader,
    TheSidebar,
    SessionLogs,
  },
});
</script>

<template>
  <div class="min-h-screen bg-white">
    <TheHeader />
    <div class="flex flex-col md:flex-row">
      <TheSidebar />
      <SessionLogs />
    </div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap');

body {
  font-family: 'Source Sans 3', sans-serif;
}

.font-serif {
  font-family: 'Lora', serif;
}
</style>