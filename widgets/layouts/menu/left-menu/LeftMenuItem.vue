<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import LeftSubMenu from './LeftSubMenu.vue'

const props = defineProps({
    item: Object,
    activeDropdown: String,
})

const emit = defineEmits(['update:activeDropdown'])
const route = useRoute()

const toggleDropdown = () => {
    emit('update:activeDropdown', props.activeDropdown === props.item.key ? null : props.item.key)
}

// Проверяем, активен ли какой-либо из подпунктов меню
const isActiveParent = computed(() => {
    if (!props.item.subItems) return false

    const checkSubItems = (items) => {
        return items.some((subItem) => {
            if (subItem.route && (route.path === subItem.route || route.path.startsWith(subItem.route + '/'))) {
                return true
            }
            if (subItem.subItems) {
                return checkSubItems(subItem.subItems)
            }
            return false
        })
    }

    return checkSubItems(props.item.subItems)
})
</script>

<template>
    <li class="menu nav-item">
        <template v-if="item.dropdown">
            <button
                type="button"
                class="nav-link group w-full"
                :class="{ active: activeDropdown === item.key || isActiveParent }"
                @click="toggleDropdown"
            >
                <div class="flex items-center">
                    <component :is="item.icon" />
                    <span class="ltr:pl-3 rtl:pr-3">{{ item.title }}</span>
                </div>
                <div
                    class="rtl:rotate-180"
                    :class="{ '!rotate-90': activeDropdown === item.key }"
                >
                    <svg
                        width="16"
                        height="16"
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
                </div>
            </button>
            <left-sub-menu
                :items="item.subItems"
                :is-open="activeDropdown === item.key"
            />
        </template>

        <template v-else>
            <router-link
                :to="item.route"
                class="nav-link group"
            >
                <div class="flex items-center">
                    <component :is="item.icon" />
                    <span class="ltr:pl-3 rtl:pr-3">{{ item.title }}</span>
                </div>
            </router-link>
        </template>
    </li>
</template>
