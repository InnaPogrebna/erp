export const ordersRoutes = [
    {
        path: 'order/list',
        name: 'refurbed.orders.list',
        component: () => import('@pages/selling-platforms/ui/refurbed/OrdersList.vue'),
    },
    {
        path: 'order/settings',
        name: 'refurbed.orders.settings',
        component: () => import('@pages/selling-platforms/ui/refurbed/OrdersSettings.vue'),
    },
    {
        path: 'order/delivery-address',
        name: 'refurbed.orders.delivery.address',
        component: () =>
            import('@pages/selling-platforms/ui/refurbed/view/Order/DeliveryAddress/DeliveryAddressView.vue'),
    },
    {
        path: 'order/shipping-label-create/:orderId',
        name: 'refurbed.orders.shipping.label.create',
        component: () =>
            import('@pages/selling-platforms/ui/refurbed/view/Order/ShippingLabel/ShippingLabelCreate.vue'),
    },
]
