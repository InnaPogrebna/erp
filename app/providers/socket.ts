import { io, type Socket } from 'socket.io-client'
import { onMounted, onUnmounted } from 'vue'
import { WEBSOCKET_URL } from '@shared/config/env'

interface SocketEvent<T = unknown> {
    event: string
    payload: T
}

type SocketCallback<T = unknown> = (data: SocketEvent<T>) => void

type SocketScope = { userId: number | string } | { role: string } | { global: true }

const socket: Socket = io(`${WEBSOCKET_URL}:4000`, {
    auth: { token: '' },
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 2000,
    transports: ['websocket'],
})

function onSocket<T>(event: string, scope: SocketScope, callback?: SocketCallback<T>) {
    onMounted(() => {
        socket.emit('subscribe', { event, ...scope })
        if (callback) socket.on(event, callback)
        console.log('✅ Subscribed:', { event, ...scope })
    })

    onUnmounted(() => {
        socket.emit('unsubscribe', { event, ...scope })
        if (callback) socket.off(event, callback)
        console.log('🚪 Unsubscribed:', { event, ...scope })
    })
}

export const socketOn = {
    user: <T>(event: string, userId: string, cb?: SocketCallback<T>) => onSocket(event, { userId }, cb),

    role: <T>(event: string, role: string, cb?: SocketCallback<T>) => onSocket(event, { role }, cb),

    global: <T>(event: string, cb?: SocketCallback<T>) => onSocket(event, { global: true }, cb),
}
