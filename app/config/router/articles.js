export const articlesRoutes = [
    {
        path: '/products',
        name: 'products.index',
        component: () => import('@pages/articles/ui/ArticleIndex.vue'),
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/products/create',
        name: 'products.create',
        component: () => import('@pages/articles/ui/ArticleCreate.vue'),
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/products/:id',
        name: 'products.show',
        component: () => import('@pages/articles/ui/ArticleShow.vue'),
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/products/:id/edit',
        name: 'products.edit',
        component: () => import('@pages/articles/ui/ArticleEdit.vue'),
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/products/calculations',
        name: 'productsCalculations.index',
        component: () => import('@pages/articles/ui/CalculationIndex.vue'),
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/categories',
        meta: {
            middleware: ['auth'],
        },
        children: [
            {
                path: '',
                name: 'categories.index',
                component: () => import('@pages/articles/ui/categories/CategoryIndex.vue'),
            },
            {
                path: '/platforms/:platform/categories/create',
                name: 'categories.create',
                component: () => import('@pages/articles/ui/categories/CategoryCreate.vue'),
            },
            {
                path: '/platforms/:platform/categories/:category/edit',
                name: 'categories.edit',
                component: () => import('@pages/articles/ui/categories/CategoryEdit.vue'),
            },
        ],
    },
]
