export const salesRoutes = [
    {
        path: '/offers',
        children: [
            {
                path: '',
                name: 'offers.index',
                component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                props: { doctype: 'offers' },
            },
            {
                path: 'create',
                name: 'offers.create',
                component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                props: { doctype: 'offers' },
            },
            {
                path: ':id',
                name: 'offers.show',
                component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                props: { doctype: 'offers' },
            },
            {
                path: ':id/edit',
                name: 'offers.edit',
                component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                props: { doctype: 'offers' },
            },
        ],
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/orders',
        children: [
            {
                path: '',
                name: 'orders.index',
                component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                props: { doctype: 'orders' },
            },
            {
                path: 'create',
                name: 'orders.create',
                component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                props: { doctype: 'orders' },
            },
            {
                path: ':id',
                name: 'orders.show',
                component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                props: { doctype: 'orders' },
            },
            {
                path: ':id/edit',
                name: 'orders.edit',
                component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                props: { doctype: 'orders' },
            },
        ],
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/delivery-notes',
        children: [
            {
                path: '',
                name: 'delivery-notes.index',
                component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                props: { doctype: 'delivery-notes' },
            },
            {
                path: 'create',
                name: 'delivery-notes.create',
                component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                props: { doctype: 'delivery-notes' },
            },
            {
                path: ':id',
                name: 'delivery-notes.show',
                component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                props: { doctype: 'delivery-notes' },
            },
            {
                path: ':id/edit',
                name: 'delivery-notes.edit',
                component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                props: { doctype: 'delivery-notes' },
            },
        ],
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/invoices',
        children: [
            {
                path: '',
                name: 'invoices.index',
                component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                props: { doctype: 'invoices' },
            },
            {
                path: 'create',
                name: 'invoices.create',
                component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                props: { doctype: 'invoices' },
            },
            {
                path: ':id',
                name: 'invoices.show',
                component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                props: { doctype: 'invoices' },
            },
            {
                path: ':id/edit',
                name: 'invoices.edit',
                component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                props: { doctype: 'invoices' },
            },
        ],
        meta: {
            middleware: ['auth'],
        },
    },
    {
        path: '/credit-notes',
        children: [
            {
                path: '',
                name: 'credit-notes.index',
                component: () => import('@pages/sales/ui/documents/DocumentIndex.vue'),
                props: { doctype: 'credit-notes' },
            },
            {
                path: 'create',
                name: 'credit-notes.create',
                component: () => import('@pages/sales/ui/documents/DocumentCreate.vue'),
                props: { doctype: 'credit-notes' },
            },
            {
                path: ':id',
                name: 'credit-notes.show',
                component: () => import('@pages/sales/ui/documents/DocumentShow.vue'),
                props: { doctype: 'credit-notes' },
            },
            {
                path: ':id/edit',
                name: 'credit-notes.edit',
                component: () => import('@pages/sales/ui/documents/DocumentEdit.vue'),
                props: { doctype: 'credit-notes' },
            },
        ],
        meta: {
            middleware: ['auth'],
        },
    },
]
