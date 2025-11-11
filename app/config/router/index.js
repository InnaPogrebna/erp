import { createRouter, createWebHistory } from 'vue-router'
//import { useUserStore } from '@entities/user/model/store'
import { tabletRoutes } from './tablet.js'
import { refurbedRoutes } from './selling-platforms/refurbed/refurbed.js'
import { useAppStore } from '@composables/useAppStore'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        ...tabletRoutes,
        {
            path: '/auth/login',
            name: 'auth.login',
            component: () => import('@pages/auth/ui/LoginPage.vue'),
            meta: { layout: 'auth' },
        },
        {
            path: '/dashboard',
            name: 'dashboard.index',
            component: () => import('@pages/dashboard/ui/DashboardIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/products',
            name: 'products.index',
            component: () => import('@pages/articles/ui/ArticleIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/products/create',
            name: 'products.create',
            component: () => import('@pages/articles/ui/ArticleCreate.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/products/:id',
            name: 'products.show',
            component: () => import('@pages/articles/ui/ArticleShow.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/products/:id/edit',
            name: 'products.edit',
            component: () => import('@pages/articles/ui/ArticleEdit.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/categories',
            meta: {
                middleware: ['auth'],
            },
            children: [
                {
                    path: '',
                    name: 'categories.index',
                    component: () => import('@pages/articles/ui/categories/CategoryIndex.vue'),
                },
                {
                    path: '/platforms/:platform/categories/create',
                    name: 'categories.create',
                    component: () => import('@pages/articles/ui/categories/CategoryCreate.vue'),
                },
                {
                    path: '/platforms/:platform/categories/:category/edit',
                    name: 'categories.edit',
                    component: () => import('@pages/articles/ui/categories/CategoryEdit.vue'),
                },
            ],
        },
        {
            path: '/offers',
            children: [
                {
                    path: '',
                    name: 'offers.index',
                    component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                    props: { doctype: 'offers' },
                },
                {
                    path: 'create',
                    name: 'offers.create',
                    component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                    props: { doctype: 'offers' },
                },
                {
                    path: ':id',
                    name: 'offers.show',
                    component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                    props: { doctype: 'offers' },
                },
                {
                    path: ':id/edit',
                    name: 'offers.edit',
                    component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                    props: { doctype: 'offers' },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/orders',
            children: [
                {
                    path: '',
                    name: 'orders.index',
                    component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                    props: { doctype: 'orders' },
                },
                {
                    path: 'create',
                    name: 'orders.create',
                    component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                    props: { doctype: 'orders' },
                },
                {
                    path: ':id',
                    name: 'orders.show',
                    component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                    props: { doctype: 'orders' },
                },
                {
                    path: ':id/edit',
                    name: 'orders.edit',
                    component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                    props: { doctype: 'orders' },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/delivery-notes',
            children: [
                {
                    path: '',
                    name: 'delivery-notes.index',
                    component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                    props: { doctype: 'delivery-notes' },
                },
                {
                    path: 'create',
                    name: 'delivery-notes.create',
                    component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                    props: { doctype: 'delivery-notes' },
                },
                {
                    path: ':id',
                    name: 'delivery-notes.show',
                    component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                    props: { doctype: 'delivery-notes' },
                },
                {
                    path: ':id/edit',
                    name: 'delivery-notes.edit',
                    component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                    props: { doctype: 'delivery-notes' },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/invoices',
            children: [
                {
                    path: '',
                    name: 'invoices.index',
                    component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                    props: { doctype: 'invoices' },
                },
                {
                    path: 'create',
                    name: 'invoices.create',
                    component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                    props: { doctype: 'invoices' },
                },
                {
                    path: ':id',
                    name: 'invoices.show',
                    component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                    props: { doctype: 'invoices' },
                },
                {
                    path: ':id/edit',
                    name: 'invoices.edit',
                    component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                    props: { doctype: 'invoices' },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/credit-notes',
            children: [
                {
                    path: '',
                    name: 'credit-notes.index',
                    component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                    props: { doctype: 'credit-notes' },
                },
                {
                    path: 'create',
                    name: 'credit-notes.create',
                    component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                    props: { doctype: 'credit-notes' },
                },
                {
                    path: ':id',
                    name: 'credit-notes.show',
                    component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                    props: { doctype: 'credit-notes' },
                },
                {
                    path: ':id/edit',
                    name: 'credit-notes.edit',
                    component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                    props: { doctype: 'credit-notes' },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/product-calculations',
            name: 'productsCalculations.index',
            component: () => import('@pages/articles/ui/CalculationIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/address',
            children: [
                {
                    path: '',
                    name: 'address.index',
                    component: () => import('@pages/address/ui/AddressIndex.vue'),
                },
                {
                    path: 'create',
                    name: 'address.create',
                    component: () => import('@pages/address/ui/AddressCreate.vue'),
                },
                {
                    path: ':id',
                    name: 'address.show',
                    component: () => import('@pages/address/ui/AddressShow.vue'),
                    meta: {
                        middleware: ['auth'],
                    },
                },
                {
                    path: ':id/edit',
                    name: 'address.edit',
                    component: () => import('@pages/address/ui/AddressEdit.vue'),
                    meta: {
                        middleware: ['auth'],
                    },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/free-fields-settings',
            children: [
                {
                    path: '',
                    name: 'freeFields.index',
                    component: () => import('@pages/settings/ui/free-fields/FreeFields.vue'),
                },
                {
                    path: 'create',
                    name: 'freeFields.create',
                    component: () => import('@pages/settings/ui/free-fields/FreeFieldsCreate.vue'),
                },
                {
                    path: ':id',
                    name: 'freeFields.show',
                    component: () => import('@pages/settings/ui/free-fields/FreeFieldsShow.vue'),
                    meta: {
                        middleware: ['auth'],
                    },
                },
                {
                    path: ':id/edit',
                    name: 'freeFields.edit',
                    component: () => import('@pages/settings/ui/free-fields/FreeFieldsEdit.vue'),
                    meta: {
                        middleware: ['auth'],
                    },
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        ...refurbedRoutes,
        //Begin Conrad Routes
        {
            path: '/conrad',
            name: 'conrad.index',
            component: () => import('@pages/selling-platforms/ui/conrad/Conrad.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/conrad/threads/details/:id',
            name: 'conrad.threads.details.by.id.view',
            component: () => import('@pages/selling-platforms/ui/conrad/Thread.vue'),
        },
        {
            path: '/conrad/threads/details-with-list/:id',
            name: 'conrad.threads.details.with.list.by.id.view',
            component: () => import('@pages/selling-platforms/ui/conrad/ThreadWithList.vue'),
        },
        {
            path: '/conrad/threads/new-thread/:orderId',
            name: 'conrad.new.thread.by.order',
            component: () => import('@pages/selling-platforms/ui/conrad/NewThread.vue'),
        },
        {
            path: '/conrad/offers/details/:id',
            name: 'conrad.offers.details.by.id.view',
            component: () => import('@pages/selling-platforms/ui/conrad/Offer.vue'),
        },
        {
            path: '/conrad/orders/details/:id',
            name: 'conrad.orders.details.by.id.view',
            component: () => import('@pages/selling-platforms/ui/conrad/Order.vue'),
        },
        //End Conrad Routes
        {
            path: '/feeds',
            name: 'feeds.index',
            component: () => import('@pages/selling-platforms/ui/feeds/Feeds.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/file-manager/:location(.*)?',
            name: 'fileManager.index',
            component: () => import('@pages/settings/ui/file-manager/FileManagerPage.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/cron-jobs/settings',
            name: 'cronJobs.settings',
            component: () => import('@pages/cron-jobs/ui/CronJobSettings.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/languages',
            name: 'languages.index',
            component: () => import('@pages/settings/ui/other/languages/LanguagePage.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/settings/users',
            name: 'users.index',
            component: () => import('@pages/settings/ui/permission/PermissionIndex.vue'),
            // meta: {
            //     middleware: ['auth'],
            //     permissions: 'SYSTEM.SETTINGS.USERS.VIEW',
            // },
        },
        {
            path: '/settings/users/groups',
            name: 'users.groups.index',
            component: () => import('@pages/settings/ui/permission/UserGroups.vue'),
            // meta: {
            //     middleware: ['auth'],
            // },
        },
        {
            path: '/relations',
            name: 'relations.index',
            component: () => import('@pages/settings/ui/other/relations/RelationsPage.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/workstations',
            name: 'workstations.index',
            component: () => import('@pages/settings/ui/other/workstations/WorkstationsIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/workstations/:id',
            name: 'workstations.show',
            component: () => import('@pages/settings/ui/other/workstations/WorkstationShow.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/workstations/:id/edit',
            name: 'workstations.edit',
            component: () => import('@pages/settings/ui/other/workstations/WorkstationEdit.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/printers/:id',
            name: 'printers.show',
            component: () => import('@pages/settings/ui/other/printers/PrinterShow.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/devices/connect',
            name: 'devices.connect',
            component: () => import('@pages/devices/ui/DeviceConnectPage.vue'),
            meta: {
                layout: 'auth',
                middleware: ['auth'],
            },
        },
        {
            path: '/tmp/tasks',
            name: 'tmp.tasks',
            component: () => import('@pages/tmp/ui/TasksTestPage.vue'),
            meta: {
                layout: 'auth',
                middleware: ['auth'],
            },
        },
        {
            path: '/translations',
            name: 'translations.index',
            component: () => import('@pages/settings/ui/translations/TranslationsPage.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/settings/article',
            name: 'article_settings.get',
            component: () => import('@pages/settings/ui/article/ArticleSettings.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/settings/address',
            name: 'address_settings.get',
            component: () => import('@pages/settings/ui/address/AddressSettings.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/currencies',
            name: 'currencies.index',
            component: () => import('@pages/finances/ui/currencies/CurrencyIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/currencies/create',
            name: 'currencies.create',
            component: () => import('@pages/finances/ui/currencies/CurrencyCreate.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/currencies/:id',
            name: 'currencies.show',
            component: () => import('@pages/finances/ui/currencies/CurrencyShow.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/currencies/:id/edit',
            name: 'currencies.edit',
            component: () => import('@pages/finances/ui/currencies/CurrencyEdit.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/delivery-labels',
            component: () => import('@pages/delivery/ui/delivery-labels/DeliveryLabelsIndex.vue'),
            name: 'shippingLabels',
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/delivery-services',
            component: () => import('@pages/delivery/ui/delivery-services/DeliveryServicesIndex.vue'),
            children: [
                {
                    name: 'deliveryServices.index',
                    path: '',
                    component: () => import('@shared/ui/components/loadings/UCircularLoader.vue'),
                },
                {
                    name: 'deliveryServices.show',
                    path: ':id',
                    component: () => import('@pages/delivery/ui/delivery-services/DeliveryServicesShow.vue'),
                },
                {
                    name: 'deliveryServices.blank',
                    path: 'blank',
                    component: () => import('@pages/delivery/ui/delivery-services/DeliveryServicesCreate.vue'),
                },
                {
                    name: 'deliveryServices.create',
                    path: 'create',
                    component: () => import('@pages/delivery/ui/delivery-services/DeliveryServicesCreate.vue'),
                },
                {
                    name: 'deliveryServices.edit',
                    path: ':id/edit',
                    component: () => import('@pages/delivery/ui/delivery-services/DeliveryServicesEdit.vue'),
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/delivery-terms',
            component: () => import('@pages/delivery/ui/delivery-services/DeliveryServicesIndex.vue'),
            children: [
                {
                    name: 'deliveryTerms.create',
                    path: 'create',
                    component: () => import('@pages/delivery/ui/delivery-terms/DeliveryTermsCreate.vue'),
                },
                {
                    name: 'deliveryTerms.show',
                    path: ':id',
                    component: () => import('@pages/delivery/ui/delivery-terms/DeliveryTermsShow.vue'),
                },
                {
                    name: 'deliveryTerms.edit',
                    path: ':id/edit',
                    component: () => import('@pages/delivery/ui/delivery-terms/DeliveryTermsEdit.vue'),
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/warehouse-circles',
            component: () => import('@pages/warehouses/ui/WarehouseCirclePage.vue'),
            children: [
                {
                    path: '',
                    name: 'warehouseCircles.index',
                    component: () => import('@shared/ui/components/loadings/UCircularLoader.vue'),
                },
                {
                    path: 'create',
                    name: 'warehouseCircles.create',
                    component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleCreatePage.vue'),
                },
                {
                    path: 'blank',
                    name: 'warehouseCircles.blank',
                    component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleCreatePage.vue'),
                },
                {
                    path: ':id',
                    name: 'warehouseCircles.show',
                    component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleShowPage.vue'),
                },
                {
                    path: ':id/edit',
                    name: 'warehouseCircles.edit',
                    component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleEditPage.vue'),
                },
                {
                    path: '/warehouses/create',
                    name: 'warehouses.create',
                    component: () => import('@pages/warehouses/ui/warehouses/WarehouseCreatePage.vue'),
                },
                {
                    path: '/warehouses/blank',
                    name: 'warehouses.blank',
                    component: () => import('@pages/warehouses/ui/warehouses/WarehouseCreatePage.vue'),
                },
                {
                    path: '/warehouses/:id',
                    name: 'warehouses.show',
                    component: () => import('@pages/warehouses/ui/warehouses/WarehouseShowPage.vue'),
                },
                {
                    path: '/warehouses/:id/edit',
                    name: 'warehouses.edit',
                    component: () => import('@pages/warehouses/ui/warehouses/WarehouseEditPage.vue'),
                },
            ],
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/picklists',
            name: 'picklists.index',
            component: () => import('@pages/warehouses/ui/commissioning/CommissioningIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/picklists/create',
            name: 'picklists.create',
            component: () => import('@pages/warehouses/ui/commissioning/CommissioningCreate.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/pack-station',
            name: 'packstation.index',
            component: () => import('@pages/warehouses/ui/commissioning/packstation/PackstationIndex.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        {
            path: '/pack-station/:id',
            name: 'packstation.edit',
            component: () => import('@pages/warehouses/ui/commissioning/packstation/PackstationEdit.vue'),
            meta: {
                middleware: ['auth'],
            },
        },
        // UI Components demo page
        {
            path: '/ui-components',
            name: 'ui-components',
            component: () => import('@pages/ui-components/layouts/StandaloneLayout.vue'),
            meta: {
                middleware: ['auth'],
                layout: false,
            },
            children: [
                {
                    path: '',
                    redirect: { name: 'ui-components.buttons' },
                },
                {
                    path: 'buttons',
                    name: 'ui-components.buttons',
                    component: () => import('@pages/ui-components/ui/ButtonsDemo.vue'),
                },
                {
                    path: 'inputs',
                    name: 'ui-components.inputs',
                    component: () => import('@pages/ui-components/ui/InputsDemo.vue'),
                },
                {
                    path: 'selects',
                    name: 'ui-components.selects',
                    component: () => import('@pages/ui-components/ui/SelectsDemo.vue'),
                },
                {
                    path: 'checkboxes',
                    name: 'ui-components.checkboxes',
                    component: () => import('@pages/ui-components/ui/CheckboxesDemo.vue'),
                },
                {
                    path: 'tables',
                    name: 'ui-components.tables',
                    component: () => import('@pages/ui-components/ui/TablesDemo.vue'),
                },
                {
                    path: 'tables-query',
                    name: 'ui-components.tables-query',
                    component: () => import('@pages/ui-components/ui/TablesQueryDemo.vue'),
                },
                {
                    path: 'dialogs',
                    name: 'ui-components.dialogs',
                    component: () => import('@pages/ui-components/ui/DialogsDemo.vue'),
                },
                {
                    path: 'file-inputs',
                    name: 'ui-components.file-inputs',
                    component: () => import('@pages/ui-components/ui/FileInputsDemo.vue'),
                },
                {
                    path: 'datetime',
                    name: 'ui-components.datetime',
                    component: () => import('@pages/ui-components/ui/DateTimeDemo.vue'),
                },
                {
                    path: 'charts',
                    name: 'ui-components.charts',
                    component: () => import('@pages/ui-components/ui/ChartsDemo.vue'),
                },
                {
                    path: 'alerts',
                    name: 'ui-components.alerts',
                    component: () => import('@pages/ui-components/ui/AlertsDemo.vue'),
                },
                {
                    path: 'text-editor',
                    name: 'ui-components.text-editor',
                    component: () => import('@pages/ui-components/ui/TextEditorDemo.vue'),
                },
                {
                    path: 'others',
                    name: 'ui-components.others',
                    component: () => import('@pages/ui-components/ui/OthersDemo.vue'),
                },
            ],
        },
    ],
})

router.beforeEach(async (to) => {
    const appStore = useAppStore()
    // const { hasAccess } = useUserStore()

    // remove auth
    // const user = await getUser()
    // if (middleware.includes('auth') && !user) {
    //     return { name: 'auth.login', query: { redirect: to.fullPath } }
    // }

    // if (to?.meta?.permissions && !hasAccess(to?.meta?.permissions, 'OR')) {
    //     window.location.href = '/dashboard'
    // }

    // set layout
    if (to?.meta?.layout === 'tablet') {
        appStore.setMainLayout('tablet')
    } else if (to?.meta?.layout === 'auth') {
        appStore.setMainLayout('auth')
    } else if (to?.meta?.layout === false) {
        appStore.setMainLayout('standalone')
    } else {
        appStore.setMainLayout('app')
    }
})

export default router
