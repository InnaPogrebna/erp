export const buyBoxRoutes = [
    {
        path: 'buy-box/list',
        name: 'refurbed.buyBox.list',
        component: () => import('@pages/selling-platforms/ui/refurbed/BuyBoxList.vue'),
    },
    {
        path: 'buy-box/view/:id',
        name: 'refurbed.buyBox.view',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/BuyBox/BuyBoxView.vue'),
    },
    {
        path: 'buy-box/settings',
        name: 'refurbed.buyBox.settings',
        component: () => import('@pages/selling-platforms/ui/refurbed/BuyBoxSettings.vue'),
    },
]
