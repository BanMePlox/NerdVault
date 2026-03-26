import { Link, router } from '@inertiajs/react'
import { useState } from 'react'

const statuses = ['pending', 'processing', 'shipped', 'delivered']
const statusLabels = {
    pending: { label: 'Pendiente', color: 'text-yellow-400 bg-yellow-400/10' },
    processing: { label: 'En proceso', color: 'text-blue-400 bg-blue-400/10' },
    shipped: { label: 'Enviado', color: 'text-purple-400 bg-purple-400/10' },
    delivered: { label: 'Entregado', color: 'text-emerald-400 bg-emerald-400/10' },
}

export default function AdminOrders({ orders }) {
    const [expanded, setExpanded] = useState(null)

    function updateStatus(order, status) {
        router.patch(`/admin/orders/${order.id}/status`, { status }, { preserveScroll: true })
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            <div className="bg-gray-900 border-b border-white/10 px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin" className="text-purple-400 font-bold text-lg">NerdVault Admin</Link>
                    <span className="text-gray-600">/</span>
                    <span className="text-gray-400 text-sm">Pedidos</span>
                </div>
                <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">← Volver a la tienda</Link>
            </div>

            <div className="max-w-6xl mx-auto px-8 py-10">
                <h1 className="text-2xl font-bold mb-8">Pedidos <span className="text-gray-500 text-lg font-normal">({orders.length})</span></h1>

                {orders.length === 0 ? (
                    <p className="text-gray-500 text-center py-24">No hay pedidos todavía.</p>
                ) : (
                    <div className="space-y-3">
                        {orders.map(order => {
                            const status = statusLabels[order.status] ?? statusLabels.pending
                            const isExpanded = expanded === order.id

                            return (
                                <div key={order.id} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                                    {/* Header row */}
                                    <div
                                        className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-white/5 transition-colors"
                                        onClick={() => setExpanded(isExpanded ? null : order.id)}
                                    >
                                        <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                                            <div>
                                                <p className="text-gray-500 text-xs">Pedido</p>
                                                <p className="text-white font-medium">#{order.id}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-500 text-xs">Cliente</p>
                                                <p className="text-white truncate">{order.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-500 text-xs">Total</p>
                                                <p className="text-purple-400 font-bold">{order.total}€</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-500 text-xs">Fecha</p>
                                                <p className="text-white">{new Date(order.created_at).toLocaleDateString('es-ES')}</p>
                                            </div>
                                        </div>
                                        <span className={`text-xs font-medium px-3 py-1 rounded-full shrink-0 ${status.color}`}>
                                            {status.label}
                                        </span>
                                    </div>

                                    {/* Expanded details */}
                                    {isExpanded && (
                                        <div className="border-t border-white/10 px-6 py-5 space-y-5">
                                            <div className="grid md:grid-cols-2 gap-6">
                                                {/* Items */}
                                                <div>
                                                    <p className="text-xs text-gray-500 mb-3">Productos</p>
                                                    <div className="space-y-2">
                                                        {order.items.map(item => (
                                                            <div key={item.id} className="flex justify-between text-sm">
                                                                <span className="text-gray-300">{item.product.name} <span className="text-gray-600">×{item.quantity}</span></span>
                                                                <span className="text-white">{(item.price * item.quantity).toFixed(2)}€</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Shipping */}
                                                <div>
                                                    <p className="text-xs text-gray-500 mb-3">Envío</p>
                                                    <p className="text-sm text-gray-300">{order.name}</p>
                                                    <p className="text-sm text-gray-400">{order.email}</p>
                                                    <p className="text-sm text-gray-400">{order.address}</p>
                                                    <p className="text-sm text-gray-400">{order.postal_code} {order.city}</p>
                                                </div>
                                            </div>

                                            {/* Status update */}
                                            <div>
                                                <p className="text-xs text-gray-500 mb-2">Cambiar estado</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {statuses.map(s => (
                                                        <button
                                                            key={s}
                                                            onClick={() => updateStatus(order, s)}
                                                            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                                                                order.status === s
                                                                    ? `${statusLabels[s].color} ring-1 ring-current`
                                                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                                            }`}
                                                        >
                                                            {statusLabels[s].label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}
