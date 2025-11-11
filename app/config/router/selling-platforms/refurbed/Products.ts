export const productsRoutes = [
    {
        path: 'product/list',
        name: 'refurbed.products.list',
        component: () => import('@pages/selling-platforms/ui/refurbed/ProductsList.vue'),
    },
    {
        path: 'product/settings',
        name: 'refurbed.products.settings',
        component: () => import('@pages/selling-platforms/ui/refurbed/ProductsSettings.vue'),
    },
]
