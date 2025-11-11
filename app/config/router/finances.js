export const financesRoutes = [
    {
        path: '/finances',
        children: [
            {
                path: '',
                name: 'finances.index',
                component: () => import('@pages/finances/ui/TransactionsIndex.vue'),
            },
            {
                path: 'reports',
                name: 'finances.reports',
                component: () => import('@pages/finances/ui/FinancesReports.vue'),
            },
            {
                path: 'transactions',
                name: 'finances.transactions',
                component: () => import('@pages/finances/ui/TransactionsIndex.vue'),
            },
        ],
    },
]
