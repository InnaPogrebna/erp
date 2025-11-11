export const warehousesRoutes = [
    {
        path: '/warehouses',
        children: [
            {
                path: '',
                name: 'warehouses.index',
                component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCirclesIndex.vue'),
            },
            {
                path: 'create',
                name: 'warehouses.create',
                component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleCreatePage.vue'),
            },
            {
                path: ':id',
                name: 'warehouses.show',
                component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleShowPage.vue'),
            },
            {
                path: ':id/edit',
                name: 'warehouses.edit',
                component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCircleEditPage.vue'),
            },
        ],
    },
    {
        path: '/warehouse-circles',
        children: [
            {
                path: '',
                name: 'warehouseCircles.index',
                component: () => import('@pages/warehouses/ui/warehouse-circles/WarehouseCirclesIndex.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },
    {
        path: '/picklists',
        children: [
            {
                path: '',
                name: 'picklists.index',
                component: () => import('@pages/warehouses/ui/picklists/PicklistsIndex.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },

    {
        path: '/packstation',
        children: [
            {
                path: '',
                name: 'packstation.index',
                component: () => import('@pages/warehouses/ui/packstation/PackstationIndex.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },
]
