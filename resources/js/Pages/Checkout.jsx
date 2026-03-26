import MainLayout from '@/Layouts/MainLayout'
import { useForm } from '@inertiajs/react'
import { CreditCard, Lock } from 'lucide-react'

const categoryIcons = {
    'figuras': '🗿', 'juegos-de-mesa': '🎲', 'manga-comics': '📚',
    'gaming': '🎮', 'merchandise': '👕', 'rol-tcg': '🃏',
}

export default function Checkout({ items, total, user }) {
    const { data, setData, post, processing, errors } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        address: '',
        city: '',
        postal_code: '',
    })

    function submit(e) {
        e.preventDefault()
        post('/checkout')
    }

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-10">Finalizar pedido</h1>

                <div className="grid md:grid-cols-3 gap-10">
                    {/* Form */}
                    <form onSubmit={submit} className="md:col-span-2 space-y-8">
                        {/* Contact */}
                        <div>
                            <h2 className="font-semibold text-white mb-4">Datos de contacto</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">Nombre completo</label>
                                    <input value={data.name} onChange={e => setData('name', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-purple-500 transition-colors"
                                        placeholder="Tu nombre" required />
                                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">Email</label>
                                    <input type="email" value={data.email} onChange={e => setData('email', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-purple-500 transition-colors"
                                        placeholder="tu@email.com" required />
                                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Shipping */}
                        <div>
                            <h2 className="font-semibold text-white mb-4">Dirección de envío</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">Dirección</label>
                                    <input value={data.address} onChange={e => setData('address', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-purple-500 transition-colors"
                                        placeholder="Calle y número" required />
                                    {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-1">Ciudad</label>
                                        <input value={data.city} onChange={e => setData('city', e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-purple-500 transition-colors"
                                            placeholder="Ciudad" required />
                                        {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-1">Código postal</label>
                                        <input value={data.postal_code} onChange={e => setData('postal_code', e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-purple-500 transition-colors"
                                            placeholder="46000" required />
                                        {errors.postal_code && <p className="text-red-400 text-xs mt-1">{errors.postal_code}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment (simulated) */}
                        <div>
                            <h2 className="font-semibold text-white mb-4">Pago</h2>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-4">
                                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                                    <Lock size={14} className="text-emerald-400" />
                                    Pago simulado — no se realizan cargos reales
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">Número de tarjeta</label>
                                    <input disabled defaultValue="4242 4242 4242 4242"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-gray-500 text-sm outline-none cursor-not-allowed" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-1">Caducidad</label>
                                        <input disabled defaultValue="12/99"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-gray-500 text-sm outline-none cursor-not-allowed" />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-1">CVV</label>
                                        <input disabled defaultValue="•••"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-gray-500 text-sm outline-none cursor-not-allowed" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="submit" disabled={processing}
                            className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
                            <CreditCard size={18} />
                            {processing ? 'Procesando...' : `Confirmar pedido · ${total}€`}
                        </button>
                    </form>

                    {/* Order summary */}
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 h-fit space-y-4">
                        <h2 className="font-bold text-white">Resumen</h2>
                        <div className="space-y-3">
                            {items.map(({ product, quantity, subtotal }) => (
                                <div key={product.id} className="flex gap-3">
                                    <div className="w-10 h-10 bg-purple-900/30 rounded-lg flex items-center justify-center text-lg shrink-0">
                                        {categoryIcons[product.category]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-white truncate">{product.name}</p>
                                        <p className="text-xs text-gray-500">×{quantity}</p>
                                    </div>
                                    <span className="text-xs font-medium text-white">{subtotal.toFixed(2)}€</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-white">
                            <span>Total</span>
                            <span className="text-purple-400">{total}€</span>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}
