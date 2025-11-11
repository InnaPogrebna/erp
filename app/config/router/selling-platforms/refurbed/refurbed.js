import { buyBoxRoutes } from './BuyBox'
import { offersRoutes } from './Offers'
import { ordersRoutes } from './Orders'
import { productsRoutes } from './Products'
import { shippingProfilesRoutes } from './ShippingProfiles'
import { merchantAddressRoutes } from './MerchantAddress'

export const refurbedRoutes = [
    {
        path: '/refurbed',
        name: 'refurbed.index',
        component: () => import('@pages/selling-platforms/ui/refurbed/RefurbedIndex.vue'),
        children: [
            ...buyBoxRoutes,
            ...offersRoutes,
            ...ordersRoutes,
            ...productsRoutes,
            ...shippingProfilesRoutes,
            ...merchantAddressRoutes,
        ],
    },
]
