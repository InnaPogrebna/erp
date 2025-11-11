<script setup>
import HeaderMenuItem from './HeaderMenuItem.vue'
import { useMenuItems } from '@composables/useMenuItems'

const menuItems = useMenuItems().menuItems
</script>

<template>
    <!-- horizontal menu -->
    <ul
        class="horizontal-menu hidden py-1.5 font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#383838] dark:bg-box-primary text-black dark:text-white-dark"
    >
        <header-menu-item
            v-for="(item, index) in menuItems"
            :key="index"
            :item="item"
        />

        <li
            v-if="false"
            class="menu nav-item relative"
        >
            <a
                href="javascript:;"
                class="nav-link"
            >
                <div class="flex items-center">
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        class="shrink-0"
                    >
                        <path
                            opacity="0.5"
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M14 22H10C6.22876 22 4.34315 22 3.17157 20.8284C2 19.6569 2 17.7712 2 14V10C2 6.22876 2 4.34315 3.17157 3.17157C4.34315 2 6.23869 2 10.0298 2C10.6358 2 11.1214 2 11.53 2.01666C11.5166 2.09659 11.5095 2.17813 11.5092 2.26057L11.5 5.09497C11.4999 6.19207 11.4998 7.16164 11.6049 7.94316C11.7188 8.79028 11.9803 9.63726 12.6716 10.3285C13.3628 11.0198 14.2098 11.2813 15.0569 11.3952C15.8385 11.5003 16.808 11.5002 17.9051 11.5001L18 11.5001H21.9574C22 12.0344 22 12.6901 22 13.5629V14C22 17.7712 22 19.6569 20.8284 20.8284C19.6569 22 17.7712 22 14 22Z"
                            fill="currentColor"
                        />
                        <path
                            d="M6 13.75C5.58579 13.75 5.25 14.0858 5.25 14.5C5.25 14.9142 5.58579 15.25 6 15.25H14C14.4142 15.25 14.75 14.9142 14.75 14.5C14.75 14.0858 14.4142 13.75 14 13.75H6Z"
                            fill="currentColor"
                        />
                        <path
                            d="M6 17.25C5.58579 17.25 5.25 17.5858 5.25 18C5.25 18.4142 5.58579 18.75 6 18.75H11.5C11.9142 18.75 12.25 18.4142 12.25 18C12.25 17.5858 11.9142 17.25 11.5 17.25H6Z"
                            fill="currentColor"
                        />
                        <path
                            d="M11.5092 2.2601L11.5 5.0945C11.4999 6.1916 11.4998 7.16117 11.6049 7.94269C11.7188 8.78981 11.9803 9.6368 12.6716 10.3281C13.3629 11.0193 14.2098 11.2808 15.057 11.3947C15.8385 11.4998 16.808 11.4997 17.9051 11.4996L21.9574 11.4996C21.9698 11.6552 21.9786 11.821 21.9848 11.9995H22C22 11.732 22 11.5983 21.9901 11.4408C21.9335 10.5463 21.5617 9.52125 21.0315 8.79853C20.9382 8.6713 20.8743 8.59493 20.7467 8.44218C19.9542 7.49359 18.911 6.31193 18 5.49953C17.1892 4.77645 16.0787 3.98536 15.1101 3.3385C14.2781 2.78275 13.862 2.50487 13.2915 2.29834C13.1403 2.24359 12.9408 2.18311 12.7846 2.14466C12.4006 2.05013 12.0268 2.01725 11.5 2.00586L11.5092 2.2601Z"
                            fill="currentColor"
                        />
                    </svg>
                    <span class="px-2">{{ $t('pages') }}</span>
                </div>
                <div class="right_arrow">
                    <svg
                        class="w-4 h-4 rotate-90"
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
            <ul class="sub-menu">
                <li class="relative">
                    <a href="javascript:;">
                        {{ $t('users') }}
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
                        class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-[#1b2e4b] shadow p-0 py-2 hidden"
                    >
                        <li>
                            <router-link to="/users/profile">{{ $t('profile') }}</router-link>
                        </li>
                        <li>
                            <router-link to="/users/user-account-settings">
                                {{ $t('account_settings') }}
                            </router-link>
                        </li>
                    </ul>
                </li>
                <li>
                    <router-link to="/pages/knowledge-base">{{ $t('knowledge_base') }}</router-link>
                </li>
                <li>
                    <router-link
                        to="/pages/contact-us-boxed"
                        target="_blank"
                    >
                        {{ $t('contact_us_boxed') }}
                    </router-link>
                </li>
                <li>
                    <router-link
                        to="/pages/contact-us-cover"
                        target="_blank"
                    >
                        {{ $t('contact_us_cover') }}
                    </router-link>
                </li>
                <li>
                    <router-link to="/pages/faq">FAQ</router-link>
                </li>
                <li>
                    <router-link
                        to="/pages/coming-soon-boxed"
                        target="_blank"
                    >
                        {{ $t('coming_soon_boxed') }}
                    </router-link>
                </li>
                <li>
                    <router-link
                        to="/pages/coming-soon-cover"
                        target="_blank"
                    >
                        {{ $t('coming_soon_cover') }}
                    </router-link>
                </li>
                <li>
                    <router-link
                        to="/pages/maintenence"
                        target="_blank"
                    >
                        {{ $t('maintenence') }}
                    </router-link>
                </li>
                <li class="relative">
                    <a href="javascript:;">
                        {{ $t('error') }}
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
                        class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-[#1b2e4b] shadow p-0 py-2 hidden"
                    >
                        <li>
                            <router-link
                                to="/pages/error404"
                                target="_blank"
                            >
                                {{ $t('404') }}
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/pages/error500"
                                target="_blank"
                            >
                                {{ $t('500') }}
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/pages/error503"
                                target="_blank"
                            >
                                {{ $t('503') }}
                            </router-link>
                        </li>
                    </ul>
                </li>
                <li class="relative">
                    <a href="javascript:;">
                        {{ $t('login') }}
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
                        class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-[#1b2e4b] shadow p-0 py-2 hidden"
                    >
                        <li>
                            <router-link
                                to="/auth/cover-login"
                                target="_blank"
                            >
                                {{ $t('login_cover') }}
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/auth/boxed-signin"
                                target="_blank"
                            >
                                {{ $t('login_boxed') }}
                            </router-link>
                        </li>
                    </ul>
                </li>
                <li class="relative">
                    <a href="javascript:;">
                        {{ $t('register') }}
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
                        class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-[#1b2e4b] shadow p-0 py-2 hidden"
                    >
                        <li>
                            <router-link
                                to="/auth/cover-register"
                                target="_blank"
                            >
                                {{ $t('register_cover') }}
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/auth/boxed-signup"
                                target="_blank"
                            >
                                {{ $t('register_boxed') }}
                            </router-link>
                        </li>
                    </ul>
                </li>
                <li class="relative">
                    <a href="javascript:;">
                        {{ $t('password_recovery') }}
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
                        class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-[#1b2e4b] shadow p-0 py-2 hidden"
                    >
                        <li>
                            <router-link
                                to="/auth/cover-password-reset"
                                target="_blank"
                            >
                                {{ $t('recover_id_cover') }}
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/auth/boxed-password-reset"
                                target="_blank"
                            >
                                {{ $t('recover_id_boxed') }}
                            </router-link>
                        </li>
                    </ul>
                </li>
                <li class="relative">
                    <a href="javascript:;">
                        {{ $t('lockscreen') }}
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
                        class="rounded absolute top-0 ltr:left-[95%] rtl:right-[95%] min-w-[180px] bg-white z-[10] text-dark dark:text-white-dark dark:bg-[#1b2e4b] shadow p-0 py-2 hidden"
                    >
                        <li>
                            <router-link
                                to="/auth/cover-lockscreen"
                                target="_blank"
                            >
                                {{ $t('unlock_cover') }}
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/auth/boxed-lockscreen"
                                target="_blank"
                            >
                                {{ $t('unlock_boxed') }}
                            </router-link>
                        </li>
                    </ul>
                </li>
            </ul>
        </li>
    </ul>
</template>

<style scoped></style>
