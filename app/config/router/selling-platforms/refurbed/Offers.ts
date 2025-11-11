export const offersRoutes = [
    {
        path: 'offers-list',
        name: 'refurbed.offers.list',
        component: () => import('@pages/selling-platforms/ui/refurbed/OffersList.vue'),
    },
    {
        path: 'offer/view/:id',
        name: 'refurbed.offer.view',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/Offer/OfferView.vue'),
    },
    {
        path: 'offer/:action/:id?',
        name: 'refurbed.offer.edit',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/Offer/OfferEdit.vue'),
    },
    {
        path: 'offer/:action/:id?/product/:productId?',
        name: 'refurbed.offer.edit.with_product',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/Offer/OfferEdit.vue'),
    },
    {
        path: 'offers-import',
        name: 'refurbed.offers.import',
        component: () => import('@pages/selling-platforms/ui/refurbed/OffersImport.vue'),
    },
    {
        path: 'offers-mapping',
        name: 'refurbed.offers.mapping',
        component: () => import('@pages/selling-platforms/ui/refurbed/OffersMapping.vue'),
    },
    {
        path: 'offers-settings',
        name: 'refurbed.offers.settings',
        component: () => import('@pages/selling-platforms/ui/refurbed/OffersSettings.vue'),
    },
    {
        path: 'offers-mapping/test',
        name: 'refurbed.offers.mapping.test',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/Offer/TestMappingView.vue'),
    },
]
