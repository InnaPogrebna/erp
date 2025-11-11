export const dashboardRoutes = [
    {
        path: '/dashboard',
        name: 'dashboard.index',
        component: () => import('@pages/dashboard/ui/DashboardIndex.vue'),
        meta: {
            middleware: ['auth'],
        },
    },
]
