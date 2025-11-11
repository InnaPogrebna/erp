import Keycloak from 'keycloak-js'
import { KEYCLOACK_CLIENT_ID, KEYCLOACK_REALM, KEYCLOACK_URL } from '@shared/config/env'
import { useUserStore } from '@entities/user/model/store.ts'

const keycloak = new Keycloak({
    url: KEYCLOACK_URL,
    realm: KEYCLOACK_REALM,
    clientId: KEYCLOACK_CLIENT_ID,
})

const setupTokenRefresh = () => {
    setInterval(async () => {
        if (keycloak.token) {
            try {
                const refreshed = await keycloak.updateToken(60000)
                if (refreshed) {
                    sessionStorage.setItem('access_token', keycloak.token)
                }
            } catch (err) {
                console.error('Failed to refresh token', err)
                keycloak.logout()
            }
        }
    }, 60000)
}

const initUserStore = async () => {
    const profile = await keycloak.loadUserProfile()
    let userStore = useUserStore()

    userStore.user = {
        id: profile.id,
        username: profile.username,
        email: profile.email,
        firstName: profile.firstName,
        lastName: profile.lastName,
        roles: keycloak.tokenParsed?.realm_access?.roles || [],
    }
    sessionStorage.setItem('user', JSON.stringify(userStore.user))
}

export const initKeycloak = async () => {
    try {
        const authenticated = await keycloak.init({
            onLoad: 'check-sso',
            pkceMethod: 'S256',
            checkLoginIframe: false,
        })

        if (authenticated) {
            sessionStorage.setItem('access_token', keycloak.token)
            sessionStorage.setItem('refresh_token', keycloak.refreshToken)

            setupTokenRefresh()
            await initUserStore()
        } else {
            keycloak.login({ locale: 'en' })
        }

        return keycloak
    } catch (err) {
        console.error('Failed to initialize Keycloak', err)
        throw err
    }
}

export default keycloak
