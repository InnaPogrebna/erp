export const tabletRoutes = [
    {
        path: '/tablet',
        children: [
            {
                path: '',
                name: 'tablet.index',
                component: () => import('@pages/tablet/ui/TabletIndex.vue'),
            },
            {
                path: 'orders',
                name: 'tablet.orders',
                component: () => import('@pages/tablet/ui/TabletOrders.vue'),
            },
            {
                path: 'products',
                name: 'tablet.products',
                component: () => import('@pages/tablet/ui/TabletProducts.vue'),
            },
        ],
    },
]
