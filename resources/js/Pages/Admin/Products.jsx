import { Link, router, useForm } from '@inertiajs/react'
import { useState } from 'react'
import { Plus, Pencil, Trash2, X, Star } from 'lucide-react'

const categories = ['figuras', 'juegos-de-mesa', 'manga-comics', 'gaming', 'merchandise', 'rol-tcg']

function ProductForm({ initial = {}, onSubmit, onCancel, loading }) {
    const { data, setData, processing, errors } = useForm({
        name: initial.name ?? '',
        description: initial.description ?? '',
        price: initial.price ?? '',
        category: initial.category ?? 'figuras',
        stock: initial.stock ?? 0,
        featured: initial.featured ?? false,
    })

    function submit(e) {
        e.preventDefault()
        onSubmit(data)
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs text-gray-400 mb-1">Nombre</label>
                    <input value={data.name} onChange={e => setData('name', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-purple-500"
                        placeholder="Nombre del producto" required />
                </div>
                <div>
                    <label className="block text-xs text-gray-400 mb-1">Categoría</label>
                    <select value={data.category} onChange={e => setData('category', e.target.value)}
                        className="w-full bg-gray-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-purple-500">
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs text-gray-400 mb-1">Precio (€)</label>
                    <input type="number" step="0.01" value={data.price} onChange={e => setData('price', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-purple-500"
                        placeholder="0.00" required />
                </div>
                <div>
                    <label className="block text-xs text-gray-400 mb-1">Stock</label>
                    <input type="number" value={data.stock} onChange={e => setData('stock', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-purple-500"
                        placeholder="0" required />
                </div>
            </div>
            <div>
                <label className="block text-xs text-gray-400 mb-1">Descripción</label>
                <textarea value={data.description} onChange={e => setData('description', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-purple-500 resize-none"
                    rows={3} placeholder="Descripción del producto" required />
            </div>
            <div className="flex items-center gap-2">
                <input type="checkbox" id="featured" checked={data.featured} onChange={e => setData('featured', e.target.checked)}
                    className="accent-purple-600" />
                <label htmlFor="featured" className="text-sm text-gray-300 flex items-center gap-1">
                    <Star size={14} className="text-yellow-400" fill="currentColor" /> Destacado
                </label>
            </div>
            <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors">Cancelar</button>
                <button type="submit" disabled={loading}
                    className="px-5 py-2 text-sm bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50">
                    {loading ? 'Guardando...' : 'Guardar'}
                </button>
            </div>
        </form>
    )
}

export default function AdminProducts({ products }) {
    const [creating, setCreating] = useState(false)
    const [editing, setEditing] = useState(null)
    const [loading, setLoading] = useState(false)

    function create(data) {
        setLoading(true)
        router.post('/admin/products', data, {
            onSuccess: () => { setCreating(false); setLoading(false) },
            onError: () => setLoading(false),
        })
    }

    function update(product, data) {
        setLoading(true)
        router.put(`/admin/products/${product.id}`, data, {
            onSuccess: () => { setEditing(null); setLoading(false) },
            onError: () => setLoading(false),
        })
    }

    function destroy(product) {
        if (!confirm(`¿Eliminar "${product.name}"?`)) return
        router.delete(`/admin/products/${product.id}`)
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            <div className="bg-gray-900 border-b border-white/10 px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin" className="text-purple-400 font-bold text-lg">NerdVault Admin</Link>
                    <span className="text-gray-600">/</span>
                    <span className="text-gray-400 text-sm">Productos</span>
                </div>
                <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">← Volver a la tienda</Link>
            </div>

            <div className="max-w-6xl mx-auto px-8 py-10">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold">Productos</h1>
                    <button onClick={() => setCreating(true)}
                        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        <Plus size={16} /> Añadir producto
                    </button>
                </div>

                {/* Create form */}
                {creating && (
                    <div className="bg-white/5 border border-purple-500/30 rounded-xl p-6 mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold">Nuevo producto</h2>
                            <button onClick={() => setCreating(false)}><X size={18} className="text-gray-400" /></button>
                        </div>
                        <ProductForm onSubmit={create} onCancel={() => setCreating(false)} loading={loading} />
                    </div>
                )}

                {/* Products table */}
                <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-500">
                                <th className="text-left px-5 py-3">Nombre</th>
                                <th className="text-left px-5 py-3 hidden md:table-cell">Categoría</th>
                                <th className="text-right px-5 py-3">Precio</th>
                                <th className="text-right px-5 py-3">Stock</th>
                                <th className="px-5 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <>
                                    <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-5 py-3 text-white">
                                            <div className="flex items-center gap-2">
                                                {p.featured && <Star size={12} className="text-yellow-400" fill="currentColor" />}
                                                {p.name}
                                            </div>
                                        </td>
                                        <td className="px-5 py-3 text-gray-400 hidden md:table-cell">{p.category}</td>
                                        <td className="px-5 py-3 text-right text-purple-400 font-medium">{p.price}€</td>
                                        <td className={`px-5 py-3 text-right font-medium ${p.stock === 0 ? 'text-red-400' : 'text-emerald-400'}`}>{p.stock}</td>
                                        <td className="px-5 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => setEditing(editing?.id === p.id ? null : p)}
                                                    className="text-gray-500 hover:text-purple-400 transition-colors">
                                                    <Pencil size={15} />
                                                </button>
                                                <button onClick={() => destroy(p)}
                                                    className="text-gray-500 hover:text-red-400 transition-colors">
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    {editing?.id === p.id && (
                                        <tr key={`edit-${p.id}`} className="border-b border-white/10 bg-white/3">
                                            <td colSpan={5} className="px-5 py-5">
                                                <ProductForm initial={p} onSubmit={data => update(p, data)} onCancel={() => setEditing(null)} loading={loading} />
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
