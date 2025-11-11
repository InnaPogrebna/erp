export const sellingPlatformsRoutes = [
    {
        path: '/feeds',
        children: [
            {
                path: '',
                name: 'feeds.index',
                component: () => import('@pages/selling-platforms/ui/feeds/Feeds.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },
]
