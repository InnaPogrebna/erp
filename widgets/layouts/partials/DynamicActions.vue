<script setup>
import { useI18n } from 'vue-i18n'
import {
    PhCaretDown,
    PhCopy,
    PhFilePdf,
    PhFloppyDisk,
    PhInfo,
    PhPencil,
    PhPlus,
    PhTrash,
    PhX,
} from '@phosphor-icons/vue'
import { useRoute } from 'vue-router'
import { computed, nextTick, onMounted, onUnmounted, ref, useAttrs, watch } from 'vue'
import { useLayoutStore } from '@entities/layout/model/layout'
import { useAppStore } from '@shared/lib/composables/useAppStore.js'
import VerticalActions from './actions/VerticalActions.vue'
import { useIsMobile } from '@shared/lib/composables/useIsMobile'
import UAsideMenu from '@shared/ui/components/menus/UAsideMenu.vue'

defineOptions({
    inheritAttrs: false,
})

const emits = defineEmits([
    'on:add',
    'on:edit',
    'on:delete',
    'on:save',
    'on:cancel',
    'on:info',
    'on:copy',
    'on:export',
    'on:print',
    'on:view',
    'on:rename',
    'on:replace',
    'on:create_link',
    'on:view-logs',
    'on:download',
])

const props = defineProps({
    order: { type: Array, default: () => ['add', 'edit', 'delete', 'save', 'cancel', 'info'] },
    addDisabled: { type: Boolean, default: false },
    viewLogsDisabled: { type: Boolean, default: false },
    editDisabled: { type: Boolean, default: false },
    deleteDisabled: { type: Boolean, default: false },
    saveDisabled: { type: Boolean, default: false },
    cancelDisabled: { type: Boolean, default: false },
    infoDisabled: { type: Boolean, default: false },
    copyDisabled: { type: Boolean, default: false },
    exportDisabled: { type: Boolean, default: false },
    printDisabled: { type: Boolean, default: false },
    horizontalTeleportDestination: { type: String, default: '#layout-header-actions' },
    mode: { type: String, default: 'horizontal' }, // 'horizontal' | 'vertical'
    verticalModeProps: { type: Object, default: () => ({}) },
    customActions: { type: Array, default: () => [] },
    loadActions: { type: Boolean, default: false },
    useDiv: { type: Boolean, default: false },
    maxHeight: { type: String, default: '930px' },
    static: { type: Boolean, default: false },
    // Optional status next to actions (segmented progress by selection)
    showStatus: { type: Boolean, default: false },
    selectedCount: { type: Number, default: 0 },
    totalCount: { type: Number, default: 0 },
})

const { t } = useI18n()
const attrs = useAttrs()
const store = useLayoutStore()
const appStore = useAppStore()
const route = useRoute()

const canTeleport = ref(false)
const horizontalKey = ref(route.fullPath)

// if you want to add more actions, you can add them here and then provide them in the order prop
// If your case very specific, you can add a new prop for it
const availableActions = computed(() => [
    {
        key: 'add',
        title: t('add'),
        event: 'on:add',
        icon: PhPlus,
        disabled: 'addDisabled',
    },
    {
        key: 'edit',
        title: t('edit'),
        event: 'on:edit',
        icon: PhPencil,
        disabled: 'editDisabled',
    },
    {
        key: 'delete',
        title: t('delete'),
        event: 'on:delete',
        icon: PhTrash,
        disabled: 'deleteDisabled',
    },
    {
        key: 'save',
        title: t('save'),
        event: 'on:save',
        icon: PhFloppyDisk,
        disabled: 'saveDisabled',
    },
    {
        key: 'cancel',
        title: t('cancel'),
        event: 'on:cancel',
        icon: PhX,
        disabled: 'cancelDisabled',
    },
    {
        key: 'info',
        title: t('info'),
        event: 'on:info',
        icon: PhInfo,
        disabled: 'infoDisabled',
    },
    {
        key: 'copy',
        title: t('copy'),
        event: 'on:copy',
        icon: PhCopy,
        disabled: 'copyDisabled',
    },
    {
        key: 'print',
        title: t('print'),
        event: 'on:print',
        icon: PhFilePdf,
        disabled: 'printDisabled',
    },
    {
        key: 'export',
        title: t('export'),
        event: 'on:export',
        disabled: 'exportDisabled',
        children: [
            {
                title: t('pdf'),
                data: { type: 'pdf' },
            },
            {
                title: t('json'),
                data: { type: 'json' },
            },
        ],
    },
])

const prepareActions = computed(() => {
    const customizedActions = props.order.map((action) => {
        const defaultAction = availableActions.value.find((availableAction) => availableAction.key === action)
        const customAction = props.customActions.find((customAction) => customAction.key === action)
        const storeAction = props.loadActions
            ? (store.actions.find((storeAction) => storeAction.key === action) ?? {})
            : {}

        if (customAction) {
            return {
                ...customAction,
                ...storeAction,
            }
        }

        return { ...defaultAction, ...storeAction }
    })

    return (props.loadActions && store.actionsOrder?.length ? store.actionsOrder : props.order)
        .map((action) => {
            return customizedActions.find((availableAction) => availableAction.key === action)
        })
        .filter((action) => action)
})

function onClick(action, data = null) {
    if (Object.prototype.hasOwnProperty.call(action, 'onClick')) {
        action.onClick(action, data)
    }

    if (action.event) {
        emits(action.event, data)
    }
}

function isActionDisabled(action) {
    const disabledKeyInKebabCase = action.disabled?.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    return props.loadActions
        ? !store.activeActions.includes(action.key)
        : (props[action.disabled] ?? attrs[disabledKeyInKebabCase])
}

const { isMobile } = useIsMobile()

onMounted(async () => {
    // Wait for DOM to be fully ready before checking teleport target
    await nextTick()

    const target = document.querySelector(props.horizontalTeleportDestination)
    canTeleport.value = !!target && appStore.mainLayout !== 'auth' && !props.static

    if (props.mode === 'vertical' && !isMobile.value && appStore.actionsRow === 'vertical') {
        appStore.setVerticalActionsPresent(true)
    }
})

onUnmounted(() => {
    if (props.mode === 'vertical' && !isMobile.value && appStore.actionsRow === 'vertical') {
        appStore.setVerticalActionsPresent(false)
    }
})

watch(
    () => appStore.actionsRow,
    (newActionsRow) => {
        const shouldShowVertical =
            (props.mode === 'vertical' && !isMobile.value && newActionsRow === 'vertical') || props.useDiv

        appStore.setVerticalActionsPresent(shouldShowVertical)
    },
    { immediate: true }
)

watch(
    () => route.fullPath,
    (newPath) => {
        horizontalKey.value = newPath + '-horizontal'
    }
)
</script>

<template>
    <div
        v-if="useDiv"
        class="flex items-center gap-2 flex-wrap mb-2"
        :style="{ maxHeight }"
    >
        <template
            v-for="action in prepareActions"
            :key="action.key"
        >
            <v-btn
                v-if="!action.children"
                :disabled="isActionDisabled(action)"
                :prepend-icon="action.icon"
                tabindex="0"
                class="text-neutral-300 hover:bg-neutral-700 bg-transparent normal-case hover:text-[rgb(23,23,23)] px-3 text-sm"
                :class="[
                    isActionDisabled(action) ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
                ]"
                variant="text"
                @click="onClick(action)"
            >
                {{ action.title }}
            </v-btn>

            <v-menu v-else>
                <template #activator="{ props: activatorProps }">
                    <v-btn
                        :append-icon="PhCaretDown"
                        :disabled="isActionDisabled(action)"
                        :prepend-icon="action.icon"
                        tabindex="0"
                        class="text-neutral-300 hover:bg-neutral-700 bg-transparent normal-case hover:text-[rgb(23,23,23)] px-3 text-sm"
                        variant="text"
                        v-bind="activatorProps"
                    >
                        {{ action.title }}
                    </v-btn>
                </template>
                <v-list
                    class="dynamic-actions-list mt-1"
                    density="compact"
                >
                    <v-list-item
                        v-for="(child, index) in action.children"
                        :key="index"
                        :disabled="isActionDisabled(action)"
                        :value="index"
                        class="hover:bg-surface-bright hover:bg-opacity-50"
                        @click="onClick(action, child.data)"
                    >
                        <v-list-item-title class="text-text-primary opacity-50">
                            {{ child.title }}
                        </v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-menu>
        </template>
    </div>

    <teleport
        v-else-if="mode === 'horizontal' && canTeleport"
        :key="horizontalKey"
        :to="props.horizontalTeleportDestination"
    >
        <div class="flex items-center gap-2 flex-wrap">
            <template
                v-for="action in prepareActions"
                :key="action.key"
            >
                <v-btn
                    v-if="!action.children"
                    :disabled="isActionDisabled(action)"
                    :prepend-icon="action.icon"
                    tabindex="0"
                    class="text-neutral-300 hover:bg-neutral-700 bg-transparent normal-case hover:text-[rgb(23,23,23)] px-3 text-sm disabled:!opacity-50 disabled:cursor-not-allowed"
                    variant="text"
                    @click="onClick(action)"
                >
                    {{ action.title }}
                </v-btn>

                <v-menu v-else>
                    <template #activator="{ props: activatorProps }">
                        <v-btn
                            :append-icon="PhCaretDown"
                            :disabled="isActionDisabled(action)"
                            :prepend-icon="action.icon"
                            tabindex="0"
                            class="text-neutral-300 hover:bg-neutral-700 bg-transparent normal-case hover:text-[rgb(23,23,23)] px-3 text-sm"
                            variant="text"
                            v-bind="activatorProps"
                        >
                            {{ action.title }}
                        </v-btn>
                    </template>
                    <v-list
                        class="dynamic-actions-list mt-1"
                        density="compact"
                    >
                        <v-list-item
                            v-for="(child, index) in action.children"
                            :key="index"
                            :disabled="isActionDisabled(action)"
                            :value="index"
                            class="hover:bg-surface-bright hover:bg-opacity-50"
                            @click="onClick(action, child.data)"
                        >
                            <v-list-item-title class="text-text-primary opacity-50">
                                {{ child.title }}
                            </v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-menu>
            </template>
        </div>
    </teleport>

    <div v-else-if="mode === 'vertical'">
        <teleport
            v-if="isMobile.value"
            to="#layout-header-actions-aside-menu"
        >
            <u-aside-menu
                icon="mdi-arrow-all"
                :menu-title="t('actions')"
                aside-menu-animations="slide-right"
            >
                <vertical-actions
                    :max-height="maxHeight"
                    :vertical-mode-props="verticalModeProps"
                    :prepare-actions="prepareActions"
                    :is-action-disabled="isActionDisabled"
                    :on-click="onClick"
                    :show-status="showStatus"
                    :selected-count="selectedCount"
                    :total-count="totalCount"
                />
            </u-aside-menu>
        </teleport>

        <vertical-actions
            v-if="!isMobile"
            class="fixed right-0 top-14 z-50"
            :max-height="maxHeight"
            :vertical-mode-props="verticalModeProps"
            :prepare-actions="prepareActions"
            :is-action-disabled="isActionDisabled"
            :on-click="onClick"
            :show-status="showStatus"
            :selected-count="selectedCount"
            :total-count="totalCount"
        />
    </div>
</template>

<style>
.u-flex-actions.div-box {
    background-color: #2b2b2b !important;
    margin-bottom: 16px;
}

.u-flex-actions {
    @apply space-x-4 px-2 py-1.5 w-fit dark:bg-box-primary bg-white rounded-2xl;
}

.u-flex-actions .v-btn {
    @apply h-8 px-2 py-1.5  text-white rounded-lg text-sm normal-case font-normal;
}

.u-flex-actions .v-btn .v-btn__prepend {
    @apply mr-2;
}

.u-flex-actions .v-btn .v-btn__prepend i {
    @apply text-base;
}

.u-flex-actions .v-btn .v-btn__append {
    @apply ml-4;
}

.u-flex-actions .v-btn .v-btn__append i {
    @apply text-base;
}

.u-flex-actions .v-btn:disabled {
    @apply opacity-50 bg-transparent;
}

.dynamic-actions-list {
    @apply !bg-tertiary;
}

.dynamic-actions-list .v-list-item {
    @apply !h-7 min-h-7;
}

.dynamic-actions-list .v-list-item .v-list-item-title {
    @apply text-xs;
}
</style>
