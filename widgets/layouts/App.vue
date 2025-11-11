<script lang="ts" setup>
import { computed, onMounted, reactive } from 'vue'
import AppLayout from './app-layout.vue'
import TabletLayout from './TabletLayout.vue'
import { useAppStore } from '@shared/lib/composables/useAppStore'
import { useConfirmationDialogStore } from '@entities/dialog/model/store'
import UConfirmDialog from '@shared/ui/components/dialogs/UConfirmDialog.vue'
import AuthLayout from './AuthLayout.vue'
import { useI18n } from 'vue-i18n'
import keycloak from '@app/providers/keycloak'

const i18n = reactive(useI18n())

const store = useAppStore()

const confirmationDialog = useConfirmationDialogStore()

const mainLayout = computed(() => {
    if (store.mainLayout === 'tablet') {
        return TabletLayout
    } else if (store.mainLayout === 'auth') {
        return AuthLayout
    } else if (store.mainLayout === 'standalone') {
        return null
    }

    return AppLayout
})

onMounted(async () => {
    const tokenParsed = await keycloak.tokenParsed
    i18n.locale = tokenParsed.locale
})
</script>

<template>
    <div
        class="main-section antialiased relative font-nunito text-sm font-normal"
        :class="[store.sidebar ? 'toggle-sidebar' : '', store.menu, store.layout, store.rtlClass]"
    >
        <component
            :is="mainLayout"
            v-if="mainLayout"
        ></component>
        <router-view v-else></router-view>
    </div>

    <u-confirm-dialog
        v-model="confirmationDialog.isVisible"
        :title="confirmationDialog.dialogTitle"
        :text="confirmationDialog.dialogMessage"
        @on:confirm="confirmationDialog.onConfirm"
        @on:cancel="confirmationDialog.onCancel"
    />
</template>

<style scoped>
@media (min-width: 992px) {
    .app-wrapper {
        margin-right: 30px !important;
    }
}
</style>
