import MainLayout from '@/Layouts/MainLayout'
import { Link, router } from '@inertiajs/react'
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'

const categoryIcons = {
    'figuras': '🗿',
    'juegos-de-mesa': '🎲',
    'manga-comics': '📚',
    'gaming': '🎮',
    'merchandise': '👕',
    'rol-tcg': '🃏',
}

export default function Cart({ items, total }) {
    function updateQuantity(productId, quantity) {
        router.patch(`/cart/${productId}`, { quantity }, { preserveScroll: true })
    }

    function remove(productId) {
        router.delete(`/cart/${productId}`, { preserveScroll: true })
    }

    function clear() {
        router.delete('/cart', { preserveScroll: true })
    }

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto px-6 py-12">
                <button
                    onClick={() => router.visit('/products')}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <ArrowLeft size={16} /> Seguir comprando
                </button>

                <h1 className="text-3xl font-bold mb-8">Tu carrito</h1>

                {items.length === 0 ? (
                    <div className="text-center py-24">
                        <ShoppingBag size={48} className="text-gray-700 mx-auto mb-4" />
                        <p className="text-gray-500 mb-6">Tu carrito está vacío.</p>
                        <Link href="/products" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                            Ver catálogo
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Items */}
                        <div className="md:col-span-2 space-y-4">
                            {items.map(({ product, quantity, subtotal }) => (
                                <div key={product.id} className="flex gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                                    <div className="w-16 h-16 bg-purple-900/30 rounded-lg flex items-center justify-center text-2xl shrink-0">
                                        {categoryIcons[product.category]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-semibold text-white truncate">{product.name}</h3>
                                        <p className="text-purple-400 font-bold mt-1">{product.price}€</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <button onClick={() => updateQuantity(product.id, quantity - 1)} className="text-gray-400 hover:text-white w-6 text-center">−</button>
                                            <span className="text-white font-medium w-6 text-center">{quantity}</span>
                                            <button onClick={() => updateQuantity(product.id, quantity + 1)} className="text-gray-400 hover:text-white w-6 text-center">+</button>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end justify-between">
                                        <button onClick={() => remove(product.id)} className="text-gray-600 hover:text-red-400 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                        <span className="text-sm font-bold text-white">{subtotal.toFixed(2)}€</span>
                                    </div>
                                </div>
                            ))}
                            <button onClick={clear} className="text-xs text-gray-600 hover:text-red-400 transition-colors mt-2">
                                Vaciar carrito
                            </button>
                        </div>

                        {/* Summary */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 h-fit space-y-4">
                            <h2 className="font-bold text-white">Resumen</h2>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Subtotal</span>
                                <span>{total}€</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Envío</span>
                                <span className="text-emerald-400">Gratis</span>
                            </div>
                            <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-white">
                                <span>Total</span>
                                <span className="text-purple-400 text-lg">{total}€</span>
                            </div>
                            <Link href="/checkout" className="w-full block text-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors">
                                Finalizar pedido
                            </Link>
                            <p className="text-xs text-gray-600 text-center italic">Proyecto de portfolio — no se realizan compras reales.</p>
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    )
}
