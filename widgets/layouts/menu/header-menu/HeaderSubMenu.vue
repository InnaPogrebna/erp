<script setup>
defineProps({
    item: {
        type: Object,
        required: true,
    },
})
</script>

<template>
    <li
        v-if="item.subItems && item.subItems.length > 0"
        class="relative"
    >
        <a href="javascript:;">
            {{ item.title }}
            <div class="ltr:ml-auto rtl:mr-auto rtl:rotate-180">
                <svg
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
        </a>
        <ul
            class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-box-primary shadow p-0 py-2 hidden"
        >
            <HeaderSubMenu
                v-for="(subItem, index) in item.subItems"
                :key="index"
                :item="subItem"
            />
        </ul>
    </li>
    <li v-else>
        <router-link :to="item.route">{{ item.title }}</router-link>
    </li>
</template>

<style scoped></style>
