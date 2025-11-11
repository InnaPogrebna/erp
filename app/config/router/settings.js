export const settingsRoutes = [
    {
        path: '/settings',
        children: [
            {
                path: '',
                name: 'settings.index',
                component: () => import('@pages/settings/ui/SystemSettings.vue'),
            },
            {
                path: 'profile',
                name: 'settings.profile',
                component: () => import('@pages/settings/ui/ProfileSettings.vue'),
            },
            {
                path: 'system',
                name: 'settings.system',
                component: () => import('@pages/settings/ui/SystemSettings.vue'),
            },
        ],
    },

    {
        path: '/users',
        children: [
            {
                path: '',
                name: 'users.index',
                component: () => import('@pages/settings/ui/users/UsersIndex.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },
    {
        path: '/translations',
        children: [
            {
                path: '',
                name: 'translations.index',
                component: () => import('@pages/settings/ui/translations/TranslationsIndex.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },
    {
        path: '/file-manager',
        children: [
            {
                path: '',
                name: 'fileManager.index',
                component: () => import('@pages/settings/ui/file-manager/FileManagerPage.vue'),
                meta: {
                    middleware: ['auth'],
                },
            },
        ],
    },
]
