export const authRoutes = [
    {
        path: '/auth/login',
        name: 'auth.login',
        component: () => import('@pages/auth/ui/LoginPage.vue'),
        meta: { layout: 'auth' },
    },
]
