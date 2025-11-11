<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@shared/lib/composables/useAppStore'
import {
    PhPushPin,
    PhPushPinSlash,
    PhEye,
    PhEnvelope,
    PhPrinter,
    PhMapPin,
    PhChartLine,
    PhTruck,
    PhX,
    PhArrowsClockwise,
    PhPause,
} from '@phosphor-icons/vue'

const {
    maxHeight,
    verticalModeProps,
    prepareActions,
    isActionDisabled,
    onClick,
    showStatus,
    selectedCount,
    totalCount,
} = defineProps({
    maxHeight: String,
    verticalModeProps: Object,
    prepareActions: Array,
    isActionDisabled: Function,
    onClick: Function,
    showStatus: { type: Boolean, default: false },
    selectedCount: { type: Number, default: 0 },
    totalCount: { type: Number, default: 0 },
})

const { t } = useI18n()
const appStore = useAppStore()

// Computed для определения состояния панели (аналогично expanded меню)
const showVerticalActionsFullWidth = computed(() => {
    return appStore.verticalActionsPinned || appStore.isHoveringVerticalActions
})

// Обработчики hover событий
const handleVerticalActionsEnter = () => {
    appStore.setVerticalActionsHover(true)
}

const handleVerticalActionsLeave = () => {
    appStore.setVerticalActionsHover(false)
}

//

// Map action key/title to a color name used in Tailwind utility classes
function actionColor(action) {
    const k = (action?.key || action?.title || '').toString().toLowerCase()

    // Fallback heuristics first
    if (k.includes('add') || k.includes('create')) return 'green'
    if (k.includes('save')) return 'green'
    if (k.includes('info') || k.includes('show')) return 'blue'
    if (k.includes('edit') || k.includes('update')) return 'yellow'
    if (k.includes('delete') || k.includes('remove') || k.includes('cancel')) return 'red'
    if (k.includes('export')) return 'purple'
    if (k.includes('print')) return 'blue'
    if (k.includes('copy') || k.includes('duplicate')) return 'orange'
    if (k.includes('cron')) return 'orange'

    // Explicit mapping for known actions
    switch (k) {
        case 'add':
        case 'create':
        case 'save':
        case 'create_link':
            return 'green'
        case 'edit':
        case 'update':
        case 'view':
            return 'yellow'
        case 'delete':
        case 'remove':
        case 'cancel':
        case 'add_folder':
            return 'red'
        case 'info':
        case 'show':
            return 'blue'
        case 'copy':
        case 'replace':
            return 'orange'
        case 'export':
        case 'rename':
        case 'download':
            return 'purple'
        case 'print':
        case 'upload_file':
            return 'blue'
        default:
            return 'neutral'
    }
}

// Get appropriate icon for child actions based on their title/data
function getChildIcon(child, action) {
    if (child.icon) return child.icon

    const title = String(child?.title ?? '').toLowerCase()
    const data = String(child?.data ?? '').toLowerCase()

    // Map based on title or data content
    if (title.includes('preview') || data.includes('preview')) return PhEye
    if (title.includes('email') || data.includes('email')) return PhEnvelope
    if (title.includes('print') || data.includes('print')) return PhPrinter
    if (title.includes('address') || data.includes('address')) return PhMapPin
    if (title.includes('chances') || title.includes('chance') || data.includes('chances')) return PhChartLine
    if (title.includes('delivery') || data.includes('delivery')) return PhTruck
    if (title.includes('cancel') || data.includes('cancel')) return PhX
    if (title.includes('monitor') || data.includes('monitor')) return PhArrowsClockwise
    if (title.includes('priority') || data.includes('priority')) return PhArrowsClockwise
    if (title.includes('stop') || data.includes('stop')) return PhPause
    if (title.includes('release') || data.includes('release')) return PhTruck

    // Default to action icon if available
    return action.icon || PhEye
}
</script>

<template>
    <div
        class="p-2 shrink-0 h-full bg-neutral-800 transition-all duration-300"
        :class="showVerticalActionsFullWidth ? 'w-64' : 'w-16'"
        :style="{ maxHeight, height: maxHeight }"
        v-bind="verticalModeProps"
        @mouseenter="handleVerticalActionsEnter"
        @mouseleave="handleVerticalActionsLeave"
    >
        <!-- Panel body (no extra card wrappers) -->
        <div class="h-full flex flex-col overflow-y-auto">
            <!-- Header -->
            <div
                v-if="showVerticalActionsFullWidth"
                class="mb-2 pb-1.5 border-b border-neutral-600/30"
            >
                <div class="flex items-center justify-between px-2">
                    <div class="flex items-center gap-2">
                        <div class="w-1 h-4 bg-gradient-to-b from-green-500 to-green-600 rounded-full"></div>
                        <h3 class="text-sm font-semibold text-neutral-300 uppercase tracking-wider">
                            {{ t('primary_actions') }}
                        </h3>
                    </div>
                    <!-- Pin/Unpin Button -->
                    <button
                        class="p-1.5 rounded-md hover:bg-neutral-700/50 transition-colors duration-200"
                        :class="showVerticalActionsFullWidth ? 'ml-auto' : 'mx-auto'"
                        @click="appStore.toggleVerticalActionsPinned()"
                    >
                        <ph-push-pin
                            v-if="!appStore.verticalActionsPinned"
                            class="w-4 h-4 text-neutral-400"
                        />
                        <ph-push-pin-slash
                            v-else
                            class="w-4 h-4 text-neutral-400"
                        />
                    </button>
                </div>
            </div>

            <!-- Actions list -->
            <div class="w-full space-y-0">
                <ul class="w-full space-y-0">
                    <template
                        v-for="action in prepareActions"
                        :key="action.key"
                    >
                        <li
                            v-if="!action.children"
                            class="w-full"
                        >
                            <div
                                class="group relative flex items-center text-neutral-400 px-2.5 py-2 rounded-lg text-sm transition-all duration-200 border border-transparent overflow-hidden"
                                :class="[
                                    showVerticalActionsFullWidth ? 'gap-3' : 'justify-center',
                                    isActionDisabled(action)
                                        ? 'opacity-50 cursor-not-allowed pointer-events-none'
                                        : 'hover:text-white hover:bg-gradient-to-r cursor-pointer',
                                    !isActionDisabled(action) && actionColor(action) === 'green'
                                        ? 'hover:from-neutral-700/50 hover:to-neutral-600/30'
                                        : '',
                                    !isActionDisabled(action) && actionColor(action) === 'blue'
                                        ? 'hover:from-neutral-700/50 hover:to-neutral-600/30'
                                        : '',
                                    !isActionDisabled(action) && actionColor(action) === 'yellow'
                                        ? 'hover:from-neutral-700/50 hover:to-neutral-600/30'
                                        : '',
                                    !isActionDisabled(action) && actionColor(action) === 'red'
                                        ? 'hover:from-neutral-700/50 hover:to-neutral-600/30'
                                        : '',
                                    !isActionDisabled(action) && actionColor(action) === 'purple'
                                        ? 'hover:from-neutral-700/50 hover:to-neutral-600/30'
                                        : '',
                                    !isActionDisabled(action) && actionColor(action) === 'orange'
                                        ? 'hover:from-neutral-700/50 hover:to-neutral-600/30'
                                        : '',
                                ]"
                                :aria-disabled="isActionDisabled(action)"
                                @click="!isActionDisabled(action) && onClick(action)"
                            >
                                <div
                                    v-if="!isActionDisabled(action)"
                                    class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                    :class="[
                                        actionColor(action) === 'green'
                                            ? 'bg-gradient-to-r from-green-500/0 to-green-500/5'
                                            : '',
                                        actionColor(action) === 'blue'
                                            ? 'bg-gradient-to-r from-blue-500/0 to-blue-500/5'
                                            : '',
                                        actionColor(action) === 'yellow'
                                            ? 'bg-gradient-to-r from-yellow-500/0 to-yellow-500/5'
                                            : '',
                                        actionColor(action) === 'red'
                                            ? 'bg-gradient-to-r from-red-500/0 to-red-500/5'
                                            : '',
                                        actionColor(action) === 'purple'
                                            ? 'bg-gradient-to-r from-purple-500/0 to-purple-500/5'
                                            : '',
                                        actionColor(action) === 'orange'
                                            ? 'bg-gradient-to-r from-orange-500/0 to-orange-500/5'
                                            : '',
                                    ]"
                                ></div>

                                <div
                                    class="relative z-20 flex items-center w-full"
                                    :class="appStore.verticalActionsCollapsed ? 'justify-center' : 'gap-3'"
                                >
                                    <div
                                        class="p-1.5 bg-neutral-700/50 rounded-md transition-colors duration-200"
                                        :class="[
                                            !isActionDisabled(action) && actionColor(action) === 'green'
                                                ? 'group-hover:bg-green-500/20'
                                                : '',
                                            !isActionDisabled(action) && actionColor(action) === 'blue'
                                                ? 'group-hover:bg-blue-500/20'
                                                : '',
                                            !isActionDisabled(action) && actionColor(action) === 'yellow'
                                                ? 'group-hover:bg-yellow-500/20'
                                                : '',
                                            !isActionDisabled(action) && actionColor(action) === 'red'
                                                ? 'group-hover:bg-red-500/20'
                                                : '',
                                            !isActionDisabled(action) && actionColor(action) === 'purple'
                                                ? 'group-hover:bg-purple-500/20'
                                                : '',
                                            !isActionDisabled(action) && actionColor(action) === 'orange'
                                                ? 'group-hover:bg-orange-500/20'
                                                : '',
                                        ]"
                                    >
                                        <component
                                            :is="action.icon"
                                            class="text-neutral-300"
                                            size="16"
                                        />
                                    </div>
                                    <span
                                        v-if="showVerticalActionsFullWidth"
                                        class="text-neutral-300 font-medium"
                                    >
                                        {{ action.title }}
                                    </span>
                                </div>

                                <div
                                    class="absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                    :class="[
                                        actionColor(action) === 'green' ? 'bg-green-500' : '',
                                        actionColor(action) === 'blue' ? 'bg-blue-500' : '',
                                        actionColor(action) === 'yellow' ? 'bg-yellow-500' : '',
                                        actionColor(action) === 'red' ? 'bg-red-500' : '',
                                        actionColor(action) === 'purple' ? 'bg-purple-500' : '',
                                        actionColor(action) === 'orange' ? 'bg-orange-500' : '',
                                    ]"
                                ></div>
                            </div>
                        </li>
                    </template>
                </ul>
            </div>

            <!-- Status (subtle, no extra card chrome) -->
            <div
                v-if="showStatus && showVerticalActionsFullWidth"
                class="mt-2"
            >
                <div
                    class="p-1.5 bg-gradient-to-r from-neutral-800/50 to-neutral-700/30 rounded-lg border border-neutral-600/20"
                >
                    <div class="flex items-center gap-2 mb-2">
                        <span
                            class="inline-block w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse opacity-60"
                        ></span>
                        <span class="text-sm font-medium text-neutral-300 opacity-70">
                            {{ t('status') || 'Status' }}
                        </span>
                    </div>
                    <div class="text-xs text-neutral-400">
                        <template v-if="(selectedCount || 0) > 0">
                            {{ selectedCount }} item{{ (selectedCount || 0) > 1 ? 's' : '' }} selected
                        </template>
                        <template v-else>
                            {{ t('no_items_selected') || 'No items selected' }}
                        </template>
                    </div>
                    <div class="mt-2 h-1 bg-neutral-700/50 rounded-full overflow-hidden">
                        <div
                            class="h-full bg-gradient-to-r from-green-500 to-green-400 transition-all duration-300"
                            :style="{
                                width:
                                    ((selectedCount || 0) > 0 && (totalCount || 0) > 0
                                        ? Math.min(((selectedCount || 0) / totalCount) * 100, 100)
                                        : 0) + '%',
                            }"
                        ></div>
                    </div>
                </div>
            </div>

            <!-- Additional action blocks with children (Documents, etc.) -->
            <template
                v-for="action in prepareActions"
                :key="action.key"
            >
                <div
                    v-if="action.children"
                    class="mt-3 hover-btn"
                >
                    <div
                        v-if="showVerticalActionsFullWidth"
                        class="mb-2 pb-1.5 border-b border-neutral-600/30"
                    >
                        <div class="flex items-center gap-2 px-2">
                            <div class="w-1 h-4 bg-gradient-to-b from-green-500 to-green-600 rounded-full"></div>
                            <h3 class="text-sm font-semibold text-neutral-300 uppercase tracking-wider">
                                {{ action.title }}
                            </h3>
                        </div>
                    </div>

                    <div class="w-full space-y-0">
                        <ul class="w-full space-y-0">
                            <li
                                v-for="(child, childIndex) in action.children"
                                :key="child.title"
                                class="w-full"
                            >
                                <div
                                    class="group relative flex items-center text-neutral-400 px-2.5 py-2 rounded-lg text-sm transition-all duration-200 border border-transparent overflow-hidden"
                                    :class="[
                                        showVerticalActionsFullWidth ? 'gap-3' : 'justify-center',
                                        isActionDisabled(action)
                                            ? 'opacity-50 cursor-not-allowed pointer-events-none'
                                            : 'hover:text-white hover:bg-gradient-to-r cursor-pointer hover:from-neutral-700/50 hover:to-neutral-600/30',
                                    ]"
                                    :aria-disabled="isActionDisabled(action)"
                                    @click="!isActionDisabled(action) && onClick(action, child.data)"
                                >
                                    <div
                                        v-if="!isActionDisabled(action)"
                                        class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                        :class="[
                                            childIndex % 6 === 0
                                                ? 'bg-gradient-to-r from-purple-500/0 to-purple-500/5'
                                                : childIndex % 6 === 1
                                                  ? 'bg-gradient-to-r from-blue-500/0 to-blue-500/5'
                                                  : childIndex % 6 === 2
                                                    ? 'bg-gradient-to-r from-orange-500/0 to-orange-500/5'
                                                    : childIndex % 6 === 3
                                                      ? 'bg-gradient-to-r from-red-500/0 to-red-500/5'
                                                      : childIndex % 6 === 4
                                                        ? 'bg-gradient-to-r from-green-500/0 to-green-500/5'
                                                        : 'bg-gradient-to-r from-yellow-500/0 to-yellow-500/5',
                                        ]"
                                    ></div>

                                    <div
                                        class="relative z-20 flex items-center w-full"
                                        :class="showVerticalActionsFullWidth ? 'gap-3' : 'justify-center'"
                                    >
                                        <div
                                            class="p-1.5 bg-neutral-700/50 rounded-md transition-colors duration-200"
                                            :class="[
                                                !isActionDisabled(action) && childIndex % 6 === 0
                                                    ? 'group-hover:bg-purple-500/20'
                                                    : !isActionDisabled(action) && childIndex % 6 === 1
                                                      ? 'group-hover:bg-blue-500/20'
                                                      : !isActionDisabled(action) && childIndex % 6 === 2
                                                        ? 'group-hover:bg-orange-500/20'
                                                        : !isActionDisabled(action) && childIndex % 6 === 3
                                                          ? 'group-hover:bg-red-500/20'
                                                          : !isActionDisabled(action) && childIndex % 6 === 4
                                                            ? 'group-hover:bg-green-500/20'
                                                            : !isActionDisabled(action)
                                                              ? 'group-hover:bg-yellow-500/20'
                                                              : '',
                                            ]"
                                        >
                                            <component
                                                :is="getChildIcon(child, action)"
                                                class="text-neutral-300"
                                                size="16"
                                            />
                                        </div>
                                        <span
                                            v-if="showVerticalActionsFullWidth"
                                            class="text-neutral-300 font-medium"
                                        >
                                            {{ child.title }}
                                        </span>
                                    </div>

                                    <div
                                        class="absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                        :class="[
                                            childIndex % 6 === 0 ? 'bg-purple-500' : '',
                                            childIndex % 6 === 1 ? 'bg-blue-500' : '',
                                            childIndex % 6 === 2 ? 'bg-orange-500' : '',
                                            childIndex % 6 === 3 ? 'bg-red-500' : '',
                                            childIndex % 6 === 4 ? 'bg-green-500' : '',
                                            childIndex % 6 === 5 ? 'bg-yellow-500' : '',
                                        ]"
                                    ></div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </template>
        </div>
    </div>
</template>

<style lang="scss" scoped></style>
