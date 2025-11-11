<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import VueCollapsible from 'vue-height-collapsible/vue3'

defineProps({
    items: Array,
    isOpen: Boolean,
    level: {
        type: Number,
        default: 1,
    },
})

const route = useRoute()
const activeDropdown = ref(null)

const toggleDropdown = (key) => {
    activeDropdown.value = activeDropdown.value === key ? null : key
}

const isActiveRoute = (itemRoute) => {
    if (!itemRoute) return false
    return route.path === itemRoute || route.path.startsWith(itemRoute + '/')
}
</script>

<template>
    <vue-collapsible :is-open="isOpen">
        <ul
            class="sub-menu"
            :class="[level === 2 ? 'pl-4' : '']"
        >
            <li
                v-for="subItem in items"
                :key="subItem.title"
                class="relative"
            >
                <!-- Якщо є 3-й рівень -->
                <template v-if="subItem.subItems">
                    <button
                        class="w-full text-left py-2 px-4 hover:text-primary flex items-center relative"
                        @click="toggleDropdown(subItem.title)"
                    >
                        {{ subItem.title }}
                        <svg
                            class="w-4 h-4 transition-transform absolute right-0"
                            :class="{ 'rotate-90': activeDropdown === subItem.title }"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M9 5L15 12L9 19"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </button>
                    <!-- Рекурсивне відображення 3-го рівня -->
                    <LeftSubMenu
                        :items="subItem.subItems"
                        :is-open="activeDropdown === subItem.title"
                        :level="level + 1"
                    />
                </template>

                <!-- Якщо це останній рівень -->
                <template v-else>
                    <router-link
                        :to="subItem.route"
                        class="block py-2 px-4 hover:text-primary"
                        :class="{ active: isActiveRoute(subItem.route) }"
                    >
                        {{ subItem.title }}
                    </router-link>
                </template>
            </li>
        </ul>
    </vue-collapsible>
</template>
