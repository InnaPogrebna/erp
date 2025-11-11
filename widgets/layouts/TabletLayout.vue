<script setup></script>

<template>
    <div class="tablet-layout min-h-screen bg-gray-100 dark:bg-gray-900">
        <div class="container mx-auto px-4 py-8">
            <div class="bg-white dark:bg-gray-800 shadow-lg rounded-lg">
                <div class="p-6">
                    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tablet Interface</h1>
                    <router-view />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.tablet-layout {
    font-size: 1.2rem;
}

@media (max-width: 768px) {
    .tablet-layout {
        font-size: 1.4rem;
    }
}
</style>
