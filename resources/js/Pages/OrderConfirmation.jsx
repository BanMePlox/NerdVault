import MainLayout from '@/Layouts/MainLayout'
import { Link } from '@inertiajs/react'
import { CheckCircle, Package } from 'lucide-react'

const categoryIcons = {
    'figuras': '🗿', 'juegos-de-mesa': '🎲', 'manga-comics': '📚',
    'gaming': '🎮', 'merchandise': '👕', 'rol-tcg': '🃏',
}

export default function OrderConfirmation({ order }) {
    return (
        <MainLayout>
            <div className="max-w-2xl mx-auto px-6 py-16 text-center">
                <CheckCircle size={56} className="text-emerald-400 mx-auto mb-6" />
                <h1 className="text-3xl font-bold text-white mb-2">¡Pedido confirmado!</h1>
                <p className="text-gray-400 mb-2">Pedido #{order.id}</p>
                <p className="text-gray-500 text-sm mb-10">
                    Hemos recibido tu pedido. En un proyecto real, recibirías un email en <span className="text-white">{order.email}</span>.
                </p>

                {/* Order details */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-left mb-8 space-y-4">
                    <h2 className="font-semibold text-white">Productos</h2>
                    {order.items.map(item => (
                        <div key={item.id} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-900/30 rounded-lg flex items-center justify-center text-lg shrink-0">
                                {categoryIcons[item.product.category]}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-white">{item.product.name}</p>
                                <p className="text-xs text-gray-500">×{item.quantity}</p>
                            </div>
                            <span className="text-sm font-medium text-white">{(item.price * item.quantity).toFixed(2)}€</span>
                        </div>
                    ))}
                    <div className="border-t border-white/10 pt-4 flex justify-between font-bold">
                        <span className="text-gray-400">Total pagado</span>
                        <span className="text-purple-400 text-lg">{order.total}€</span>
                    </div>
                </div>

                {/* Shipping info */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-left mb-10">
                    <div className="flex items-center gap-2 mb-3">
                        <Package size={16} className="text-purple-400" />
                        <h2 className="font-semibold text-white">Dirección de envío</h2>
                    </div>
                    <p className="text-sm text-gray-400">{order.name}</p>
                    <p className="text-sm text-gray-400">{order.address}</p>
                    <p className="text-sm text-gray-400">{order.postal_code} {order.city}</p>
                </div>

                <div className="flex gap-4 justify-center">
                    <Link href="/products" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Seguir comprando
                    </Link>
                    <Link href="/my-orders" className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Mis pedidos
                    </Link>
                </div>
            </div>
        </MainLayout>
    )
}
