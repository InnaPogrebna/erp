<script setup>
import HeaderSubMenu from './HeaderSubMenu.vue'

defineProps({
    item: Object,
})
</script>

<template>
    <li class="menu nav-item relative">
        <router-link
            :to="item.route ?? '#'"
            class="nav-link"
        >
            <div class="flex items-center">
                <component
                    :is="item.icon"
                    v-if="item.icon"
                ></component>
                <span class="px-2">{{ item.title }}</span>
            </div>
            <div
                v-if="item.subItems && item.subItems.length > 0"
                class="right_arrow"
            >
                <svg
                    class="w-4 h-4 rotate-90"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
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
        </router-link>
        <ul
            v-if="item.subItems && item.subItems.length > 0"
            class="sub-menu"
        >
            <header-sub-menu
                v-for="(subItem, index) in item.subItems"
                :key="index"
                :item="subItem"
            />
        </ul>
    </li>
</template>

<style scoped></style>
