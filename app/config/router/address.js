export const addressRoutes = [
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
                path: ':id/edit',
                name: 'address.edit',
                component: () => import('@pages/address/ui/AddressEdit.vue'),
            },
        ],
    },
]
