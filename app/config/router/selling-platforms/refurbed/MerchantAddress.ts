export const merchantAddressRoutes = [
    {
        path: 'merchant-address/delivery/:action/:id?',
        name: 'refurbed.merchant.address.delivery.edit',
        component: () =>
            import('@pages/selling-platforms/ui/refurbed/view/Order/DeliveryAddress/DeliveryAddressEdit.vue'),
    },
]
