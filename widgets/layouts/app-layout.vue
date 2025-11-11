<script setup>
import { onMounted, ref, computed } from 'vue'
import { appConfig } from '@app-config/app-setting.js'
import { useAppStore } from '@shared/lib/composables/useAppStore'
import { useIsMobile } from '@shared/lib/composables/useIsMobile'
import Sidebar from '@widgets/layouts/menu/left-menu/Sidebar.vue'
import HeaderComponent from '@widgets/layouts/partials/Header.vue'
import ThemeCustomizer from '@widgets/layouts/partials/ThemeCustomizer.vue'

const appStore = useAppStore()
const showTopButton = ref(false)
const sidebarRef = ref(null)
const { isMobile } = useIsMobile()

onMounted(() => {
    window.onscroll = () => {
        showTopButton.value = document.body.scrollTop > 50 || document.documentElement.scrollTop > 50
    }

    const eleanimation = document.querySelector('.animation')
    if (eleanimation) {
        eleanimation.addEventListener('animationend', () => {
            appConfig.changeAnimation('remove')
        })
    }

    appStore.toggleMainLoader()
})

const goToTop = () => {
    document.body.scrollTop = 0
    document.documentElement.scrollTop = 0
}

// Computed property for dynamic content margin based on sidebar state
const contentMarginStyle = computed(() => {
    if (!appStore.sidebar) {
        // Когда сайдбар скрыт, но может быть видна панель истории
        if (appStore.showHistoryPanel) {
            const historyPanelWidth = appStore.historyPanelPinned || appStore.isHoveringHistoryPanel ? 256 : 64
            return { marginLeft: `${historyPanelWidth}px` }
        }
        return { paddingLeft: '24px' } // Только базовый отступ если ничего не видно
    }

    const totalWidth = appStore.getSidebarTotalWidth()
    return { marginLeft: `${totalWidth}px` }
})
</script>

<template>
    <!--  BEGIN MAIN CONTAINER  -->
    <div
        class="main-section antialiased relative font-nunito text-sm font-normal bg-neutral-900 text-white"
        :class="appStore.navbar"
    >
        <!-- screen loader -->
        <div
            v-show="appStore.isShowMainLoader"
            class="screen_loader fixed inset-0 bg-[#fafafa] dark:bg-[#060818] z-[60] grid place-content-center animate__animated"
            :class="appStore.isShowMainLoader ? 'animate__fadeIn' : 'animate__fadeOut'"
        >
            <svg
                width="64"
                height="64"
                viewBox="0 0 135 135"
                xmlns="http://www.w3.org/2000/svg"
                fill="#3a6c3a"
            >
                <path
                    d="M67.447 58c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10zm9.448 9.447c0 5.523 4.477 10 10 10 5.522 0 10-4.477 10-10s-4.478-10-10-10c-5.523 0-10 4.477-10 10zm-9.448 9.448c-5.523 0-10 4.477-10 10 0 5.522 4.477 10 10 10s10-4.478 10-10c0-5.523-4.477-10-10-10zM58 67.447c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10z"
                >
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 67 67"
                        to="-360 67 67"
                        dur="2.5s"
                        repeatCount="indefinite"
                    />
                </path>
                <path
                    d="M28.19 40.31c6.627 0 12-5.374 12-12 0-6.628-5.373-12-12-12-6.628 0-12 5.372-12 12 0 6.626 5.372 12 12 12zm30.72-19.825c4.686 4.687 12.284 4.687 16.97 0 4.686-4.686 4.686-12.284 0-16.97-4.686-4.687-12.284-4.687-16.97 0-4.687 4.686-4.687 12.284 0 16.97zm35.74 7.705c0 6.627 5.37 12 12 12 6.626 0 12-5.373 12-12 0-6.628-5.374-12-12-12-6.63 0-12 5.372-12 12zm19.822 30.72c-4.686 4.686-4.686 12.284 0 16.97 4.687 4.686 12.285 4.686 16.97 0 4.687-4.686 4.687-12.284 0-16.97-4.685-4.687-12.283-4.687-16.97 0zm-7.704 35.74c-6.627 0-12 5.37-12 12 0 6.626 5.373 12 12 12s12-5.374 12-12c0-6.63-5.373-12-12-12zm-30.72 19.822c-4.686-4.686-12.284-4.686-16.97 0-4.686 4.687-4.686 12.285 0 16.97 4.686 4.687 12.284 4.687 16.97 0 4.687-4.685 4.687-12.283 0-16.97zm-35.74-7.704c0-6.627-5.372-12-12-12-6.626 0-12 5.373-12 12s5.374 12 12 12c6.628 0 12-5.373 12-12zm-19.823-30.72c4.687-4.686 4.687-12.284 0-16.97-4.686-4.686-12.284-4.686-16.97 0-4.687 4.686-4.687 12.284 0 16.97 4.686 4.687 12.284 4.687 16.97 0z"
                >
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 67 67"
                        to="360 67 67"
                        dur="8s"
                        repeatCount="indefinite"
                    />
                </path>
            </svg>
        </div>

        <div class="fixed bottom-6 ltr:right-6 rtl:left-6 z-50">
            <template v-if="showTopButton">
                <button
                    type="button"
                    class="btn btn-outline-primary rounded-full p-2 animate-pulse bg-[#fafafa] dark:bg-primary/30 dark:hover:bg-primary"
                    @click="goToTop"
                >
                    <svg
                        width="24"
                        height="24"
                        class="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            opacity="0.5"
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M12 20.75C12.4142 20.75 12.75 20.4142 12.75 20L12.75 10.75L11.25 10.75L11.25 20C11.25 20.4142 11.5858 20.75 12 20.75Z"
                            fill="currentColor"
                        />
                        <path
                            d="M6.00002 10.75C5.69667 10.75 5.4232 10.5673 5.30711 10.287C5.19103 10.0068 5.25519 9.68417 5.46969 9.46967L11.4697 3.46967C11.6103 3.32902 11.8011 3.25 12 3.25C12.1989 3.25 12.3897 3.32902 12.5304 3.46967L18.5304 9.46967C18.7449 9.68417 18.809 10.0068 18.6929 10.287C18.5768 10.5673 18.3034 10.75 18 10.75L6.00002 10.75Z"
                            fill="currentColor"
                        />
                    </svg>
                </button>
            </template>
        </div>

        <!-- BEGIN APP SETTING LAUNCHER -->
        <theme-customizer />
        <!-- END APP SETTING LAUNCHER -->

        <!--  BEGIN HEADER  -->
        <header-component />
        <!--  END HEADER  -->

        <div class="flex bg-neutral-900">
            <!--  BEGIN SIDEBAR  -->
            <sidebar ref="sidebarRef" />
            <!--  END SIDEBAR  -->

            <!--  BEGIN MAIN CONTENT  -->
            <div
                :class="[
                    'flex-1 main-content-area transition-all duration-300 overflow-auto',
                    isMobile
                        ? 'pr-0'
                        : appStore.hasVerticalActions && appStore.actionsRow === 'vertical'
                          ? appStore.verticalActionsPinned || appStore.isHoveringVerticalActions
                              ? 'pr-64'
                              : 'pr-16'
                          : '',
                ]"
                :style="contentMarginStyle"
            >
                <!--  BEGIN CONTENT AREA  -->
                <main
                    class="relative flex-1 transition-all duration-300 flex"
                    :style="{ height: 'calc(100vh - 56px)' }"
                >
                    <div id="leftSideBlock"></div>
                    <div
                        class="bg-neutral-900/50 m-3 rounded-lg border border-neutral-700/50 p-3 shadow-lg max-w-none mx-3 flex flex-col h-[calc(100vh-80px)] py-3 w-full overflow-y-auto"
                    >
                        <router-view class="flex-grow flex flex-col w-full h-full"></router-view>
                    </div>
                </main>
                <!--  END CONTENT AREA  -->
            </div>
            <!--  END MAIN CONTENT  -->
        </div>
    </div>
</template>
