import { Link } from '@inertiajs/react'
import { Package, Users, BarChart3, AlertTriangle, ShoppingBag, Settings, ClipboardList } from 'lucide-react'

export default function AdminIndex({ stats, recentProducts }) {
    return (
        <div className="min-h-screen bg-gray-950 text-white">
            {/* Header */}
            <div className="bg-gray-900 border-b border-white/10 px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/" className="text-purple-400 font-bold text-lg">NerdVault</Link>
                    <span className="text-gray-600">/</span>
                    <span className="text-gray-400 text-sm">Panel de administración</span>
                </div>
                <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">← Volver a la tienda</Link>
            </div>

            <div className="max-w-6xl mx-auto px-8 py-10">
                <h1 className="text-2xl font-bold mb-8">Dashboard</h1>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: 'Productos', value: stats.products, icon: Package, color: 'text-purple-400' },
                        { label: 'Usuarios', value: stats.users, icon: Users, color: 'text-blue-400' },
                        { label: 'Unidades en stock', value: stats.stock, icon: BarChart3, color: 'text-emerald-400' },
                        { label: 'Sin stock', value: stats.outOfStock, icon: AlertTriangle, color: 'text-red-400' },
                    ].map(stat => (
                        <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-5">
                            <stat.icon size={20} className={`${stat.color} mb-3`} />
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Quick links */}
                <div className="grid md:grid-cols-2 gap-4 mb-10">
                    <Link href="/admin/products" className="flex items-center gap-4 bg-white/5 border border-white/10 hover:border-purple-500/40 rounded-xl p-5 transition-all group">
                        <ShoppingBag size={24} className="text-purple-400" />
                        <div>
                            <p className="font-semibold text-white group-hover:text-purple-300 transition-colors">Gestionar productos</p>
                            <p className="text-sm text-gray-500">Añadir, editar o eliminar productos</p>
                        </div>
                    </Link>
                    <Link href="/admin/orders" className="flex items-center gap-4 bg-white/5 border border-white/10 hover:border-purple-500/40 rounded-xl p-5 transition-all group">
                        <ClipboardList size={24} className="text-blue-400" />
                        <div>
                            <p className="font-semibold text-white group-hover:text-purple-300 transition-colors">Gestionar pedidos</p>
                            <p className="text-sm text-gray-500">Ver y actualizar el estado de los pedidos</p>
                        </div>
                    </Link>
                </div>

                {/* Recent products */}
                <div>
                    <h2 className="text-lg font-bold mb-4">Últimos productos</h2>
                    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-white/10 text-gray-500">
                                    <th className="text-left px-5 py-3">Nombre</th>
                                    <th className="text-left px-5 py-3">Categoría</th>
                                    <th className="text-right px-5 py-3">Precio</th>
                                    <th className="text-right px-5 py-3">Stock</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentProducts.map(p => (
                                    <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-5 py-3 text-white">{p.name}</td>
                                        <td className="px-5 py-3 text-gray-400">{p.category}</td>
                                        <td className="px-5 py-3 text-right text-purple-400 font-medium">{p.price}€</td>
                                        <td className={`px-5 py-3 text-right font-medium ${p.stock === 0 ? 'text-red-400' : 'text-emerald-400'}`}>{p.stock}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
