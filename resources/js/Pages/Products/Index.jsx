import MainLayout from '@/Layouts/MainLayout'
import { Link, router } from '@inertiajs/react'
import { ShoppingCart, Star } from 'lucide-react'

const categoryLabels = {
    'figuras': 'Figuras',
    'juegos-de-mesa': 'Juegos de mesa',
    'manga-comics': 'Manga & Cómics',
    'gaming': 'Gaming',
    'merchandise': 'Merchandise',
    'rol-tcg': 'Rol & TCG',
}

export default function Index({ products, filters }) {
    function filterByCategory(slug) {
        router.get('/products', { category: slug === filters.category ? undefined : slug }, { preserveScroll: true })
    }

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-8">Catálogo</h1>

                {/* Category filters */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {Object.entries(categoryLabels).map(([slug, label]) => (
                        <button
                            key={slug}
                            onClick={() => filterByCategory(slug)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                filters.category === slug
                                    ? 'bg-purple-600 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Products grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map(product => (
                        <Link
                            key={product.id}
                            href={`/products/${product.id}`}
                            className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/40 transition-all"
                        >
                            {/* Image placeholder */}
                            <div className="aspect-square bg-gradient-to-br from-purple-900/30 to-gray-900 flex items-center justify-center text-5xl">
                                {product.category === 'figuras' && '🗿'}
                                {product.category === 'juegos-de-mesa' && '🎲'}
                                {product.category === 'manga-comics' && '📚'}
                                {product.category === 'gaming' && '🎮'}
                                {product.category === 'merchandise' && '👕'}
                                {product.category === 'rol-tcg' && '🃏'}
                            </div>

                            <div className="p-4">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-purple-300 transition-colors">
                                        {product.name}
                                    </h3>
                                    {product.featured && <Star size={14} className="text-yellow-400 shrink-0 mt-0.5" fill="currentColor" />}
                                </div>
                                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-bold text-purple-400">{product.price}€</span>
                                    <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                        {product.stock > 0 ? `${product.stock} uds.` : 'Agotado'}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {products.length === 0 && (
                    <div className="text-center py-24 text-gray-500">
                        No hay productos en esta categoría.
                    </div>
                )}
            </div>
        </MainLayout>
    )
}
