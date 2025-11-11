export const shippingProfilesRoutes = [
    {
        path: 'shipping-profiles/list',
        name: 'refurbed.shipping.profile.list',
        component: () => import('@pages/selling-platforms/ui/refurbed/ShippingProfilesList.vue'),
    },
    {
        path: 'shipping-profiles/:id',
        name: 'refurbed.shipping.profile.show',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/ShippingProfile/ShippingProfileView.vue'),
        props: true,
    },
    {
        path: 'shipping-profiles/:action/:id?',
        name: 'refurbed.shipping.profile.edit',
        component: () => import('@pages/selling-platforms/ui/refurbed/view/ShippingProfile/ShippingProfileEdit.vue'),
        props: true,
    },
    {
        path: 'shipping-profile/:shippingProfile/destination/:action/:id?',
        name: 'refurbed.shipping.profile.destination.edit',
        component: () =>
            import('@pages/selling-platforms/ui/refurbed/view/ShippingProfile/ShippingProfileDestinationEdit.vue'),
        props: true,
    },
    {
        path: 'shipping-profiles/return-address',
        name: 'refurbed.shipping.profile.return.address',
        component: () => import('@pages/selling-platforms/ui/refurbed/ShippingProfilesReturnAddress.vue'),
    },
    {
        path: 'shipping-profiles/return-address/:action/:id?',
        name: 'refurbed.shipping.profile.return.address.edit',
        component: () =>
            import('@pages/selling-platforms/ui/refurbed/view/ShippingProfile/ShippingProfileReturnAddressEdit.vue'),
    },
]
