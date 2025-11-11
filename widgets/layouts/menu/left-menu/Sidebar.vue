<script setup lang="ts">
import { onMounted, ref, watch, computed, type Ref, type Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMenuItems } from '@/shared/lib/composables/useMenuItems'
import { useAppStore } from '@/shared/lib/composables/useAppStore'
import { PhPushPin, PhPushPinSlash, PhCaretDown } from '@phosphor-icons/vue'
import { useUserStore } from '@entities/user/model/store'

// ===== TYPE DEFINITIONS =====
type RouteTarget = string | { name: string; params?: Record<string, string | number> }

interface MenuItem {
    key?: string
    title: string
    icon?: Component | string
    route?: RouteTarget
    permission?: string
    subItems?: MenuItem[]
    dropdown?: boolean
}

interface SidebarExpose {
    activeSection: Ref<string | null>
    isHoveringIcons: Ref<boolean>
}

// ===== CONSTANTS =====
const HOVER_COLORS = ['purple', 'blue', 'orange', 'red', 'green', 'yellow'] as const
const MENU_WIDTHS = {
    COLLAPSED: 64,
    EXPANDED: 256,
} as const

// ===== COMPOSABLES & STORES =====
const route = useRoute()
const router = useRouter()
const user = useUserStore()
const store = useAppStore()
const { menuItems } = useMenuItems()

// ===== REACTIVE STATE =====
const activeSection: Ref<string | null> = ref(null)
const activeMainSection: Ref<string | null> = ref(null)
const activeSubSection: Ref<string | null> = ref(null)
const isHoveringMainMenu: Ref<boolean> = ref(false)
const isHoveringExpandedMenu: Ref<boolean> = ref(false)
const isMainMenuPinned: Ref<boolean> = ref(false)
const isExpandedMenuPinned: Ref<boolean> = ref(true)
const openDropdowns: Ref<Set<string>> = ref(new Set())

// ===== EXPOSE API =====
defineExpose<SidebarExpose>({
    activeSection,
    isHoveringIcons: isHoveringMainMenu,
})

// ===== UTILITY FUNCTIONS =====
const filterMenuItemsByPermissions = (items: MenuItem[]): MenuItem[] => {
    return items
        .map((item: MenuItem) => {
            const newItem: MenuItem = { ...item }

            if (newItem.subItems) {
                newItem.subItems = filterMenuItemsByPermissions(newItem.subItems)
            }

            if (newItem.permission && !user.hasAccess(newItem.permission, 'OR')) {
                return null
            }

            if (newItem.subItems && newItem.subItems.length === 0) {
                return null
            }

            return newItem
        })
        .filter((item): item is MenuItem => item !== null)
}

const getHoverColor = (index: number): string => HOVER_COLORS[index % HOVER_COLORS.length]

const hasSubItems = (sectionKey: string): boolean => {
    const item = filteredMenuItems.value.find((item) => item.key === sectionKey)
    return Boolean(item?.subItems && item.subItems.length > 0)
}

const toggleDropdown = (key: string): void => {
    if (openDropdowns.value.has(key)) {
        openDropdowns.value.delete(key)
    } else {
        openDropdowns.value.add(key)
    }
}

const isDropdownOpen = (key: string): boolean => openDropdowns.value.has(key)

const isActiveRoute = (routeToCheck: RouteTarget | undefined): boolean => {
    if (!routeToCheck) return false

    if (typeof routeToCheck === 'string') {
        if (route.path === routeToCheck) return true

        const currentPathSegments = route.path.split('/').filter(Boolean)
        const checkPathSegments = routeToCheck.split('/').filter(Boolean)

        if (checkPathSegments.length > 0 && currentPathSegments.length >= checkPathSegments.length) {
            return checkPathSegments.every((segment, index) => currentPathSegments[index] === segment)
        }
        return false
    }

    if (routeToCheck.name) {
        if (route.name === routeToCheck.name) return true

        const currentRouteName = String(route.name || '')
        const checkRouteName = String(routeToCheck.name)
        const currentBaseRoute = currentRouteName.split('.')[0]
        const checkBaseRoute = checkRouteName.split('.')[0]

        return currentBaseRoute === checkBaseRoute
    }

    return false
}

// ===== EVENT HANDLERS =====
const handleSectionClick = (sectionKey: string): void => {
    activeMainSection.value = sectionKey
    activeSection.value = activeSection.value === sectionKey ? null : sectionKey
}

const handleMainMenuEnter = (): void => {
    isHoveringMainMenu.value = true
}

const handleMainMenuLeave = (): void => {
    isHoveringMainMenu.value = false
}

const handleExpandedMenuEnter = (): void => {
    isHoveringExpandedMenu.value = true
}

const handleExpandedMenuLeave = (): void => {
    isHoveringExpandedMenu.value = false
}

const toggleMainMenuPin = (): void => {
    isMainMenuPinned.value = !isMainMenuPinned.value
}

const toggleExpandedMenuPin = (): void => {
    isExpandedMenuPinned.value = !isExpandedMenuPinned.value
}

const updateActiveFromRoute = (): void => {
    // Reset all active states first
    activeMainSection.value = null
    activeSection.value = null
    activeSubSection.value = null

    for (const item of filteredMenuItems.value) {
        if (isActiveRoute(item.route)) {
            activeMainSection.value = item.key ?? null
            activeSection.value = item.key ?? null
            return
        }

        if (item.subItems) {
            for (const subItem of item.subItems) {
                if (isActiveRoute(subItem.route)) {
                    activeMainSection.value = item.key ?? null
                    activeSection.value = item.key ?? null
                    activeSubSection.value = subItem.key ?? null
                    return
                }

                if (subItem.subItems) {
                    for (const nestedItem of subItem.subItems) {
                        if (isActiveRoute(nestedItem.route)) {
                            activeMainSection.value = item.key ?? null
                            activeSection.value = item.key ?? null
                            activeSubSection.value = nestedItem.key ?? null
                            if (subItem.key) {
                                openDropdowns.value.add(subItem.key)
                            }
                            return
                        }
                    }
                }
            }
        }
    }
}

// ===== COMPUTED PROPERTIES =====
const filteredMenuItems = computed(() => filterMenuItemsByPermissions(menuItems.value as MenuItem[]))

const showMainMenuFullWidth = computed(() => isMainMenuPinned.value || isHoveringMainMenu.value)

const showExpandedMenuFullWidth = computed(() => isExpandedMenuPinned.value || isHoveringExpandedMenu.value)

const shouldShowExpandedMenu = computed(() => activeSection.value && hasSubItems(activeSection.value))

const mainMenuWidth = computed(() => (showMainMenuFullWidth.value ? MENU_WIDTHS.EXPANDED : MENU_WIDTHS.COLLAPSED))

const expandedMenuWidth = computed(() => {
    if (!shouldShowExpandedMenu.value) return 0
    return showExpandedMenuFullWidth.value ? MENU_WIDTHS.EXPANDED : MENU_WIDTHS.COLLAPSED
})

const totalSidebarWidth = computed(() => mainMenuWidth.value + expandedMenuWidth.value)

const getActiveSubItems = computed((): MenuItem[] => {
    if (!activeSection.value) return []
    const activeItem = filteredMenuItems.value.find((item) => item.key === activeSection.value)
    return activeItem?.subItems || []
})

// ===== WATCHERS & LIFECYCLE =====
watch(route, updateActiveFromRoute, { immediate: true })
watch(() => route.name, updateActiveFromRoute)

watch(
    [activeSection, isHoveringMainMenu, showMainMenuFullWidth, showExpandedMenuFullWidth],
    () => {
        store.setSidebarState({
            activeSection: activeSection.value,
            isHoveringIcons: isHoveringMainMenu.value,
            shouldShowExpandedMenu: !!activeSection.value,
            expandedMenuMode: showExpandedMenuFullWidth.value ? 'visible' : 'collapsed',
            mainMenuCollapsed: !isMainMenuPinned.value,
        })
    },
    { immediate: true }
)

onMounted(() => {
    updateActiveFromRoute()
})
</script>

<template>
    <aside
        v-show="store.sidebar"
        class="bg-neutral-800 flex flex-row flex-shrink-0 transition-all duration-300 fixed left-0 top-[56px] z-30"
        :style="`height: calc(100vh - 56px); width: ${totalSidebarWidth}px`"
    >
        <!-- Main Navigation -->
        <div
            class="relative transition-all duration-300 border-r border-neutral-700"
            :style="`width: ${mainMenuWidth}px`"
            @mouseenter="handleMainMenuEnter"
            @mouseleave="handleMainMenuLeave"
        >
            <!-- Pin/Unpin Button - positioned absolutely to not affect layout -->
            <button
                v-if="showMainMenuFullWidth"
                class="absolute top-2 right-2 p-1 rounded hover:bg-neutral-700 transition-colors z-20"
                @click="toggleMainMenuPin"
            >
                <!-- Unpin icon (открепить) -->
                <ph-push-pin-slash
                    v-if="isMainMenuPinned"
                    class="w-4 h-4 text-neutral-400"
                />
                <!-- Pin icon (закрепить) -->
                <ph-push-pin
                    v-else
                    class="w-4 h-4 text-neutral-400"
                />
            </button>
            <!-- Navigation Items -->
            <div
                class="p-2"
                :class="{ 'pr-8': showMainMenuFullWidth }"
            >
                <nav class="space-y-1">
                    <div
                        v-for="(item, index) in filteredMenuItems"
                        :key="item.key"
                        class="group relative flex items-center px-3 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 overflow-hidden"
                        :class="{
                            'justify-center': !showMainMenuFullWidth,
                            'bg-green-500/10 text-green-300/80': activeMainSection === item.key,
                            'text-neutral-300 hover:text-white': activeMainSection !== item.key,
                        }"
                        @click="item.key && handleSectionClick(item.key)"
                    >
                        <!-- Gradient background for hover -->
                        <div
                            class="absolute inset-0 transition-opacity duration-200"
                            :class="[
                                activeMainSection === item.key ? 'opacity-0' : 'opacity-0 group-hover:opacity-100',
                                index % 6 === 0
                                    ? 'bg-gradient-to-r from-purple-500/0 to-purple-500/5'
                                    : index % 6 === 1
                                      ? 'bg-gradient-to-r from-blue-500/0 to-blue-500/5'
                                      : index % 6 === 2
                                        ? 'bg-gradient-to-r from-orange-500/0 to-orange-500/5'
                                        : index % 6 === 3
                                          ? 'bg-gradient-to-r from-red-500/0 to-red-500/5'
                                          : index % 6 === 4
                                            ? 'bg-gradient-to-r from-green-500/0 to-green-500/5'
                                            : 'bg-gradient-to-r from-yellow-500/0 to-yellow-500/5',
                            ]"
                        ></div>

                        <!-- Left border for hover -->
                        <div
                            class="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-200"
                            :class="[
                                activeMainSection === item.key ? 'opacity-0' : 'opacity-0 group-hover:opacity-100',
                                index % 6 === 0
                                    ? 'bg-purple-500'
                                    : index % 6 === 1
                                      ? 'bg-blue-500'
                                      : index % 6 === 2
                                        ? 'bg-orange-500'
                                        : index % 6 === 3
                                          ? 'bg-red-500'
                                          : index % 6 === 4
                                            ? 'bg-green-500'
                                            : 'bg-yellow-500',
                            ]"
                        ></div>

                        <!-- Color stripe for active item -->
                        <div
                            v-if="activeMainSection === item.key"
                            class="absolute left-0 top-0 bottom-0 w-0.5 bg-green-500 rounded-r z-20"
                        ></div>

                        <!-- Icon container with square background -->
                        <div
                            class="relative z-20 bg-neutral-700/50 flex items-center justify-center w-6 h-6 rounded-md transition-colors duration-200"
                            :class="[
                                activeMainSection !== item.key && index % 6 === 0
                                    ? 'group-hover:bg-purple-500/20'
                                    : activeMainSection !== item.key && index % 6 === 1
                                      ? 'group-hover:bg-blue-500/20'
                                      : activeMainSection !== item.key && index % 6 === 2
                                        ? 'group-hover:bg-orange-500/20'
                                        : activeMainSection !== item.key && index % 6 === 3
                                          ? 'group-hover:bg-red-500/20'
                                          : activeMainSection !== item.key && index % 6 === 4
                                            ? 'group-hover:bg-green-500/20'
                                            : activeMainSection !== item.key
                                              ? 'group-hover:bg-yellow-500/20'
                                              : '',
                            ]"
                        >
                            <component
                                :is="item.icon"
                                class="w-4 h-4 flex-shrink-0"
                            />
                        </div>

                        <!-- Title with proper spacing -->
                        <span
                            v-if="showMainMenuFullWidth"
                            class="ml-3 text-sm font-medium transition-all duration-200 whitespace-nowrap"
                        >
                            {{ item.title }}
                        </span>
                    </div>
                </nav>
            </div>
        </div>

        <!-- Expanded Section Content -->
        <div
            v-if="shouldShowExpandedMenu"
            :style="`width: ${expandedMenuWidth}px`"
            class="relative p-2 overflow-hidden px-2 h-full transition-all duration-300"
            @mouseenter="handleExpandedMenuEnter"
            @mouseleave="handleExpandedMenuLeave"
        >
            <!-- Pin/Unpin Button for Expanded Menu - positioned absolutely -->
            <button
                v-if="showExpandedMenuFullWidth"
                class="absolute top-2 right-2 p-1 rounded hover:bg-neutral-700 transition-colors z-20"
                @click="toggleExpandedMenuPin"
            >
                <!-- Unpin icon (открепить) -->
                <ph-push-pin-slash
                    v-if="isExpandedMenuPinned"
                    class="w-4 h-4 text-neutral-400"
                />
                <!-- Pin icon (закрепить) -->
                <ph-push-pin
                    v-else
                    class="w-4 h-4 text-neutral-400"
                />
            </button>
            <div class="space-y-0.5 bg-neutral-800/30 rounded-lg h-full py-0 transition-all duration-300">
                <div
                    v-if="showExpandedMenuFullWidth"
                    class="mb-2 pb-1.5 border-b border-neutral-600/30"
                >
                    <div class="flex items-center gap-2 px-2">
                        <div class="w-1 h-4 bg-gradient-to-b from-green-500 to-green-600 rounded-full"></div>
                        <h3 class="text-sm font-semibold text-neutral-300 uppercase tracking-wider">
                            {{ filteredMenuItems.find((item) => item.key === activeSection)?.title }}
                        </h3>
                    </div>
                </div>
                <nav class="space-y-0">
                    <div
                        v-for="(subItem, index) in getActiveSubItems"
                        :key="subItem.key || subItem.title"
                        class="relative"
                    >
                        <!-- Main submenu item -->
                        <div
                            class="group relative flex items-center rounded-lg cursor-pointer text-sm transition-all duration-200 border border-transparent overflow-hidden"
                            :class="{
                                'justify-center px-3 py-2': !showExpandedMenuFullWidth,
                                'gap-3 px-3 py-2': showExpandedMenuFullWidth,
                                'text-green-300/80 bg-green-500/10': isActiveRoute(subItem.route),
                                'text-neutral-400 hover:text-white hover:bg-gradient-to-r hover:from-neutral-700/50 hover:to-neutral-600/30':
                                    !isActiveRoute(subItem.route),
                            }"
                            @click="
                                () => {
                                    if (subItem.dropdown && subItem.key) {
                                        toggleDropdown(subItem.key)
                                    } else if (subItem.route) {
                                        router.push(subItem.route)
                                    }
                                }
                            "
                        >
                            <div
                                class="absolute inset-0 transition-opacity duration-200"
                                :class="[
                                    isActiveRoute(subItem.route) ? 'opacity-0' : 'opacity-0 group-hover:opacity-100',
                                    index % 6 === 0
                                        ? 'bg-gradient-to-r from-purple-500/0 to-purple-500/5'
                                        : index % 6 === 1
                                          ? 'bg-gradient-to-r from-blue-500/0 to-blue-500/5'
                                          : index % 6 === 2
                                            ? 'bg-gradient-to-r from-orange-500/0 to-orange-500/5'
                                            : index % 6 === 3
                                              ? 'bg-gradient-to-r from-red-500/0 to-red-500/5'
                                              : index % 6 === 4
                                                ? 'bg-gradient-to-r from-green-500/0 to-green-500/5'
                                                : 'bg-gradient-to-r from-yellow-500/0 to-yellow-500/5',
                                ]"
                            ></div>

                            <div class="relative z-20 flex items-center gap-3 w-full">
                                <div
                                    class="p-1.5 bg-neutral-700/50 rounded-md transition-colors duration-200"
                                    :class="[
                                        !isActiveRoute(subItem.route) && index % 6 === 0
                                            ? 'group-hover:bg-purple-500/20'
                                            : !isActiveRoute(subItem.route) && index % 6 === 1
                                              ? 'group-hover:bg-blue-500/20'
                                              : !isActiveRoute(subItem.route) && index % 6 === 2
                                                ? 'group-hover:bg-orange-500/20'
                                                : !isActiveRoute(subItem.route) && index % 6 === 3
                                                  ? 'group-hover:bg-red-500/20'
                                                  : !isActiveRoute(subItem.route) && index % 6 === 4
                                                    ? 'group-hover:bg-green-500/20'
                                                    : !isActiveRoute(subItem.route)
                                                      ? 'group-hover:bg-yellow-500/20'
                                                      : '',
                                    ]"
                                >
                                    <!-- Show arrow for dropdown items, icon for regular items -->
                                    <ph-caret-down
                                        v-if="subItem.dropdown"
                                        class="w-4 h-4 transition-all duration-200"
                                        :class="{
                                            'rotate-0': subItem.key && isDropdownOpen(subItem.key),
                                            '-rotate-90': !subItem.key || !isDropdownOpen(subItem.key),
                                            'text-green-300': isActiveRoute(subItem.route),
                                            'text-neutral-300 group-hover:text-white': !isActiveRoute(subItem.route),
                                        }"
                                    />
                                    <component
                                        :is="subItem.icon"
                                        v-else-if="subItem.icon"
                                        class="w-4 h-4 transition-colors duration-200"
                                        :class="{
                                            'text-green-300': isActiveRoute(subItem.route),
                                            'text-neutral-300 group-hover:text-white': !isActiveRoute(subItem.route),
                                        }"
                                    />
                                    <div
                                        v-else
                                        class="w-4 h-4 bg-neutral-500 rounded-sm"
                                    ></div>
                                </div>
                                <span
                                    v-if="showExpandedMenuFullWidth"
                                    class="whitespace-nowrap font-medium"
                                >
                                    {{ subItem.title }}
                                </span>
                            </div>

                            <!-- Color stripe for active item -->
                            <div
                                v-if="isActiveRoute(subItem.route)"
                                class="absolute left-0 top-0 bottom-0 w-0.5 bg-green-500 rounded-r z-20"
                            ></div>

                            <!-- Color stripe for hover -->
                            <div
                                class="absolute left-0 top-0 bottom-0 w-0.5 rounded-r-lg transition-opacity duration-200"
                                :class="[
                                    isActiveRoute(subItem.route) ? 'opacity-0' : 'opacity-0 group-hover:opacity-100',
                                    getHoverColor(index) === 'purple' ? 'bg-purple-500' : '',
                                    getHoverColor(index) === 'blue' ? 'bg-blue-500' : '',
                                    getHoverColor(index) === 'orange' ? 'bg-orange-500' : '',
                                    getHoverColor(index) === 'red' ? 'bg-red-500' : '',
                                    getHoverColor(index) === 'green' ? 'bg-green-500' : '',
                                    getHoverColor(index) === 'yellow' ? 'bg-yellow-500' : '',
                                ]"
                            ></div>
                        </div>

                        <!-- Dropdown content for nested items -->
                        <div
                            v-if="subItem.dropdown && subItem.key && isDropdownOpen(subItem.key)"
                            :class="['ml-6 mt-1 space-y-1', showExpandedMenuFullWidth ? 'mr-6' : 'mr-3']"
                        >
                            <div
                                v-for="(nestedItem, nestedIndex) in subItem.subItems"
                                :key="nestedItem.title"
                                class="group relative flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer text-xs transition-all duration-200 border border-transparent overflow-hidden"
                                :class="{
                                    'text-green-300/80 bg-green-500/10': isActiveRoute(nestedItem.route),
                                    'text-neutral-400 hover:text-white hover:bg-gradient-to-r hover:from-neutral-700/50 hover:to-neutral-600/30':
                                        !isActiveRoute(nestedItem.route),
                                }"
                                @click="
                                    () => {
                                        if (nestedItem.route) {
                                            router.push(nestedItem.route)
                                        }
                                    }
                                "
                            >
                                <!-- Gradient background on hover -->
                                <div
                                    class="absolute inset-0 transition-opacity duration-200"
                                    :class="[
                                        isActiveRoute(nestedItem.route)
                                            ? 'opacity-0'
                                            : 'opacity-0 group-hover:opacity-100',
                                        (index + nestedIndex) % 6 === 0
                                            ? 'bg-gradient-to-r from-purple-500/0 to-purple-500/5'
                                            : (index + nestedIndex) % 6 === 1
                                              ? 'bg-gradient-to-r from-blue-500/0 to-blue-500/5'
                                              : (index + nestedIndex) % 6 === 2
                                                ? 'bg-gradient-to-r from-orange-500/0 to-orange-500/5'
                                                : (index + nestedIndex) % 6 === 3
                                                  ? 'bg-gradient-to-r from-red-500/0 to-red-500/5'
                                                  : (index + nestedIndex) % 6 === 4
                                                    ? 'bg-gradient-to-r from-green-500/0 to-green-500/5'
                                                    : 'bg-gradient-to-r from-yellow-500/0 to-yellow-500/5',
                                    ]"
                                ></div>

                                <div class="relative z-20 flex items-center gap-2 w-full">
                                    <div
                                        class="p-1 bg-neutral-600/30 rounded-sm transition-colors duration-200"
                                        :class="[
                                            !isActiveRoute(nestedItem.route) && (index + nestedIndex) % 6 === 0
                                                ? 'group-hover:bg-purple-500/20'
                                                : !isActiveRoute(nestedItem.route) && (index + nestedIndex) % 6 === 1
                                                  ? 'group-hover:bg-blue-500/20'
                                                  : !isActiveRoute(nestedItem.route) && (index + nestedIndex) % 6 === 2
                                                    ? 'group-hover:bg-orange-500/20'
                                                    : !isActiveRoute(nestedItem.route) &&
                                                        (index + nestedIndex) % 6 === 3
                                                      ? 'group-hover:bg-red-500/20'
                                                      : !isActiveRoute(nestedItem.route) &&
                                                          (index + nestedIndex) % 6 === 4
                                                        ? 'group-hover:bg-green-500/20'
                                                        : !isActiveRoute(nestedItem.route)
                                                          ? 'group-hover:bg-yellow-500/20'
                                                          : '',
                                        ]"
                                    >
                                        <component
                                            :is="nestedItem.icon"
                                            v-if="nestedItem.icon"
                                            class="w-2.5 h-2.5 transition-colors duration-200"
                                            :class="{
                                                'text-green-400': isActiveRoute(nestedItem.route),
                                                'text-neutral-300 group-hover:text-white': !isActiveRoute(
                                                    nestedItem.route
                                                ),
                                            }"
                                        />
                                        <div
                                            v-else
                                            class="w-2.5 h-2.5 bg-neutral-500 rounded-sm"
                                        ></div>
                                    </div>
                                    <span class="whitespace-nowrap font-medium">{{ nestedItem.title }}</span>
                                </div>

                                <!-- Color stripe for active nested item -->
                                <div
                                    v-if="isActiveRoute(nestedItem.route)"
                                    class="absolute left-0 top-0 bottom-0 w-0.5 bg-green-500 rounded-r z-20"
                                ></div>

                                <!-- Color stripe for hover on nested items -->
                                <div
                                    class="absolute left-0 top-0 bottom-0 w-0.5 rounded-r-lg transition-opacity duration-200"
                                    :class="[
                                        isActiveRoute(nestedItem.route)
                                            ? 'opacity-0'
                                            : 'opacity-0 group-hover:opacity-100',
                                        getHoverColor((index + nestedIndex) % 6) === 'purple' ? 'bg-purple-500' : '',
                                        getHoverColor((index + nestedIndex) % 6) === 'blue' ? 'bg-blue-500' : '',
                                        getHoverColor((index + nestedIndex) % 6) === 'orange' ? 'bg-orange-500' : '',
                                        getHoverColor((index + nestedIndex) % 6) === 'red' ? 'bg-red-500' : '',
                                        getHoverColor((index + nestedIndex) % 6) === 'green' ? 'bg-green-500' : '',
                                        getHoverColor((index + nestedIndex) % 6) === 'yellow' ? 'bg-yellow-500' : '',
                                    ]"
                                ></div>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    </aside>
</template>
