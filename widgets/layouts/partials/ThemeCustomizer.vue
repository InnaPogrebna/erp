<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useAppStore } from '@composables/useAppStore'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import UBox from '@components/boxes/UBox.vue'
import { PhDesktopTower, PhMoon, PhSunDim, PhTrash, PhPlus, PhShareFat } from '@phosphor-icons/vue'
import URadio from '@components/inputs/URadio.vue'
import USelect from '@components/inputs/USelect.vue'
import { useRoute } from 'vue-router'
import UDialog from '@components/dialogs/UDialog.vue'
import { useI18n } from 'vue-i18n'
import { useRequest } from '@composables/useRequest.js'
import UInput from '@components/inputs/UInput.vue'
import { useConfirmDialog } from '@composables/useConfirm'
import { useUserStore } from '@entities-user/model/store'

const { t } = useI18n()
const store = useAppStore()
const route = useRoute()
const showCustomizer = ref(false)
const showCreateProfileDialog = ref(false)
const newProfileName = ref('')
const confirmation = useConfirmDialog()

const animations = [
    {
        title: 'None',
        value: '',
    },
    {
        title: 'Fade',
        value: 'animate__fadeIn',
    },
    {
        title: 'Fade Down',
        value: 'animate__fadeInDown',
    },
    {
        title: 'Fade Up',
        value: 'animate__fadeInUp',
    },
    {
        title: 'Fade Left',
        value: 'animate__fadeInLeft',
    },
    {
        title: 'Fade Right',
        value: 'animate__fadeInRight',
    },
    {
        title: 'Slide Down',
        value: 'animate__slideInDown',
    },
    {
        title: 'Slide Left',
        value: 'animate__slideInLeft',
    },
    {
        title: 'Slide Right',
        value: 'animate__slideInRight',
    },
    {
        title: 'Zoom In',
        value: 'animate__zoomIn',
    },
]

const roles = ref([])
const request = useRequest()

const applyLayoutModalIsOpen = ref(false)

const shareMode = ref('FOR_EVERYONE')
const selectedRole = ref(null)
const customProfiles = ref([])

async function fetchCustomProfiles() {
    const { data } = await request.get('/form-builder/profiles', { routeName: route.name })

    if (data && Array.isArray(data)) {
        customProfiles.value = data.map((profile) => ({
            value: profile.id.toString(),
            name: profile.name,
        }))
    }
}

const profiles = computed(() => {
    return [{ value: 'default', name: 'Default' }, { value: 'custom', name: 'Custom' }, ...customProfiles.value]
})

function switchGridProfile(profile) {
    store.formBuilderAllowStoreRequest = false
    store.switchProfile(route.name, profile, store.currentTab).then(() => {
        nextTick(() => {
            // window.location.reload()
        })
    })
    showCustomizer.value = false
}

function openLayoutShareModal() {
    request.get('/permissions/roles/short').then(({ data }) => {
        roles.value = data
    })

    applyLayoutModalIsOpen.value = true
}

function onShareCustomLayout(shareMode) {
    if (shareMode === 'FOR_EVERYONE') {
        store.convertCustomToDefault(route.name).then(() => {
            nextTick(() => {
                switchGridProfile('default')
            })
        })
    } else if (shareMode === 'ROLES') {
        store.convertCustomToDefault(route.name, selectedRole.value).then(() => {
            nextTick(() => {
                switchGridProfile('default')
            })
        })
    }
}

async function createProfile() {
    if (!newProfileName.value.trim()) return

    try {
        const { data } = await request.post('/form-builder/profile/create', {
            name: newProfileName.value,
            routeName: route.name,
        })

        await store.switchProfile(route.name, data.profile.toString(), store.currentTab)
        showCreateProfileDialog.value = false
        newProfileName.value = ''
        await fetchCustomProfiles()
    } catch (error) {
        console.error('Error creating profile:', error)
    }
}

function removeProfile(id) {
    confirmation.open('Are you sure you want to remove this profile?').then((confirm) => {
        if (!confirm) return
        request.destroy(`/form-builder/profiles/${id}`).then(() => {
            fetchCustomProfiles()
        })
    })
}

watch(
    () => route.name,
    (value) => {
        if (value) {
            fetchCustomProfiles()
        }
    },
    { immediate: true, deep: true }
)
</script>

<template>
    <u-dialog
        v-model="applyLayoutModalIsOpen"
        max-width="600px"
        height="150px"
        title="Custom Layout Sharing"
        save-text="Share"
        @on:save="() => onShareCustomLayout(shareMode)"
    >
        <div class="flex flex-col gap-y-6">
            <v-radio-group
                v-model="shareMode"
                inline
                hide-details
                class="flex justify-center"
            >
                <u-radio
                    label="For Everyone"
                    value="FOR_EVERYONE"
                />
                <u-radio
                    label="For Roles"
                    value="ROLES"
                />
            </v-radio-group>
            <u-select
                v-if="shareMode === 'ROLES'"
                v-model="selectedRole"
                :label="t('roles')"
                :items="roles"
                item-value="id"
                item-title="name"
            />
        </div>
    </u-dialog>
    <u-dialog
        v-model="showCreateProfileDialog"
        max-width="400px"
        height="100px"
        title="Create New Profile"
        save-text="Create"
        @on:save="createProfile"
    >
        <u-input
            v-model="newProfileName"
            label="Profile Name"
            :counter="false"
        />
    </u-dialog>

    <div>
        <div
            class="fixed inset-0 bg-box-primary/15 backdrop-blur-[10px] z-[51] px-4 hidden transition-[display] duration-300"
            :class="{ '!block': showCustomizer }"
            @click="showCustomizer = false"
        ></div>

        <nav
            class="bg-white fixed ltr:-right-[400px] rtl:left-[400px] top-0 bottom-0 w-full max-w-[400px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] transition-[right] duration-300 z-[51] dark:bg-secondary px-4 py-6"
            :class="{ 'ltr:!right-0 rtl:!left-0': showCustomizer }"
        >
            <a
                href="javascript:"
                class="bg-primary ltr:rounded-tl-full rtl:rounded-tr-full ltr:rounded-bl-full rtl:rounded-br-full absolute ltr:-left-12 rtl:-right-12 top-0 bottom-0 my-auto w-12 h-10 flex justify-center items-center text-white cursor-pointer"
                @click="showCustomizer = !showCustomizer"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="animate-[spin_3s_linear_infinite] w-5 h-5"
                >
                    <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        stroke-width="1.5"
                    />
                    <path
                        opacity="0.5"
                        d="M13.7654 2.15224C13.3978 2 12.9319 2 12 2C11.0681 2 10.6022 2 10.2346 2.15224C9.74457 2.35523 9.35522 2.74458 9.15223 3.23463C9.05957 3.45834 9.0233 3.7185 9.00911 4.09799C8.98826 4.65568 8.70226 5.17189 8.21894 5.45093C7.73564 5.72996 7.14559 5.71954 6.65219 5.45876C6.31645 5.2813 6.07301 5.18262 5.83294 5.15102C5.30704 5.08178 4.77518 5.22429 4.35436 5.5472C4.03874 5.78938 3.80577 6.1929 3.33983 6.99993C2.87389 7.80697 2.64092 8.21048 2.58899 8.60491C2.51976 9.1308 2.66227 9.66266 2.98518 10.0835C3.13256 10.2756 3.3397 10.437 3.66119 10.639C4.1338 10.936 4.43789 11.4419 4.43786 12C4.43783 12.5581 4.13375 13.0639 3.66118 13.3608C3.33965 13.5629 3.13248 13.7244 2.98508 13.9165C2.66217 14.3373 2.51966 14.8691 2.5889 15.395C2.64082 15.7894 2.87379 16.193 3.33973 17C3.80568 17.807 4.03865 18.2106 4.35426 18.4527C4.77508 18.7756 5.30694 18.9181 5.83284 18.8489C6.07289 18.8173 6.31632 18.7186 6.65204 18.5412C7.14547 18.2804 7.73556 18.27 8.2189 18.549C8.70224 18.8281 8.98826 19.3443 9.00911 19.9021C9.02331 20.2815 9.05957 20.5417 9.15223 20.7654C9.35522 21.2554 9.74457 21.6448 10.2346 21.8478C10.6022 22 11.0681 22 12 22C12.9319 22 13.3978 22 13.7654 21.8478C14.2554 21.6448 14.6448 21.2554 14.8477 20.7654C14.9404 20.5417 14.9767 20.2815 14.9909 19.902C15.0117 19.3443 15.2977 18.8281 15.781 18.549C16.2643 18.2699 16.8544 18.2804 17.3479 18.5412C17.6836 18.7186 17.927 18.8172 18.167 18.8488C18.6929 18.9181 19.2248 18.7756 19.6456 18.4527C19.9612 18.2105 20.1942 17.807 20.6601 16.9999C21.1261 16.1929 21.3591 15.7894 21.411 15.395C21.4802 14.8691 21.3377 14.3372 21.0148 13.9164C20.8674 13.7243 20.6602 13.5628 20.3387 13.3608C19.8662 13.0639 19.5621 12.558 19.5621 11.9999C19.5621 11.4418 19.8662 10.9361 20.3387 10.6392C20.6603 10.4371 20.8675 10.2757 21.0149 10.0835C21.3378 9.66273 21.4803 9.13087 21.4111 8.60497C21.3592 8.21055 21.1262 7.80703 20.6602 7C20.1943 6.19297 19.9613 5.78945 19.6457 5.54727C19.2249 5.22436 18.693 5.08185 18.1671 5.15109C17.9271 5.18269 17.6837 5.28136 17.3479 5.4588C16.8545 5.71959 16.2644 5.73002 15.7811 5.45096C15.2977 5.17191 15.0117 4.65566 14.9909 4.09794C14.9767 3.71848 14.9404 3.45833 14.8477 3.23463C14.6448 2.74458 14.2554 2.35523 13.7654 2.15224Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                    />
                </svg>
            </a>
            <perfect-scrollbar
                :options="{
                    swipeEasing: true,
                    wheelPropagation: false,
                }"
                class="relative h-full overflow-x-hidden ltr:pr-3 rtl:pl-3 ltr:-mr-3 rtl:-ml-3"
            >
                <div class="flex flex-col gap-y-4">
                    <div class="text-center relative">
                        <a
                            href="javascript:"
                            class="absolute top-0 ltr:right-0 rtl:left-0 opacity-70 hover:opacity-100 dark:text-secondary-icon"
                            @click="showCustomizer = false"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24px"
                                height="24px"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="w-5 h-5"
                            >
                                <line
                                    x1="18"
                                    y1="6"
                                    x2="6"
                                    y2="18"
                                ></line>
                                <line
                                    x1="6"
                                    y1="6"
                                    x2="18"
                                    y2="18"
                                ></line>
                            </svg>
                        </a>
                        <h4 class="mb-1 dark:text-white text-[22px]">Template Customer</h4>
                    </div>

                    <div class="font-medium flex justify-between">
                        <div>Local</div>

                        <button
                            v-if="useUserStore().hasAccess('SYSTEM.FORM_BUILDER.CREATE_PROFILE')"
                            class="text-sm flex justify-end items-center flex-1 text-primary gap-x-1 font-normal"
                            @click="showCreateProfileDialog = true"
                        >
                            <ph-plus />
                            <div>Add profile</div>
                        </button>
                    </div>
                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Page Layout"
                    >
                        <div class="grid grid-cols-2 gap-2">
                            <div
                                v-for="(profile, index) in profiles"
                                :key="`layout_profile${index}`"
                                class="relative group"
                            >
                                <button
                                    type="button"
                                    class="btn group w-full"
                                    :class="[
                                        store.currentProfile === profile.value ? 'btn-primary' : 'btn-outline-primary',
                                    ]"
                                    @click="switchGridProfile(profile.value)"
                                >
                                    {{ profile.name }}
                                </button>
                                <div
                                    v-if="
                                        profile.value !== 'default' &&
                                        useUserStore().hasAccess('SYSTEM.FORM_BUILDER.SHARE_CUSTOM_LAYOUT')
                                    "
                                    class="bg-box-primary absolute rounded-lg p-1 -top-3 right-1 cursor-pointer z-20"
                                    @click="openLayoutShareModal"
                                >
                                    <ph-share-fat />
                                </div>
                                <button
                                    v-if="profile.value !== 'default' && profile.value !== 'custom'"
                                    class="absolute -top-3 right-8 z-20 bg-danger text-white text-xs p-1 rounded opacity-0 group-hover:opacity-100 transition"
                                    @click.stop="removeProfile(profile.value)"
                                >
                                    <ph-trash />
                                </button>
                            </div>
                        </div>
                    </u-box>
                    <div class="font-medium">Global</div>
                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Color Scheme"
                    >
                        <div class="grid grid-cols-3 gap-2">
                            <button
                                type="button"
                                class="btn font-normal"
                                :class="[store.theme === 'light' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleTheme('light')"
                            >
                                <ph-sun-dim
                                    size="16"
                                    class="mr-1"
                                />
                                Light
                            </button>
                            <button
                                type="button"
                                class="btn font-normal"
                                :class="[store.theme === 'dark' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleTheme('dark')"
                            >
                                <ph-moon
                                    size="16"
                                    class="mr-1"
                                />
                                Dark
                            </button>
                            <button
                                type="button"
                                class="btn font-normal"
                                :class="[store.theme === 'system' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleTheme('system')"
                            >
                                <span class="mr-1"><ph-desktop-tower size="16" /></span>

                                System
                            </button>
                        </div>
                    </u-box>

                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Navigation Position"
                    >
                        <div class="grid grid-cols-2 gap-2">
                            <!--<button
                                    type="button"
                                    class="btn"
                                    :class="[store.menu === 'horizontal' ? 'btn-primary' : 'btn-outline-primary']"
                                    @click="store.toggleMenu('horizontal')"
                                >
                                Horizontal
                                </button>-->
                            <button
                                type="button"
                                class="btn"
                                :class="[store.menu === 'vertical' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleMenu('vertical')"
                            >
                                Vertical
                            </button>
                            <button
                                type="button"
                                class="btn"
                                :class="[store.menu === 'collapsible-vertical' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleMenu('collapsible-vertical')"
                            >
                                Collapsible
                            </button>
                        </div>
                    </u-box>
                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Layout Style"
                    >
                        <div class="flex gap-2">
                            <button
                                type="button"
                                class="btn flex-auto"
                                :class="[store.layout === 'boxed-layout' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleLayout('boxed-layout')"
                            >
                                Box
                            </button>
                            <button
                                type="button"
                                class="btn flex-auto"
                                :class="[store.layout === 'full' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleLayout('full')"
                            >
                                Full
                            </button>
                        </div>
                    </u-box>

                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Direction"
                    >
                        <div class="flex gap-2">
                            <button
                                type="button"
                                class="btn flex-auto"
                                :class="[store.rtlClass === 'ltr' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleRTL('ltr')"
                            >
                                LTR
                            </button>
                            <button
                                type="button"
                                class="btn flex-auto"
                                :class="[store.rtlClass === 'rtl' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleRTL('rtl')"
                            >
                                RTL
                            </button>
                        </div>
                    </u-box>

                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Actions Position"
                    >
                        <div class="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                class="btn"
                                :class="[store.actionsRow === 'vertical' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleActionsRow('vertical')"
                            >
                                Vertical
                            </button>
                            <button
                                type="button"
                                class="btn"
                                :class="[store.actionsRow === 'horizontal' ? 'btn-primary' : 'btn-outline-primary']"
                                @click="store.toggleActionsRow('horizontal')"
                            >
                                Horizontal
                            </button>
                        </div>
                    </u-box>

                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Navbar Type"
                    >
                        <v-radio-group
                            v-model="store.navbar"
                            class="flex justify-center"
                            inline
                            @update:model-value="(value) => store.toggleNavbar(value)"
                        >
                            <u-radio
                                label="Sticky"
                                value="navbar-sticky"
                            />
                            <u-radio
                                label="Floating"
                                value="navbar-floating"
                            />
                            <u-radio
                                label="Static"
                                value="navbar-static"
                            />
                        </v-radio-group>
                    </u-box>

                    <u-box
                        class="!p-4 !gap-y-4 !rounded-2xl"
                        title="Router Transition"
                    >
                        <div>
                            <u-select
                                v-model="store.animation"
                                :items="animations"
                                @update:model-value="store.toggleAnimation()"
                            />
                        </div>
                    </u-box>
                </div>
            </perfect-scrollbar>
        </nav>
    </div>
</template>
