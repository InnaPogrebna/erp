<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import UNavTreeview from '@components/treeviews/UNavTreeview.vue'
import NestedPageHeader from './partials/NestedPageHeader.vue'
import { useAppStore } from '@composables/useAppStore'
import DynamicActions from './partials/DynamicActions.vue'
import { useRouter, useRoute } from 'vue-router'
import _ from 'lodash'
import { useIsMobile } from '@shared/lib/composables/useIsMobile'
import { isMobileDevice } from '@composables/helpers.js'

const emits = defineEmits([
    'on:add',
    'on:edit',
    'on:delete',
    'on:save',
    'on:cancel',
    'on:info',
    'on:copy',
    'on:export',
    'on:updated',
    'on:selected',
    'on:view-logs',
])

const props = defineProps({
    items: { type: Array, required: true },
    breadcrumbs: { type: Array, default: () => [] },
    actionsOrder: { type: Array, default: () => ['add', 'edit', 'delete', 'save', 'cancel', 'view_logs'] },
    customActions: { type: Array, default: () => [] },
    treeTitle: { type: String, default: '' },
    actionProps: { type: Object, default: () => ({}) },
    addDisabled: { type: Boolean, default: false },
    viewLogsDisabled: { type: Boolean, default: false },
    editDisabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    deleteDisabled: { type: Boolean, default: false },
    saveDisabled: { type: Boolean, default: false },
    cancelDisabled: { type: Boolean, default: false },
    infoDisabled: { type: Boolean, default: false },
    copyDisabled: { type: Boolean, default: false },
    exportDisabled: { type: Boolean, default: false },
    loadActions: { type: Boolean, default: false },
    treeCardTitle: { type: String, default: '' },
    navTreeMaxHeight: { type: String, default: '930px' },
})

const canSave = computed(() => typeof childRef.value?.save === 'function')
const canDelete = computed(() => typeof childRef.value?.delete === 'function')
const canEdit = computed(() => typeof childRef.value?.edit === 'function')
const canCancel = computed(() => typeof childRef.value?.cancel === 'function')

const store = useAppStore()
const router = useRouter()
const route = useRoute()

//if you need to handle the selected item u can change ref on defineModel
const selected = ref(null)
const viewLogsDisabledData = ref(props.viewLogsDisabled)
const childRef = ref(null)

function onUpdated() {
    emits('on:updated')
}

function onDelete() {
    childRef.value?.delete()
}

function onSave() {
    childRef.value?.save()
    setTimeout(() => {
        emits('on:updated')
    }, 500)
}

function onEdit() {
    childRef.value?.edit()
}

function onCancel() {
    childRef.value?.cancel()
}

async function onSelected(val) {
    viewLogsDisabledData.value = !val
    setTimeout(() => {
        selected.value = val
        emits('on:selected', val)
    }, 100)
}

function looseEqual(a, b) {
    // Handle primitive values with loose equality
    if (!_.isObject(a) && !_.isObject(b)) {
        return a == b // Loose equality
    }
    // Let Lodash handle objects (deep comparison)
    return undefined // Fallback to default comparison
}

watch(
    () => selected.value,
    (newVal, oldVal) => {
        if (!newVal || newVal === oldVal) return

        if (newVal.onSelect) {
            newVal.onSelect(newVal)
        } else if (newVal.route) {
            const toRoute = typeof newVal.route === 'function' ? newVal.route(newVal) : newVal.route

            if (
                router.currentRoute.value.name === toRoute.name &&
                _.isEqualWith(router.currentRoute.value.params, toRoute.params ?? {}, looseEqual)
            ) {
                return
            }

            router.push(toRoute)
        }
    }
)

onMounted(() => {
    const idFromUrl = route.params.id
    if (typeof idFromUrl === 'string') {
        onSelected({ id: idFromUrl })
    }
})

const { isMobile } = useIsMobile()
</script>

<template>
    <div class="flex flex-col h-full">
        <nested-page-header
            :breadcrumbs="breadcrumbs"
            :menu-title="treeCardTitle"
        >
            <template #aside-content>
                <u-nav-treeview
                    v-model="selected"
                    :items="items"
                    :loading="loading"
                    max-height="navTreeMaxHeight"
                    @update:tree="onUpdated"
                    @update:selected="onSelected"
                />
            </template>
        </nested-page-header>
        <div class="bg-neutral-800 mt-2.5 h-[1px]"></div>
        <teleport
            v-if="!isMobile"
            to="#leftSideBlock"
        >
            <aside class="w-64 dark:bg-neutral-800/50 border-r border-neutral-800/50">
                <div class="p-2">
                    <div class="shrink-0 h-[calc(100vh-76px)] dark:bg-inherit">
                        <u-nav-treeview
                            v-model="selected"
                            :items="items"
                            :title="treeCardTitle"
                            max-height="navTreeMaxHeight"
                            @update:tree="onUpdated"
                            @update:selected="onSelected"
                        />
                    </div>
                </div>
            </aside>
        </teleport>
        <div
            :class="[store.actionsRow === 'vertical' ? 'mt-2' : 'mt-4']"
            class="gap-4 mx-auto w-full grow overflow-y-auto"
        >
            <div class="overflow-x-auto w-full grow shrink h-full">
                <router-view v-slot="{ Component }">
                    <component
                        :is="Component"
                        ref="childRef"
                        @on:updated="onUpdated"
                        @on:deleted="onUpdated"
                    />
                </router-view>
            </div>
            <!-- Do not catch the events so the parent can handle them -->
            <dynamic-actions
                v-if="actionsOrder.length"
                :add-disabled="addDisabled"
                :view-logs-disabled="viewLogsDisabledData"
                :cancel-disabled="cancelDisabled || !canCancel"
                :copy-disabled="copyDisabled"
                :custom-actions="customActions"
                :save-disabled="saveDisabled || !canSave"
                :delete-disabled="deleteDisabled || !canDelete"
                :edit-disabled="editDisabled || !canEdit"
                :export-disabled="exportDisabled"
                :info-disabled="infoDisabled"
                :load-actions="loadActions"
                :order="actionsOrder"
                :vertical-mode-props="{}"
                :show-status="true"
                :max-height="'calc(100vh - 56px)'"
                :mode="isMobileDevice() ? 'horizontal' : store.actionsRow"
                v-bind="actionProps"
                @on:add="(e) => emits('on:add', e)"
                @on:edit="onEdit"
                @on:delete="onDelete"
                @on:save="onSave"
                @on:cancel="onCancel"
                @on:info="(e) => emits('on:info', e)"
                @on:copy="(e) => emits('on:copy', e)"
                @on:export="(e) => emits('on:export', e)"
                @on:view-logs="(e) => emits('on:view-logs', e)"
            />
        </div>

        <slot />
    </div>
</template>

<style scoped></style>
