import MainLayout from '@/Layouts/MainLayout'
import { Link } from '@inertiajs/react'
import { Package, ShoppingBag } from 'lucide-react'

const statusLabels = {
    pending: { label: 'Pendiente', color: 'text-yellow-400 bg-yellow-400/10' },
    processing: { label: 'En proceso', color: 'text-blue-400 bg-blue-400/10' },
    shipped: { label: 'Enviado', color: 'text-purple-400 bg-purple-400/10' },
    delivered: { label: 'Entregado', color: 'text-emerald-400 bg-emerald-400/10' },
}

export default function MyOrders({ orders }) {
    return (
        <MainLayout>
            <div className="max-w-3xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-8">Mis pedidos</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-24">
                        <ShoppingBag size={48} className="text-gray-700 mx-auto mb-4" />
                        <p className="text-gray-500 mb-6">Aún no tienes pedidos.</p>
                        <Link href="/products" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                            Ver catálogo
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map(order => {
                            const status = statusLabels[order.status] ?? statusLabels.pending
                            return (
                                <div key={order.id} className="bg-white/5 border border-white/10 rounded-xl p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <p className="text-sm text-gray-500">Pedido #{order.id}</p>
                                            <p className="text-xs text-gray-600">{new Date(order.created_at).toLocaleDateString('es-ES')}</p>
                                        </div>
                                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${status.color}`}>{status.label}</span>
                                    </div>
                                    <div className="space-y-2 mb-4">
                                        {order.items.map(item => (
                                            <div key={item.id} className="flex justify-between text-sm">
                                                <span className="text-gray-400">{item.product.name} ×{item.quantity}</span>
                                                <span className="text-white">{(item.price * item.quantity).toFixed(2)}€</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="border-t border-white/10 pt-3 flex justify-between">
                                        <span className="text-sm text-gray-500">Total</span>
                                        <span className="font-bold text-purple-400">{order.total}€</span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </MainLayout>
    )
}
