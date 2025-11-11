<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@composables/useAppStore'
import { useLayoutStore } from '@entities/layout/model/layout'
import type { IBreadcrumb } from '@/shared/types/components/layout/partials/IBreadcrumb'
import UAsideMenu from '@components/menus/UAsideMenu.vue'
import { useIsMobile } from '@composables/useIsMobile.js'

const store = useAppStore()
const breadcrumbStore = useLayoutStore()

const props = withDefaults(
    defineProps<{ breadcrumbs: Array<IBreadcrumb>; hideActions?: boolean; menuTitle?: string }>(),
    {
        breadcrumbs: () => [],
        hideActions: false,
        menuTitle: '',
    }
)

const formatedBreadcrumbs = computed(() => {
    const baseBreadcrumbs = props.breadcrumbs.length ? props.breadcrumbs : breadcrumbStore.breadcrumbs

    if (store.actionsRow === 'horizontal' && baseBreadcrumbs.length > 2) {
        return [{ text: '...', to: '#' }, ...baseBreadcrumbs.slice(-2)]
    }

    return baseBreadcrumbs
})

const { isMobile } = useIsMobile()
</script>

<template>
    <div
        class="bg-neutral-900/50 pb-0 w-full"
        :class="store.navbar === 'navbar-floating' ? 'px-0' : 'px-1'"
    >
        <div class="flex space-between items-center md:items-center md:flex-start md:flex-row gap-4">
            <div v-if="isMobile">
                <u-aside-menu
                    icon="mdi-file-tree-outline"
                    :menu-title="menuTitle"
                >
                    <slot name="aside-content"></slot>
                </u-aside-menu>
            </div>
            <div class="grow">
                <ol class="flex text-xl font-semibold text-white tracking-tight justify-center lg:justify-start">
                    <li
                        v-for="(breadcrumb, index) in formatedBreadcrumbs"
                        :key="breadcrumb.text"
                        :class="[
                            index === formatedBreadcrumbs.length - 1
                                ? 'whitespace-pre text-text-primary before:bg-text-primary'
                                : 'text-secondary-text before:bg-secondary-icon',
                            index !== 0
                                ? 'whitespace-pre before:w-1 before:h-1 before:rounded-full before:inline-block before:relative before:-top-0.5 before:mx-4'
                                : 'whitespace-pre',
                        ]"
                    >
                        <router-link
                            v-if="breadcrumb.to"
                            :to="breadcrumb.to"
                        >
                            {{ breadcrumb.text }}
                        </router-link>

                        <template v-else>
                            <span class="cursor-pointer">
                                {{ breadcrumb.text }}
                            </span>
                        </template>
                    </li>
                </ol>
            </div>

            <div class="flex justify-end">
                <!-- <div
                v-if="!hideActions && (store.actionsRow === 'vertical' ? isMobile : false)"
                id="layout-header-actions-aside-menu"
                class="col-span-2"
            ></div> -->

                <div
                    v-if="!hideActions && (store.actionsRow === 'vertical' ? !isMobile : true)"
                    id="layout-header-actions"
                    class="col-span-2 grow flex items-center justify-end"
                ></div>

                <div id="app-page-header"></div>
            </div>
        </div>
    </div>
</template>
